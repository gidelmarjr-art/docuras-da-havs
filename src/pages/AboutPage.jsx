import { useEffect, useRef } from 'react';
import Header from '../components/Header';
import InstagramCTA from '../sections/InstagramCTA/InstagramCTA';
import Footer from '../sections/Footer/Footer';
import { SITE, whatsappLink } from '../data/siteConfig';
import { WhatsAppIcon } from '../components/Icons';
import { gsap, reducedMotion, riseIn } from '../lib/motion';
import natal from '../assets/images/vintage-natalino.webp';
import lavandas from '../assets/images/lavandas-jardim.webp';
import mar from '../assets/images/fundo-do-mar.webp';
import lilas from '../assets/images/vintage-lilas.webp';
import capitulo from '../assets/images/capitulo-30.webp';
import gemeos from '../assets/images/gemeos.webp';
import perolas from '../assets/images/rosa-perolas.webp';
import finosFlores from '../assets/images/doces-finos-flores.webp';
import finosCaixas from '../assets/images/doces-finos-caixas.webp';
import './AboutPage.css';

const FAN = [
  { img: capitulo, alt: 'Bolo com jardim de flores rosa em buttercream' },
  { img: mar, alt: 'Bolo com conchas, estrelas-do-mar e pérolas' },
  { img: lavandas, alt: 'Bolo com lavandas e borboletas, segurado em uma das mãos em um jardim' },
  { img: natal, alt: 'Bolo natalino com bordas vermelhas e laços de cetim' },
  { img: lilas, alt: 'Bolo lilás com babados e pérolas' },
];

const STORIES = [
  {
    img: lavandas, focus: '50% 60%', alt: 'Bolo com lavandas e borboletas',
    title: 'Nove meses em lavanda',
    text: 'Para um nono mesversário, hastes de lavanda feitas no bico sobem pela lateral e borboletas pousam no topo.',
  },
  {
    img: gemeos, focus: '50% 50%', alt: 'Um bolo com bola de futebol e outro com laço de organza',
    title: 'Uma festa, dois bolos',
    text: 'Gêmeos comemorando juntos, cada um com a sua personalidade. Um bolo ganhou futebol, o outro um laço enorme de organza.',
  },
  {
    img: perolas, focus: '70% 50%', alt: 'Dois bolos rosa com pérolas, um menor e um maior',
    title: 'Dois tamanhos, dois sabores',
    text: 'Nos 28 anos, um bolo de 1 kg e outro de 2 kg, com sabores diferentes, para agradar todos os convidados.',
  },
  {
    img: mar, focus: '60% 60%', alt: 'Bolo com conchas, estrelas-do-mar e pérolas',
    title: 'O fundo do mar na mesa',
    text: 'Conchas, estrelas-do-mar, pérolas e toques de dourado, com delicadeza em cada detalhe.',
  },
];

const MENU = [
  { title: 'Bolos decorados', text: 'Flores no bico, pintura à mão, degradês, textura em buttercream e folha de ouro comestível.' },
  { title: 'Estilo vintage', text: 'Babados, conchas e drapeados feitos no saco de confeitar, com pérolas e laços.' },
  { title: 'Doces finos', text: 'Morango, uva, corações e forminhas de flor para montar a mesa da festa.' },
  { title: 'Bentô cakes', text: 'Bolos pequenos, para uma comemoração a dois ou um presente inesperado.' },
  { title: 'Datas especiais', text: 'Natal, Páscoa, Dia das Mães e Dia dos Pais, com criações próprias para cada época.' },
  { title: 'Caixas e tabletes', text: 'Brigadeiros gourmet, tabletes recheados e mini bolos em caixa para presentear.' },
];

const PROCESS = [
  { title: 'A conversa', text: 'Tudo começa pela pessoa. Quem é, do que gosta, como vai ser a festa e quantos convidados vêm.' },
  { title: 'O esboço', text: 'As referências viram um desenho com paleta de cores, tamanho e detalhes. Você aprova antes de qualquer massa ir ao forno.' },
  { title: 'A massa e o recheio', text: 'Os sabores combinados com você ganham forma em camadas, montadas para sustentar a decoração.' },
  { title: 'O saco de confeitar', text: 'É a parte mais demorada. Pétala, folha, babado e letra são feitos um a um.' },
  { title: 'A festa', text: 'Retirada ou entrega combinada pelo WhatsApp, para o bolo chegar inteiro até a mesa.' },
];

