import pieces from '../../assets/bolo/decor.json';
import board from '../../assets/bolo/board.webp';
import massa1 from '../../assets/bolo/massa1.webp';
import recheio1 from '../../assets/bolo/recheio1.webp';
import massa2 from '../../assets/bolo/massa2.webp';
import recheio2 from '../../assets/bolo/recheio2.webp';
import massa3 from '../../assets/bolo/massa3.webp';
import coat from '../../assets/bolo/coat.webp';
import blue from '../../assets/bolo/blue.webp';
import write from '../../assets/bolo/write.webp';
import decor from '../../assets/bolo/decor.webp';
import shell from '../../assets/bolo/shell.webp';

/*
 * O bolo da Hero é a foto real do "Jardim de rosas", separada em peças que
 * compartilham o mesmo quadro de 1320 x 1300. As camadas de massa e recheio são
 * um render 3D feito com a câmera da foto, por isso encaixam dentro dela.
 */
export const FRAME = { w: 1320, h: 1300, cx: 657, base: 1250 };

const SOURCES = {
  board, massa1, recheio1, massa2, recheio2, massa3, coat, blue, write, decor, shell,
};

/* De baixo para cima: "pivot" é o y da base da peça, onde ela amassa ao cair. */
export const LAYERS = [
  { id: 'massa1', pivot: 1070 },
  { id: 'recheio1', pivot: 960 },
  { id: 'massa2', pivot: 905 },
  { id: 'recheio2', pivot: 800 },
  { id: 'massa3', pivot: 745 },
];

const KIND_DELAY = { porta: 0, tronco: 0, galho: 0.02, folha: 0.07, rosa: 0.11 };
const KIND_ORDER = { porta: 0, tronco: 1, galho: 2, folha: 3, rosa: 4 };
const POP = 0.16;

const SPRITES = pieces
  .map(([sx, sy, w, h, x, y, px, py, order, kind]) => ({
    sx, sy, w, h, x, y, px, py, kind,
    start: Math.min(1 - POP, order * 0.72 + KIND_DELAY[kind]),
    turn: ((x * 7 + y * 13) % 10) / 10 - 0.5,
  }))
  .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const backOut = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => resolve(img));
    img.onerror = reject;
    img.src = src;
  });
}

export async function loadCake() {
  const entries = await Promise.all(
    Object.entries(SOURCES).map(async ([id, src]) => [id, await loadImage(src)])
  );
  return Object.fromEntries(entries);
}

export function initialState() {
  return {
    board: 0,
    layers: LAYERS.map(() => ({ y: -1500, squash: 0, on: 0 })),
    coat: 0,
    blue: 0,
    decor: 0,
    write: 0,
    photo: 0,
  };
}

export function finalState() {
  return {
    board: 1,
    layers: LAYERS.map(() => ({ y: 0, squash: 0, on: 1 })),
    coat: 1,
    blue: 1,
    decor: 1,
    write: 1,
    photo: 1,
  };
}

/* Quanto cada peça sobe quando o bolo abre no scroll. */
export const LIFT = { layer: 125, shell: 1480 };

export function layerLift(index, open) {
  return index * LIFT.layer * open;
}

/* Borda ondulada da cobertura escorrendo pela frente do bolo. */
function coatPath(ctx, t) {
  const y = -330 + t * 1560;
  ctx.beginPath();
  ctx.moveTo(-20, -40);
  ctx.lineTo(1340, -40);
  for (let x = 1340; x >= -20; x -= 10) {
    const u = (x - 660) / 560;
    const front = 210 * Math.sqrt(Math.max(0, 1 - u * u));
    const drip = 46 * Math.sin(x / 47 + 0.6) + 34 * Math.sin(x / 23.5) + 22 * Math.sin(x / 91);
    ctx.lineTo(x, y + front + drip);
  }
  ctx.closePath();
}

export function drawCake(ctx, img, state, view, open = 0) {
  const { x, y, scale, dpr } = view;
  const { width, height } = ctx.canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);
  // (x, y) é onde fica o centro da base do prato, em px de CSS
  const place = () =>
    ctx.setTransform(
      scale * dpr, 0, 0, scale * dpr,
      (x - FRAME.cx * scale) * dpr, (y - FRAME.base * scale) * dpr
    );
  place();

  // sombra de contato
  if (state.board > 0) {
    ctx.save();
    ctx.globalAlpha = clamp01(state.board) * 0.34;
    ctx.translate(FRAME.cx, 1190);
    ctx.scale(1, 0.2);
    const g = ctx.createRadialGradient(0, 0, 260, 0, 0, 700);
    g.addColorStop(0, 'rgba(74,18,22,1)');
    g.addColorStop(1, 'rgba(74,18,22,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-720, -720, 1440, 1440);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = clamp01(state.board * 2);
    ctx.translate(FRAME.cx, 900);
    const s = 0.72 + 0.28 * state.board;
    ctx.scale(s, s);
    ctx.translate(-FRAME.cx, -900 + (1 - state.board) * 180);
    ctx.drawImage(img.board, 0, 0);
    ctx.restore();
  }

  const covered = state.photo >= 1 && open <= 0;
  if (!covered) {
    LAYERS.forEach((layer, i) => {
      const s = state.layers[i];
      if (!s.on) return;
      ctx.save();
      ctx.translate(FRAME.cx, layer.pivot + s.y - layerLift(i, open));
      ctx.scale(1 + s.squash * 0.07, 1 - s.squash * 0.16);
      ctx.drawImage(img[layer.id], -FRAME.cx, -layer.pivot);
      ctx.restore();
    });
  }

  const lift = LIFT.shell * open;
  if (lift) ctx.translate(0, -lift);

  if (state.photo < 1) {
    if (state.coat > 0) {
      ctx.save();
      if (state.coat < 1) {
        coatPath(ctx, state.coat);
        ctx.clip();
      }
      ctx.drawImage(img.coat, 0, 0);
      ctx.restore();
    }
    if (state.blue > 0) {
      ctx.save();
      if (state.blue < 1) {
        ctx.beginPath();
        ctx.ellipse(654, 367, 476 * state.blue, 262 * state.blue, 0, 0, Math.PI * 2);
        ctx.clip();
      }
      ctx.drawImage(img.blue, 0, 0);
      ctx.restore();
    }
    if (state.write > 0) {
      ctx.save();
      const edge = 370 + 640 * state.write;
      ctx.beginPath();
      ctx.moveTo(300, 120);
      ctx.lineTo(edge + 60, 120);
      ctx.lineTo(edge - 60, 520);
      ctx.lineTo(300, 520);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img.write, 0, 0);
      ctx.restore();
    }
    if (state.decor > 0) {
      for (const p of SPRITES) {
        const t = clamp01((state.decor - p.start) / POP);
        if (t <= 0) continue;
        if (t >= 1) {
          ctx.drawImage(img.decor, p.sx, p.sy, p.w, p.h, p.x, p.y, p.w, p.h);
          continue;
        }
        const s = Math.max(0.001, backOut(t));
        ctx.save();
        ctx.translate(p.x + p.px, p.y + p.py);
        ctx.rotate((1 - t) * p.turn * 2.2);
        ctx.scale(s, s);
        ctx.drawImage(img.decor, p.sx, p.sy, p.w, p.h, -p.px, -p.py, p.w, p.h);
        ctx.restore();
      }
    }
  }

  if (state.photo > 0) {
    ctx.save();
    ctx.globalAlpha = clamp01(state.photo);
    ctx.drawImage(img.shell, 0, 0);
    ctx.restore();
  }
}
