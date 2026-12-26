import lavandas from '../../assets/vitrine/lavandas.webp';
import lilas from '../../assets/vitrine/vintage-lilas.webp';
import natal from '../../assets/vitrine/vintage-natalino.webp';
import './Marquee.css';

const ITEMS = [
  { text: 'Confeitaria afetiva', img: lilas },
  { text: 'Sob encomenda', img: lavandas },
  { text: 'Buttercream artesanal', img: natal },
  { text: 'Para toda ocasião', img: lilas },
  { text: 'Brigadeiro gourmet', img: lavandas },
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
