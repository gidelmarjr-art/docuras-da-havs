import { useEffect, useRef, useState } from 'react';
import { whatsappLink } from '../../data/siteConfig';
import { WhatsAppIcon } from '../../components/Icons';
import { riseIn } from '../../lib/motion';
import './HowItWorks.css';

const OCCASIONS = ['Aniversário', 'Casamento', 'Mesversário', 'Data especial', 'Presente'];
const STYLES = ['Flores no bico', 'Pintura à mão', 'Laços e pérolas', 'Tema ou personagem', 'Clássico drapeado', 'Docinhos e caixas'];

const STEPS = [
  { title: 'Conte a festa', desc: 'Data, quantas pessoas e o que não pode faltar.' },
  { title: 'Receba o orçamento', desc: 'A resposta chega na conversa do WhatsApp.' },
  { title: 'Aprove o projeto', desc: 'Sabor, recheio e visual combinados antes de começar.' },
  { title: 'Retire ou receba', desc: 'Do jeito que for melhor para o bolo chegar intacto.' },
];

function today() {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function buildMessage({ occasion, style, people, date, idea }) {
  const when = date ? date.split('-').reverse().join('/') : 'a combinar';
  const lines = [
    'Olá! Quero encomendar com a Hav\'s.',
    `Ocasião: ${occasion}`,
    `Estilo: ${style}`,
    `Pessoas: cerca de ${people}`,
    `Data: ${when}`,
  ];
  if (idea.trim()) lines.push(`Minha ideia: ${idea.trim()}`);
  return lines;
}

function Choices({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="order__field">
      <legend>{legend}</legend>
      <div className="order__chips">
        {options.map((o) => (
          <label key={o} className="pick">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function HowItWorks() {
  const root = useRef(null);
  const [order, setOrder] = useState({ occasion: OCCASIONS[0], style: STYLES[0], people: 30, date: '', idea: '' });
  const set = (key) => (value) => setOrder((o) => ({ ...o, [key]: value }));
  const lines = buildMessage(order);

  useEffect(() => riseIn(root.current), []);

  return (
    <section id="pedir" className="order" ref={root}>
      <div className="section-head">
        <h2 className="section-title" data-rise>Monte o seu pedido</h2>
        <p data-rise>
          Marque as opções e a mensagem se escreve sozinha. Depois é só enviar pelo
          WhatsApp.
        </p>
      </div>

      <div className="order__body">
        <form className="order__form" data-rise onSubmit={(e) => e.preventDefault()}>
          <Choices legend="Qual é a ocasião?" name="ocasiao" options={OCCASIONS} value={order.occasion} onChange={set('occasion')} />
          <Choices legend="Que estilo combina?" name="estilo" options={STYLES} value={order.style} onChange={set('style')} />

          <div className="order__pair">
            <div className="order__field">
              <label htmlFor="pedido-pessoas">
                Para quantas pessoas? <output htmlFor="pedido-pessoas">{order.people}</output>
              </label>
              <input
                id="pedido-pessoas"
                type="range"
                min="10"
                max="200"
                step="5"
                value={order.people}
                style={{ '--fill': `${((order.people - 10) / 190) * 100}%` }}
                onChange={(e) => set('people')(Number(e.target.value))}
              />
            </div>
            <div className="order__field">
              <label htmlFor="pedido-data">Para que dia?</label>
              <input id="pedido-data" type="date" min={today()} value={order.date} onChange={(e) => set('date')(e.target.value)} />
            </div>
          </div>

          <div className="order__field">
            <label htmlFor="pedido-ideia">Conte a sua ideia</label>
            <textarea
              id="pedido-ideia"
              rows="3"
              maxLength="400"
              placeholder="Tema, cores, nome no bolo, sabor preferido"
              value={order.idea}
              onChange={(e) => set('idea')(e.target.value)}
            />
          </div>
        </form>

        <aside className="order__preview" data-rise aria-label="Prévia da mensagem">
          <div className="bubble">
            {lines.map((l, i) => {
              const [label, ...rest] = l.split(': ');
              return (
                <p key={label}>
                  {i === 0 ? l : <><span>{label}: </span><strong key={l}>{rest.join(': ')}</strong></>}
                </p>
              );
            })}
          </div>
          <a className="btn btn-primary" href={whatsappLink(lines.join('\n'))} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={20} /> Enviar no WhatsApp
          </a>
        </aside>
      </div>

      <ol className="order__steps" aria-label="Como funciona">
        {STEPS.map((s) => (
          <li key={s.title} data-rise>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
