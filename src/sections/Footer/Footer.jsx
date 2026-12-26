import { SITE, whatsappLink } from '../../data/siteConfig';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contato" className="footer">
      <div className="footer__row">
        <p className="footer__tagline">{SITE.tagline}, em {SITE.city}.</p>
        <nav aria-label="Rodapé">
          <a href="#favoritos">Favoritos</a>
          <a href="#ocasioes">Ocasiões</a>
          <a href="#galeria">Galeria</a>
          <a href="#sobre">Ateliê</a>
          <a href="#pedir">Como pedir</a>
        </nav>
        <address>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">{SITE.instagramHandle}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </address>
      </div>
      <p className="footer__word" aria-hidden="true">{SITE.name}</p>
      <p className="footer__legal">© {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.</p>
    </footer>
  );
}
