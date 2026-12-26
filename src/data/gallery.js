import novoVintageNatalino from '../assets/images/vintage-natalino.webp';
import novoVintageLilas from '../assets/images/vintage-lilas.webp';
import novoLavandasJardim from '../assets/images/lavandas-jardim.webp';
import novoFundoDoMar from '../assets/images/fundo-do-mar.webp';
import novoCapitulo30 from '../assets/images/capitulo-30.webp';
import novoDocesFinosFlores from '../assets/images/doces-finos-flores.webp';
import novoLacoOrganza from '../assets/images/laco-organza.webp';
import novoRosaPerolas from '../assets/images/rosa-perolas.webp';
import novoDegradeAzul from '../assets/images/degrade-azul.webp';
import novoPaoDeMelNatal from '../assets/images/pao-de-mel-natal.webp';
import novoGemeos from '../assets/images/gemeos.webp';
import novoDocesFinosCaixas from '../assets/images/doces-finos-caixas.webp';
import boloTemaBrasil from '../assets/images/bolo-tema-brasil.jpg';
import boloLeviBrasil from '../assets/images/bolo-alt2.jpg';
import boloMargaridas from '../assets/images/bolo-margaridas-abelhas.jpg';
import boloCasamento from '../assets/images/bolo-casamento-tres-andares.jpg';
import boloDiaDosPais from '../assets/images/bolos-dia-dos-pais.jpg';
import boloJardimRosas from '../assets/images/bolo-jardim-rosas.jpg';
import boloClassicoRosa from '../assets/images/bolo-classico-rosa.jpg';
import boloLacoPink from '../assets/images/bolo-laco-pink.jpg';
import boloPedrarias from '../assets/images/bolo-pedrarias.jpg';
import caixaDiaDasMaes from '../assets/images/caixa-presente-dia-das-maes.jpg';
import tableteFerrero from '../assets/images/tablete-ferrero.jpg';
import tabletePistache from '../assets/images/tablete-pistache.jpg';
import boloLacosBrancos from '../assets/images/bolo-lacos-brancos.jpg';
import boloFloralDourado from '../assets/images/bolo-floral-rosa-dourado.jpg';
import boloHappyBirthday from '../assets/images/bolo-happy-birthday.jpg';
import boloSara40 from '../assets/images/bolo-sara-40.jpg';

// Categorias usadas nos filtros da galeria
export const CATEGORIES = [
  { slug: 'todos', label: 'Todos' },
  { slug: 'novidades', label: 'Novidades' },
  { slug: 'aniversario', label: 'Aniversário' },
  { slug: 'casamento', label: 'Casamento' },
  { slug: 'tematico', label: 'Temáticos' },
  { slug: 'doces', label: 'Docinhos & caixas' },
];

