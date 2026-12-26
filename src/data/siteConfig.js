export const SITE = {
  name: "Doçuras da Hav's",
  tagline: 'Bolos e doces artesanais sob encomenda',
  instagramUrl: 'https://www.instagram.com/docurasdahavs/',
  instagramHandle: '@docurasdahavs',
  whatsappNumber: '556199485448',
  city: 'Gama, Brasília DF',
  email: 'contato@docurasdahavs.com.br',
};

export function whatsappLink(message = 'Olá, gostaria de fazer um orçamento!') {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
