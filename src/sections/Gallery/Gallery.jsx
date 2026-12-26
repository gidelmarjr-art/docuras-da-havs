import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, GALLERY } from '../../data/gallery';
import { whatsappLink } from '../../data/siteConfig';
import { ArrowIcon, CloseIcon, WhatsAppIcon } from '../../components/Icons';
import { gsap, reducedMotion, riseIn, ScrollTrigger } from '../../lib/motion';
import './Gallery.css';

const FIRST = 12;

function useColumns() {
  const query = () => (window.matchMedia('(min-width: 1100px)').matches ? 4 : window.matchMedia('(min-width: 720px)').matches ? 3 : 2);
  const [columns, setColumns] = useState(query);
  useEffect(() => {
    const onResize = () => setColumns(query());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return columns;
}

export default function Gallery({ active, onChange }) {
  const root = useRef(null);
  const grid = useRef(null);
  const dialog = useRef(null);
  const [zoom, setZoom] = useState(null);
  const count = useColumns();

  const [all, setAll] = useState(false);
  const items = GALLERY.filter((g) => active === 'todos' || (active === 'novidades' ? g.isNew : g.category === active));
  const shown = all ? items : items.slice(0, FIRST);
  const columns = Array.from({ length: count }, (_, c) => shown.filter((_item, i) => i % count === c));
  const photo = zoom === null ? null : items[zoom];

  useEffect(() => riseIn(root.current), []);

  useEffect(() => {
    ScrollTrigger.refresh();
    if (reducedMotion()) return undefined;
    const tween = gsap.fromTo(
      grid.current.querySelectorAll('.photo'),
      { y: 40, autoAlpha: 0, scale: 0.95 },
      {
        y: 0, autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.035, clearProps: 'transform',
        scrollTrigger: { trigger: grid.current, start: 'top 85%', once: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [active, count, all]);

  const open = (item) => {
    setZoom(items.indexOf(item));
    dialog.current.showModal();
  };
  const step = (n) => setZoom((z) => (z + n + items.length) % items.length);

  return (
    <section id="galeria" className="gallery" ref={root}>
      <div className="section-head">
        <h2 className="section-title" data-rise>Já saíram do forno</h2>
        <p data-rise>Trabalhos reais do ateliê, começando pelos mais recentes. Toque em uma foto para ver de perto e pedir um parecido.</p>
        <div className="gallery__filters" role="group" aria-label="Filtrar por ocasião" data-rise>
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c.slug}
              aria-pressed={active === c.slug}
              className={`chip ${active === c.slug ? 'is-on' : ''}`}
              onClick={() => onChange(c.slug)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery__grid" ref={grid}>
        {columns.map((column, c) => (
          <div className="gallery__column" key={c}>
            {column.map((item) => (
              <button type="button" className="photo" key={item.id} onClick={() => open(item)}>
                <img src={item.src} alt={item.desc} width={item.size[0]} height={item.size[1]} loading="lazy" />
                <span className="photo__title">{item.title}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      {!all && items.length > FIRST && (
        <button type="button" className="btn btn-primary gallery__more" onClick={() => setAll(true)}>
          Ver todas as {items.length} fotos
        </button>
      )}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={photo?.title}
        onClose={() => setZoom(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {photo && (
          <div className="lightbox__box">
            <img src={photo.src} alt={photo.desc} key={photo.id} />
            <div className="lightbox__info">
              <h3>{photo.title}</h3>
              <p>{photo.desc}.</p>
              <a
                className="btn btn-primary"
                href={whatsappLink(`Olá! Vi "${photo.title}" na galeria do site e quero um assim. Pode me passar um orçamento?`)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={18} /> Quero um assim
              </a>
              <div className="lightbox__nav">
                <button type="button" aria-label="Foto anterior" className="is-prev" onClick={() => step(-1)}><ArrowIcon size={24} /></button>
                <button type="button" aria-label="Próxima foto" onClick={() => step(1)}><ArrowIcon size={24} /></button>
              </div>
            </div>
            <button type="button" className="lightbox__close" aria-label="Fechar" onClick={() => dialog.current.close()}>
              <CloseIcon size={26} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
