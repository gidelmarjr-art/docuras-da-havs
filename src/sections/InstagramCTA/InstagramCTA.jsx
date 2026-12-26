import { useEffect, useRef } from 'react';
import { SITE, whatsappLink } from '../../data/siteConfig';
import { InstagramIcon, WhatsAppIcon } from '../../components/Icons';
import { SHOWCASE } from '../../data/showcase';
import { gsap, reducedMotion, riseIn } from '../../lib/motion';
import './InstagramCTA.css';

const CAKES = ['floral', 'margaridas', 'jardim', 'casamento', 'pedrarias'].map((id) => SHOWCASE.find((c) => c.id === id));

export default function InstagramCTA() {
  const root = useRef(null);

  useEffect(() => {
    const undo = riseIn(root.current);
    if (reducedMotion()) return undo;
    const ctx = gsap.context(() => {
      gsap.from('.final__cake', {
        yPercent: 115,
        rotate: (i) => (i - 2) * 9,
        duration: 1.2,
        ease: 'back.out(1.3)',
        stagger: { each: 0.09, from: 'center' },
        scrollTrigger: { trigger: '.final__cakes', start: 'top 92%', once: true },
      });
    }, root);
    return () => {
      ctx.revert();
      undo();
    };
  }, []);

  return (
    <section className="final" ref={root}>
      <h2 className="section-title" data-rise>Já tem a data da festa?</h2>
      <p data-rise>Encomendas do mês, bastidores e novidades de sabor saem primeiro no Instagram.</p>
      <div className="final__actions" data-rise>
        <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} /> Garantir meu bolo
        </a>
        <a className="btn btn-soft" href={SITE.instagramUrl} target="_blank" rel="noreferrer">
          <InstagramIcon size={18} /> {SITE.instagramHandle}
        </a>
      </div>
      <div className="final__cakes" aria-hidden="true">
        {CAKES.map((c) => (
          <img className="final__cake" src={c.img} alt="" key={c.id} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
