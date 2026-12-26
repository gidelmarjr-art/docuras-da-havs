import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/motion';
import { SITE, whatsappLink } from '../../data/siteConfig';
import { WhatsAppIcon } from '../../components/Icons';
import Doily from '../../components/Doily';
import rosaVinho from '../../assets/bolo/rosinha-vinho.webp';
import rosaRosa from '../../assets/bolo/rosinha-rosa.webp';
import rosaBranca from '../../assets/bolo/rosinha-branca.webp';
import { FRAME, LAYERS, LIFT, drawCake, finalState, initialState, loadCake } from './cakeScene';
import './Hero.css';

const WORD = [...'Doçuras'];

/* y é a altura da peça no quadro do bolo já aberto; edge é a borda direita dela */
const CALLOUTS = [
  { id: 'decor', title: 'Decoração', text: 'Flores, folhas e escrita feitas à mão', y: 930 - LIFT.shell, edge: 1115 },
  { id: 'massa', title: 'Massa', text: 'Assada para a data da sua festa', y: 470 - 4 * LIFT.layer, edge: 1130 },
  { id: 'recheio', title: 'Recheio', text: 'O sabor é você quem escolhe', y: 650 - 3 * LIFT.layer, edge: 1105 },
  { id: 'prato', title: 'Prato', text: 'Chega montado, pronto para a mesa', y: 905, edge: 1270 },
];

const FLOATS = [
  { src: rosaVinho, cls: 'a', depth: 26 },
  { src: rosaRosa, cls: 'b', depth: 40 },
  { src: rosaBranca, cls: 'c', depth: 18 },
  { src: rosaRosa, cls: 'd', depth: 30 },
  { src: rosaVinho, cls: 'e', depth: 46 },
];

