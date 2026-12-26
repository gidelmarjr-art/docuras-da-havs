import { useEffect, useRef } from 'react';
import { FAQ } from '../../data/faq';
import { whatsappLink } from '../../data/siteConfig';
import { WhatsAppIcon } from '../../components/Icons';
import { riseIn, ScrollTrigger } from '../../lib/motion';
import './Faq.css';

export default function Faq() {
  const root = useRef(null);

  useEffect(() => riseIn(root.current), []);

  return (
    <section id="duvidas" className="faq" ref={root}>
      <div className="section-head">
        <h2 className="section-title" data-rise>Dúvidas antes de pedir</h2>
        <p data-rise>As perguntas que mais aparecem quando alguém vai encomendar o primeiro bolo.</p>
      </div>

      <div className="faq__list">
        {FAQ.map((item, i) => (
          <details name="duvidas" key={item.q} open={i === 0} data-rise onToggle={() => ScrollTrigger.refresh()}>
            <summary>
              <h3>{item.q}</h3>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>

      <div className="faq__more" data-rise>
        <p>Não achou a sua? Pergunte direto.</p>
        <a className="btn btn-primary" href={whatsappLink('Olá! Tenho uma dúvida antes de encomendar:')} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} /> Tirar uma dúvida
        </a>
      </div>
    </section>
  );
}
