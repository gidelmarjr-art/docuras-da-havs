import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './sections/Hero/Hero';
import Marquee from './sections/Marquee/Marquee';
import Showcase from './sections/Showcase/Showcase';
import Categories from './sections/Categories/Categories';
import Gallery from './sections/Gallery/Gallery';
import About from './sections/About/About';
import HowItWorks from './sections/HowItWorks/HowItWorks';
import Faq from './sections/Faq/Faq';
import InstagramCTA from './sections/InstagramCTA/InstagramCTA';
import Footer from './sections/Footer/Footer';
import { scrollToId } from './lib/motion';

export default function App() {
  const [category, setCategory] = useState('todos');

  const [jump, setJump] = useState(0);

  const openCategory = useCallback((slug) => {
    setCategory(slug);
    setJump((n) => n + 1);
  }, []);

  // só rola depois que a galeria refez as medidas: o refresh cancelaria a rolagem
  useEffect(() => {
    if (jump) scrollToId('galeria');
  }, [jump]);

  // quem chega da página Sobre por um link como /#galeria
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || id === 'topo') return;
    document.fonts.ready.then(() => requestAnimationFrame(() => scrollToId(id, 'auto')));
  }, []);

  return (
    <>
      <a className="skip" href="#favoritos">Pular para os bolos</a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Showcase />
        <Categories onSelect={openCategory} />
        <Gallery active={category} onChange={setCategory} />
        <About />
        <HowItWorks />
        <Faq />
        <InstagramCTA />
      </main>
      <Footer />
    </>
  );
}