function buildIntro(state) {
  const tl = gsap.timeline({ paused: true });
  tl.to(state, { board: 1, duration: 0.6, ease: 'back.out(1.7)' }, 0.1);
  LAYERS.forEach((_, i) => {
    const s = state.layers[i];
    const at = 0.42 + i * 0.19;
    tl.set(s, { on: 1 }, at)
      .to(s, { y: 0, duration: 0.42, ease: 'power2.in' }, at)
      .to(s, { squash: 1, duration: 0.07, ease: 'power2.out' }, at + 0.4)
      .to(s, { squash: 0, duration: 0.6, ease: 'elastic.out(1.1, 0.4)' }, at + 0.47);
    // as camadas de baixo sentem o peso da que chegou
    for (let k = 0; k < i; k += 1) {
      tl.to(state.layers[k], { squash: 0.45, duration: 0.07, overwrite: 'auto' }, at + 0.41)
        .to(state.layers[k], { squash: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' }, at + 0.48);
    }
  });
  tl.to(state, { coat: 1, duration: 0.95, ease: 'power1.inOut' }, 1.85)
    .to(state, { blue: 1, duration: 0.6, ease: 'power3.out' }, 2.5)
    .to(state, { decor: 1, duration: 2.1, ease: 'power1.inOut' }, 2.7)
    .to(state, { write: 1, duration: 1.1, ease: 'power1.inOut' }, 3.5)
    .to(state, { photo: 1, duration: 0.35, ease: 'none' }, 4.75);
  return tl;
}

export default function Hero() {
  const root = useRef(null);
  const canvasRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    const section = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = reducedMotion();
    const state = still ? finalState() : initialState();
    const scroll = { open: 0 };
    const size = { w: 0, h: 0, dpr: 1, closed: null, opened: null };
    let img = null;
    let dead = false;
    let dirty = true;

    const measure = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const small = w < 860;
      size.w = w;
      size.h = h;
      size.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * size.dpr);
      canvas.height = Math.round(h * size.dpr);
      if (small) {
        const base = copyRef.current.offsetTop - 14;
        const scale = Math.min((w * 0.92) / 1250, (base - 82 - w * 0.27) / 1230); // 82 + 27vw: base da palavra, com a cedilha
        size.closed = { x: w / 2, y: base, scale };
        const open = Math.min((w * 0.56) / 1250, (h * 0.95 - 230) / 2700); // 230: espaço do título
        size.opened = { x: w * 0.32, y: h * 0.95, scale: open };
      } else {
        const scale = Math.min((h * 0.635) / 1230, (w * 0.41) / 1250);
        size.closed = { x: w * 0.568, y: h * 0.965, scale };
        size.opened = { x: w * 0.53, y: h * 0.955, scale: Math.min((h * 0.845) / 1950, (w * 0.36) / 1250) };
      }
      dirty = true;
    };

    const view = () => {
      const k = scroll.open;
      const a = size.closed;
      const b = size.opened;
      return {
        x: a.x + (b.x - a.x) * k,
        y: a.y + (b.y - a.y) * k,
        scale: a.scale + (b.scale - a.scale) * k,
        dpr: size.dpr,
      };
    };

    const labels = CALLOUTS.map((c) => section.querySelector(`[data-callout="${c.id}"]`));
    const placeLabels = () => {
      const v = size.opened;
      CALLOUTS.forEach((c, i) => {
        const y = v.y + (c.y - FRAME.base) * v.scale;
        const x = v.x + (c.edge - FRAME.cx) * v.scale;
        labels[i].style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      });
    };

    const tick = () => {
      if (!img || !dirty) return;
      dirty = false;
      drawCake(ctx, img, state, view(), scroll.open);
    };

    measure();
    placeLabels();
    gsap.ticker.add(tick);

    const gctx = gsap.context(() => {
      if (still) return;
      gsap.from('.hero__letter', { yPercent: 115, rotate: 7, duration: 1.1, ease: 'expo.out', stagger: 0.05, delay: 0.05 });
      gsap.from('.hero__rise', { y: 28, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 });

      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
          defaults: { ease: 'none' },
        })
        .to('.hero__front', { autoAlpha: 0, y: -50, duration: 0.16 }, 0.03)
        .to('.hero__word', { yPercent: -70, autoAlpha: 0, duration: 0.3 }, 0.04)
        .to('.hero__floats', { y: -260, autoAlpha: 0, duration: 0.28 }, 0.04)
        .to(scroll, { open: 1, duration: 0.55, ease: 'power2.inOut', onUpdate: () => { dirty = true; } }, 0.06)
        .fromTo('.hero__inside > *', { y: 46, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14, stagger: 0.04 }, 0.42)
        .fromTo('.callout__line', { scaleX: 0 }, { scaleX: 1, duration: 0.1, stagger: 0.05 }, 0.5)
        .fromTo('.callout__text', { x: 18, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.1, stagger: 0.05 }, 0.55)
        .to({}, { duration: 0.12 });
    }, section);

    let intro;
    loadCake()
      .then((loaded) => {
        if (dead) return;
        img = loaded;
        dirty = true;
        section.classList.add('is-ready');
        if (still) return;
        intro = buildIntro(state);
        intro.eventCallback('onUpdate', () => {
          dirty = true;
          // quem já rolou a página não espera a montagem terminar
          intro.timeScale(scroll.open > 0.02 ? 5 : 1);
        });
        gctx.add(() => {
          intro.fromTo('.hero__badge', { scale: 0, rotate: -70 }, { scale: 1, rotate: -9, duration: 0.8, ease: 'back.out(1.8)' }, 4.2);
          intro.from('.hero__float', {
            x: (i, el) => size.w / 2 - (el.offsetLeft + el.offsetWidth / 2),
            y: (i, el) => size.h * 0.62 - (el.offsetTop + el.offsetHeight / 2),
            scale: 0,
            rotate: 220,
            duration: 1.2,
            ease: 'back.out(1.25)',
            stagger: 0.06,
          }, 3.5);
        });
        intro.play();
      })
      .catch(() => section.classList.add('is-fallback'));

    const movers = still
      ? []
      : [...section.querySelectorAll('.hero__drift')].map((el, i) => ({
          depth: FLOATS[i].depth,
          x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
          y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
        }));
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach((m) => {
        m.x(nx * m.depth);
        m.y(ny * m.depth);
      });
    };
    if (window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', onMove);

    const ro = new ResizeObserver(() => {
      measure();
      placeLabels();
    });
    ro.observe(canvas);
    document.fonts?.ready.then(() => {
      if (dead) return;
      measure();
      ScrollTrigger.refresh();
    });

    return () => {
      dead = true;
      intro?.kill();
      gsap.ticker.remove(tick);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      gctx.revert();
    };
  }, []);

  return (
    <section id="topo" className="hero" ref={root}>
      <div className="hero__stage">
        <p className="hero__word" aria-hidden="true">
          {WORD.map((l, i) => (
            <span className="hero__clip" key={i}>
              <span className="hero__letter">{l}</span>
            </span>
          ))}
        </p>

        <canvas
          ref={canvasRef}
          className="hero__canvas"
          role="img"
          aria-label="Bolo de aniversário com rosas em buttercream sendo montado, da massa à decoração"
        />

        <div className="hero__floats" aria-hidden="true">
          {FLOATS.map((f) => (
            <span className={`hero__float hero__float--${f.cls}`} key={f.cls}>
              <span className="hero__drift">
                <img src={f.src} alt="" />
              </span>
            </span>
          ))}
        </div>

        <div className="hero__front">
          <div className="hero__badge" aria-hidden="true">
            <Doily />
            <span>
              <b>100%</b>
              feito à mão
            </span>
          </div>

          <div className="hero__copy" ref={copyRef}>
            <h1 className="hero__title hero__rise">Bolos que viram memória</h1>
            <p className="hero__lede hero__rise">
              Bolos e doces artesanais em Brasília, desenhados do zero para a sua festa.
            </p>
            <div className="hero__actions hero__rise">
              <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={18} /> Pedir orçamento
              </a>
              <a className="btn btn-soft" href="#favoritos">Ver os bolos</a>
            </div>
          </div>

          <p className="hero__note hero__rise">
            <strong>Sob encomenda</strong>
            {SITE.city}, com retirada ou entrega
          </p>
        </div>

        <div className="hero__inside">
          <h2>Por dentro de cada bolo</h2>
          <p>
            Você escolhe a massa, o recheio e o tema. O resto é paciência, manteiga
            e saco de confeitar.
          </p>
          <a className="btn btn-primary" href="#pedir">Montar meu pedido</a>
        </div>

        <ul className="hero__callouts">
          {CALLOUTS.map((c) => (
            <li className="callout" data-callout={c.id} key={c.id}>
              <span className="callout__line" />
              <span className="callout__text">
                <strong>{c.title}</strong>
                <span>{c.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
