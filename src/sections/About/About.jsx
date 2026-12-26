import { useEffect, useRef } from 'react';
import lilas from '../../assets/images/vintage-lilas.webp';
import lavandas from '../../assets/images/lavandas-jardim.webp';
import doces from '../../assets/images/doces-finos-flores.webp';
import { gsap, reducedMotion, riseIn } from '../../lib/motion';
import './About.css';

const STATEMENT =
  'Primeiro o esboço, depois as cores, depois o recheio. Só então começam as horas de saco de confeitar, uma pétala de cada vez.';

const FACTS = [
  { title: 'Sob encomenda', text: 'Cada bolo é planejado com antecedência, sem produção em série e sem modelo repetido.' },
  { title: 'Projeto único', text: 'Cores, tema, tamanho, massa e recheio são combinados com quem encomenda.' },
  { title: 'Feito à mão', text: 'Pintura, babados e flores no bico, texturas em buttercream e folha de ouro comestível.' },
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

      <div className="about__text">
        <p data-rise>
          A Doçuras da Hav's é uma confeitaria afetiva e personalizada no Gama, no Distrito
          Federal. Aqui o bolo começa pela conversa: quem vai comemorar, do que gosta, como vai ser
          a festa e quantas pessoas vão estar na mesa.
        </p>
        <p data-rise>
          Fazemos bolos de aniversário, mesversário e casamento, doces finos, bentô cakes e
          criações para datas como Natal e Páscoa, sempre sob encomenda.
        </p>
        <a className="btn btn-primary" href="/sobre/" data-rise>Conheça o ateliê</a>
      </div>

      <div className="about__photos">
        <figure className="about__photo">
          <img src={lilas} alt="Bolo lilás com babados e pérolas" loading="lazy" />
        </figure>
        <figure className="about__photo">
          <img src={lavandas} alt="Bolo com lavandas e borboletas, segurado em uma das mãos em um jardim" loading="lazy" />
        </figure>
        <figure className="about__photo">
          <img src={doces} alt="Doces finos em forminhas de flor azul" loading="lazy" />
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
