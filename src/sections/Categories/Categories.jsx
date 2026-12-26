import { useEffect, useRef, useState } from 'react';
import { OCCASIONS } from '../../data/gallery';
import { ArrowIcon } from '../../components/Icons';
import { riseIn } from '../../lib/motion';
import './Categories.css';

export default function Categories({ onSelect }) {
  const root = useRef(null);
  const [open, setOpen] = useState(0);

  useEffect(() => riseIn(root.current), []);

  return (
    <section id="ocasioes" className="occasions" ref={root}>
      <div className="section-head">
        <h2 className="section-title" data-rise>Qual é a festa?</h2>
        <p data-rise>
          De um mesversário a um casamento, o bolo muda junto com a festa. Escolha a
          ocasião para ver o que já saiu do ateliê.
        </p>
      </div>

      <div className="occasions__row" data-rise>
        {OCCASIONS.map((o, i) => (
          <button
            type="button"
            key={o.slug}
            className={`occasion ${open === i ? 'is-open' : ''}`}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => onSelect(o.slug)}
          >
            <img src={o.img} alt="" loading="lazy" style={{ objectPosition: o.focus }} />
            <span className="occasion__label">
              <span className="occasion__title">{o.title}</span>
              <span className="occasion__desc">{o.desc}</span>
            </span>
            <span className="occasion__go"><ArrowIcon size={24} /></span>
          </button>
        ))}
      </div>
    </section>
  );
}