// novidade: postados no Instagram entre setembro e dezembro de 2026
export const GALLERY = [
  {
    id: 'novo-vintage-natalino',
    src: novoVintageNatalino,
    size: [1000, 1091],
    title: 'Vintage natalino',
    desc: 'Bolo branco com babados verdes, bordas vermelhas e laços de cetim',
    category: 'tematico',
    isNew: true,
  },
  {
    id: 'novo-vintage-lilas',
    src: novoVintageLilas,
    size: [1000, 1111],
    title: 'Vintage lilás',
    desc: 'Bolo lilás com brilho, babados no bico e pérolas',
    category: 'aniversario',
    isNew: true,
  },
  {
    id: 'novo-lavandas-jardim',
    src: novoLavandasJardim,
    size: [1000, 1111],
    title: 'Lavandas',
    desc: 'Hastes de lavanda feitas no bico e borboletas, para um mesversário',
    category: 'aniversario',
    isNew: true,
  },
  {
    id: 'novo-fundo-do-mar',
    src: novoFundoDoMar,
    size: [1000, 1056],
    title: 'Fundo do mar',
    desc: 'Conchas, estrelas-do-mar, pérolas e toques de dourado',
    category: 'tematico',
    isNew: true,
  },
  {
    id: 'novo-capitulo-30',
    src: novoCapitulo30,
    size: [1000, 972],
    title: 'Capítulo 30',
    desc: 'Jardim de flores em buttercream subindo pela lateral do bolo',
    category: 'aniversario',
    isNew: true,
  },
  {
    id: 'novo-doces-finos-flores',
    src: novoDocesFinosFlores,
    size: [938, 1200],
    title: 'Doces finos em flor',
    desc: 'Doces em forminhas de flor azul, morangos e uvas',
    category: 'doces',
    isNew: true,
  },
  {
    id: 'novo-laco-organza',
    src: novoLacoOrganza,
    size: [1000, 1000],
    title: 'Laço de organza',
    desc: 'Bolo com pérolas e um laço de organza rosa que desce até a base',
    category: 'aniversario',
    isNew: true,
  },
  {
    id: 'novo-rosa-perolas',
    src: novoRosaPerolas,
    size: [1000, 920],
    title: 'Rosa com pérolas',
    desc: 'Dois bolos rosa com borda no bico e pérolas, de 1 kg e 2 kg',
    category: 'aniversario',
    isNew: true,
  },
  {
    id: 'novo-degrade-azul',
    src: novoDegradeAzul,
    size: [900, 1200],
    title: 'Degradê azul',
    desc: 'Buttercream em degradê do azul ao branco, com folha dourada',
    category: 'aniversario',
    isNew: true,
  },
  {
    id: 'novo-pao-de-mel-natal',
    src: novoPaoDeMelNatal,
    size: [896, 896],
    title: 'Pão de mel de Natal',
    desc: 'Pães de mel com laços, guirlanda e árvore',
    category: 'doces',
    isNew: true,
  },
  {
    id: 'novo-gemeos',
    src: novoGemeos,
    size: [1000, 1000],
    title: 'Bolos dos gêmeos',
    desc: 'Um bolo de futebol e um de laço para a mesma festa',
    category: 'tematico',
    isNew: true,
  },
  {
    id: 'novo-doces-finos-caixas',
    src: novoDocesFinosCaixas,
    size: [938, 1200],
    title: 'Mesa de doces finos',
    desc: 'Caixas com doces finos de morango, uva e corações',
    category: 'doces',
    isNew: true,
  },
  {
    id: 'jardim-rosas',
    src: boloJardimRosas,
    size: [816, 862],
    title: 'Jardim de rosas',
    desc: 'Bolo aniversário com portal e trepadeira de rosas em buttercream',
    category: 'tematico',
  },
  {
    id: 'casamento',
    src: boloCasamento,
    size: [648, 862],
    title: 'Três andares clássico',
    desc: 'Bolo de casamento em três andares, drapeados em buttercream branco',
    category: 'casamento',
  },
  {
    id: 'tema-brasil',
    src: boloTemaBrasil,
    size: [646, 868],
    title: 'Verde e amarelo',
    desc: 'Bolo temático seleção brasileira, degradê em buttercream',
    category: 'tematico',
  },
  {
    id: 'levi-brasil',
    src: boloLeviBrasil,
    size: [648, 866],
    title: 'Camisa 10',
    desc: 'Bolo de mesversário com a camisa da seleção em buttercream',
    category: 'aniversario',
  },
  {
    id: 'margaridas',
    src: boloMargaridas,
    size: [776, 866],
    title: 'Margaridas & abelhinhas',
    desc: 'Bolo pintado à mão com margaridas e trilha de abelhas',
    category: 'aniversario',
  },
  {
    id: 'classico-rosa',
    src: boloClassicoRosa,
    size: [771, 862],
    title: 'Laços & buquês',
    desc: 'Bolo clássico com drapeados, laços e buquês em buttercream rosa',
    category: 'casamento',
  },
  {
    id: 'laco-pink',
    src: boloLacoPink,
    size: [806, 864],
    title: 'Laço pink',
    desc: 'Bolo canelado com pérolas e laço de organza pink',
    category: 'aniversario',
  },
  {
    id: 'pedrarias',
    src: boloPedrarias,
    size: [646, 864],
    title: 'Pedraria colorida',
    desc: 'Bolo coberto com aplicação de pedrarias coloridas',
    category: 'aniversario',
  },
  {
    id: 'lacos-brancos',
    src: boloLacosBrancos,
    size: [646, 868],
    title: 'Laços de noiva',
    desc: 'Bolo branco com laços de organza e pérolas, para casamentos e bodas',
    category: 'casamento',
  },
  {
    id: 'floral-dourado',
    src: boloFloralDourado,
    size: [688, 864],
    title: 'Pintura floral & folha de ouro',
    desc: 'Flores pintadas à mão com detalhes em folha de ouro comestível',
    category: 'aniversario',
  },
  {
    id: 'happy-birthday',
    src: boloHappyBirthday,
    size: [660, 866],
    title: 'Happy Birthday colorido',
    desc: 'Lettering colorido feito à mão em buttercream branco',
    category: 'aniversario',
  },
  {
    id: 'sara-40',
    src: boloSara40,
    size: [759, 863],
    title: 'Flores pintadas',
    desc: 'Bolo com flores pintadas à mão e topper personalizado',
    category: 'aniversario',
  },
  {
    id: 'dia-dos-pais',
    src: boloDiaDosPais,
    size: [644, 864],
    title: 'Caixas Dia dos Pais',
    desc: 'Mini bolos e brigadeiros temáticos em caixa presente',
    category: 'doces',
  },
  {
    id: 'dia-das-maes',
    src: caixaDiaDasMaes,
    size: [648, 864],
    title: 'Caixa Dia das Mães',
    desc: 'Mini bolo e brigadeiros florais em caixa presente com fita',
    category: 'doces',
  },
  {
    id: 'tablete-ferrero',
    src: tableteFerrero,
    size: [865, 864],
    title: 'Tablete Ferrero',
    desc: 'Tablete de chocolate ao leite com trufas e avelãs',
    category: 'doces',
  },
  {
    id: 'tablete-pistache',
    src: tabletePistache,
    size: [649, 865],
    title: 'Tablete pistache',
    desc: 'Tablete de chocolate com ganache e brigadeiro de pistache',
    category: 'doces',
  },
];

export const OCCASIONS = [
  {
    slug: 'aniversario',
    title: 'Aniversário',
    desc: 'Temas, cores e personagens escolhidos por você, do smash cake aos 100 anos.',
    img: novoCapitulo30,
    focus: '50% 62%',
  },
  {
    slug: 'casamento',
    title: 'Casamento',
    desc: 'Andares, drapeados e sabores para o dia mais importante.',
    img: boloCasamento,
    focus: '50% 48%',
  },
  {
    slug: 'tematico',
    title: 'Temáticos',
    desc: 'Pintura à mão, esculturas e cenários, sem limite para a criatividade.',
    img: novoFundoDoMar,
    focus: '60% 60%',
  },
  {
    slug: 'doces',
    title: 'Docinhos',
    desc: 'Doces finos, brigadeiros gourmet, tabletes e caixas para presentear.',
    img: novoDocesFinosFlores,
    focus: '45% 60%',
  },
];
