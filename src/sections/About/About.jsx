import { useEffect, useRef } from 'react';
import lacos from '../../assets/images/bolo-lacos-brancos.jpg';
import margaridas from '../../assets/images/bolo-margaridas-abelhas.jpg';
import pistache from '../../assets/images/tablete-pistache.jpg';
import { gsap, reducedMotion, riseIn } from '../../lib/motion';
import './About.css';

const STATEMENT =
  'Primeiro o esboço, depois as cores, depois o recheio. Só então começam as horas de saco de confeitar, uma pétala de cada vez.';

const FACTS = [
  { title: 'Sob encomenda', text: 'Cada bolo é planejado com antecedência, sem produção em série.' },
  { title: 'Projeto único', text: 'Cores, tema e tamanho são combinados com quem encomenda.' },
  { title: 'Feito à mão', text: 'Pintura, texturas em buttercream, flores comestíveis e folha de ouro.' },
];

export default function About() {
  const root = useRef(null);

  useEffect(() => {
    const undo = riseIn(root.current);
    if (reducedMotion()) return undo;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__word',
        { opacity: 0.22 },
        {
          opacity: 1, ease: 'none', stagger: 0.1,
          scrollTrigger: { trigger: '.about__statement', start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
        }
      );
      gsap.utils.toArray('.about__photo').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: [60, 130, 95][i] },
          { y: [10, 0, 5][i], ease: 'none', scrollTrigger: { trigger: '.about__photos', start: 'top bottom', end: 'bottom top', scrub: 0.6 } }
        );
      });
    }, root);
    return () => {
      ctx.revert();
      undo();
    };
  }, []);

  return (
    <section id="sobre" className="about" ref={root}>
      <h2 className="section-title about__title" data-rise>Um ateliê, não uma fábrica</h2>

      <p className="about__statement">
        <span className="sr-only">{STATEMENT}</span>
        <span aria-hidden="true">
          {STATEMENT.split(' ').map((w, i) => (
            <span className="about__word" key={i}>{w} </span>
          ))}
        </span>
      </p>

      <div className="about__photos">
        <figure className="about__photo">
          <img src={lacos} alt="Bolo branco com laços de organza e pérolas" loading="lazy" />
        </figure>
        <figure className="about__photo">
          <img src={margaridas} alt="Bolo amarelo com margaridas e abelhas, segurado em uma das mãos" loading="lazy" />
        </figure>
        <figure className="about__photo">
          <img src={pistache} alt="Tablete de chocolate com brigadeiro de pistache na caixa" loading="lazy" />
        </figure>
      </div>

      <dl className="about__facts">
        {FACTS.map((f) => (
          <div key={f.title} data-rise>
            <dt>{f.title}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