export default function AboutPage() {
  const root = useRef(null);

  useEffect(() => {
    const undo = riseIn(root.current);
    if (reducedMotion()) return undo;
    const ctx = gsap.context(() => {
      gsap.from('.sobre-hero__in', { y: 30, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07 });
      gsap.from('.fan__item', {
        yPercent: 70, rotate: (i) => (i - 2) * 11, autoAlpha: 0, duration: 1.2, ease: 'expo.out', delay: 0.2,
        stagger: { each: 0.07, from: 'center' },
      });
      gsap.utils.toArray('.fan__item img').forEach((el, i) => {
        gsap.to(el, { y: [-50, -24, 0, -24, -50][i], ease: 'none', scrollTrigger: { trigger: '.sobre-hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
      gsap.utils.toArray('.process li').forEach((el) => {
        gsap.fromTo(el, { opacity: 0.28 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 52%', scrub: 0.3 } });
      });
      gsap.fromTo('.menu-photos img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.menu-photos', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    }, root);
    return () => {
      ctx.revert();
      undo();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main ref={root} id="conteudo">
        <section className="sobre-hero">
          <h1 className="sobre-hero__in">Confeitaria afetiva, feita à mão</h1>
          <p className="sobre-hero__in">
            A Doçuras da Hav's é um ateliê de bolos e doces personalizados no Gama, no Distrito
            Federal. Cada encomenda é um projeto único, pensado para uma pessoa e uma data.
          </p>
          <div className="sobre-hero__actions sobre-hero__in">
            <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} /> Pedir orçamento
            </a>
            <a className="btn btn-soft" href="/#galeria">Ver a galeria</a>
          </div>
          <div className="fan">
            {FAN.map((f) => (
              <div className="fan__item" key={f.alt}><img src={f.img} alt={f.alt} /></div>
            ))}
          </div>
        </section>

        <section className="meaning">
          <h2 className="section-title" data-rise>O que é confeitaria afetiva?</h2>
          <div className="meaning__text">
            <p data-rise>
              É fazer um bolo que só faz sentido naquela festa. O sabor importa muito, mas o bolo
              também conta quem está comemorando, o que essa pessoa ama e por que todo mundo se
              reuniu em volta dela.
            </p>
            <p data-rise>
              Por isso aqui não há produção em série. Antes das cores e do recheio vem a conversa:
              a idade, o tema, as manias, a lembrança que não pode faltar. É dali que sai o desenho.
            </p>
            <p data-rise>
              O nome da marca vai gravado no prato dos bolos. É o jeito de assinar um trabalho feito
              do começo ao fim no ateliê.
            </p>
          </div>
          <dl className="meaning__facts" data-rise>
            <div><dt>Onde</dt><dd>Gama, Distrito Federal</dd></div>
            <div><dt>Como</dt><dd>Sob encomenda, com retirada ou entrega combinada</dd></div>
            <div>
              <dt>No Instagram</dt>
              <dd>Mais de 15 mil pessoas acompanham o <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">{SITE.instagramHandle}</a></dd>
            </div>
          </dl>
        </section>

        <section className="stories">
          <div className="section-head">
            <h2 className="section-title" data-rise>Bolos que contam histórias</h2>
            <p data-rise>Quatro encomendas recentes e a ideia por trás de cada uma.</p>
          </div>
          <div className="stories__grid">
            {STORIES.map((s) => (
              <article className="story" key={s.title} data-rise>
                <div className="story__photo"><img src={s.img} alt={s.alt} loading="lazy" style={{ objectPosition: s.focus }} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="makes">
          <div className="section-head">
            <h2 className="section-title" data-rise>O que sai do ateliê</h2>
            <p data-rise>Do bolo principal ao docinho da lembrança, tudo combina entre si.</p>
          </div>
          <div className="menu-photos">
            <div><img src={finosFlores} alt="Doces finos em forminhas de flor azul, morangos e uvas" loading="lazy" /></div>
            <div><img src={finosCaixas} alt="Caixas com doces finos variados" loading="lazy" /></div>
          </div>
          <dl className="makes__list">
            {MENU.map((m) => (
              <div key={m.title} data-rise><dt>{m.title}</dt><dd>{m.text}</dd></div>
            ))}
          </dl>
        </section>

        <section className="process">
          <h2 className="section-title" data-rise>Como um bolo nasce</h2>
          <ol>
            {PROCESS.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <a className="btn btn-primary" href="/#pedir" data-rise>Montar meu pedido</a>
        </section>

        <InstagramCTA />
      </main>
      <Footer />
    </>
  );
}
