import margaridas from '../../assets/vitrine/bolo-margaridas-abelhas.webp';
import jardim from '../../assets/vitrine/bolo-jardim-rosas.webp';
import pedrarias from '../../assets/vitrine/bolo-pedrarias.webp';
import './Marquee.css';

const ITEMS = [
  { text: 'Feito à mão', img: jardim },
  { text: 'Sob encomenda', img: margaridas },
  { text: 'Buttercream artesanal', img: pedrarias },
  { text: 'Para toda ocasião', img: jardim },
  { text: 'Brigadeiro gourmet', img: margaridas },
];

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1, 2, 3].map((copy) => (
          <div className="marquee__group" key={copy}>
            {ITEMS.map((item) => (
              <span className="marquee__item" key={item.text}>
                {item.text}
                <img src={item.img} alt="" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
