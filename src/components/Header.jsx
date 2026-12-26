import { useEffect, useRef, useState } from 'react';
import { SITE, whatsappLink } from '../data/siteConfig';
import { scrollToId } from '../lib/motion';
import { WhatsAppIcon, MenuIcon, CloseIcon } from './Icons';
import seal from '../assets/logo-selo.webp';
import './Header.css';

const LINKS = [
  { id: 'favoritos', label: 'Favoritos' },
  { id: 'ocasioes', label: 'Ocasiões' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'sobre', label: 'Ateliê' },
  { id: 'pedir', label: 'Como pedir' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burger = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const button = burger.current;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button?.focus();
    };
    const wide = window.matchMedia('(min-width: 960px)');
    const onWide = () => setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  // navegação suave para qualquer âncora da página
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || e.metaKey || e.ctrlKey) return;
      const id = link.getAttribute('href').slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      setOpen(false);
      document.body.style.overflow = '';
      scrollToId(id);
      window.history.replaceState(null, '', `#${id}`);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <header className={`header ${scrolled && !open ? 'is-scrolled' : ''}`}>
        <a href="#topo" className="header__logo" aria-label={`${SITE.name}, início`}>
          <img src={seal} alt="" width="52" height="52" />
          <span>{SITE.name}</span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`}>{l.label}</a>
          ))}
        </nav>

        <a className="btn btn-primary header__cta" href={whatsappLink()} target="_blank" rel="noreferrer">
          Pedir orçamento
        </a>

        <button
          ref={burger}
          type="button"
          className="header__burger"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size={26} /> : <MenuIcon size={26} />}
        </button>
      </header>

      {/* fora do header: assim o painel sempre ocupa a tela inteira */}
      <div id="menu-mobile" className={`menu ${open ? 'is-open' : ''}`} inert={!open}>
        <nav aria-label="Menu">
          {LINKS.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} style={{ '--i': i }}>{l.label}</a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            <WhatsAppIcon size={18} /> Pedir orçamento
          </a>
          <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">{SITE.instagramHandle}</a>
        </div>
      </div>
    </>
  );
}
