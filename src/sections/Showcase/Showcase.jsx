import { useEffect, useRef, useState } from 'react';
import { SHOWCASE } from '../../data/showcase';
import { whatsappLink } from '../../data/siteConfig';
import { ArrowIcon, WhatsAppIcon } from '../../components/Icons';
import { gsap, reducedMotion } from '../../lib/motion';
import './Showcase.css';

const COUNT = SHOWCASE.length;

/* distância circular entre o bolo i e o da frente: ... -2 -1 0 1 2 ... */
function offsetOf(i, active) {
  let d = (i - active) % COUNT;
  if (d > COUNT / 2) d -= COUNT;
  if (d < -COUNT / 2) d += COUNT;
  return d;
}

export default function Showcase() {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const wordRef = useRef(null);
  const drag = useRef(null);
  const cake = SHOWCASE[active];

  const go = (step) => setActive((a) => (a + step + COUNT) % COUNT);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const tween = gsap.fromTo(
      wordRef.current.children,
      { yPercent: 110 },
      { yPercent: 0, duration: 0.75, ease: 'expo.out', stagger: 0.03 }
    );
    return () => tween.kill();
  }, [active]);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.showcase__stage', {
        yPercent: 22,
        scale: 0.86,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 10%', scrub: 0.5 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.moved) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) < 46) return;
    d.moved = true;
    go(dx < 0 ? 1 : -1);
  };
  const onPointerEnd = () => {
    const d = drag.current;
    // o clique que vem logo depois do arrasto não deve trocar de bolo de novo
    setTimeout(() => {
      if (drag.current === d) drag.current = null;
    }, 0);
  };

  return (
    <section
      id="favoritos"
      className="showcase"
      ref={root}
      style={{ '--field': cake.field }}
      aria-roledescription="carrossel"
      aria-labelledby="favoritos-titulo"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
    >
      <h2 id="favoritos-titulo" className="showcase__title">Os favoritos da casa</h2>

      <div
        className="showcase__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={onPointerEnd}
      >
        <p className="showcase__word" aria-hidden="true" ref={wordRef} key={cake.id} style={{ '--n': cake.word.length }}>
          {[...cake.word].map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </p>

        {SHOWCASE.map((c, i) => {
          const d = offsetOf(i, active);
          const far = Math.abs(d);
          return (
            <button
              type="button"
              key={c.id}
              className={`showcase__cake ${d === 0 ? 'is-front' : ''}`}
              style={{ '--d': d, '--far': far, zIndex: 10 - far, opacity: far > 2 ? 0 : 1 }}
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => {
                if (drag.current?.moved || d === 0) return;
                setActive(i);
              }}
            >
              <img src={c.img} alt="" draggable="false" />
            </button>
          );
        })}
      </div>

      <div className="showcase__foot">
        <button type="button" className="showcase__arrow showcase__arrow--prev" onClick={() => go(-1)} aria-label="Bolo anterior">
          <ArrowIcon size={26} />
        </button>
        <div className="showcase__info" aria-live="polite">
          <h3>{cake.title}</h3>
          <p>{cake.desc}</p>
        </div>
        <button type="button" className="showcase__arrow" onClick={() => go(1)} aria-label="Próximo bolo">
          <ArrowIcon size={26} />
        </button>
        <a
          className="btn btn-primary"
          href={whatsappLink(`Olá! Vi o bolo "${cake.title}" no site e quero um assim. Pode me passar um orçamento?`)}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={18} /> Quero um assim
        </a>
      </div>
    </section>
  );
}
