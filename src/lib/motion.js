import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Entrada padrão das seções: cada [data-rise] sobe uma vez ao aparecer. */
export function riseIn(root) {
  if (reducedMotion()) return () => {};
  const ctx = gsap.context(() => {
    gsap.set('[data-rise]', { y: 44, autoAlpha: 0 });
    ScrollTrigger.batch('[data-rise]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.95, ease: 'power3.out', stagger: 0.08, overwrite: true }),
    });
  }, root);
  return () => ctx.revert();
}

export { gsap, ScrollTrigger };

export function scrollToId(id, behavior = 'smooth') {
  const el = document.getElementById(id);
  if (!el) return;
  // a vitrine ocupa a tela inteira e já reserva o espaço do menu
  const offset = id === 'topo' || id === 'favoritos' ? 0 : 64;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - offset,
    behavior: reducedMotion() ? 'auto' : behavior,
  });
}
