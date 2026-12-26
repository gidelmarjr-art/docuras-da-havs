import jardim from '../assets/vitrine/bolo-jardim-rosas.webp';
import margaridas from '../assets/vitrine/bolo-margaridas-abelhas.webp';
import pedrarias from '../assets/vitrine/bolo-pedrarias.webp';
import laco from '../assets/vitrine/bolo-laco-pink.webp';
import casamento from '../assets/vitrine/bolo-casamento-tres-andares.webp';
import floral from '../assets/vitrine/bolo-floral-rosa-dourado.webp';
import camisa from '../assets/vitrine/bolo-alt2.webp';

/* word: nome gigante atrás do bolo. field: cor do fundo quando ele está na frente. */
export const SHOWCASE = [
  { id: 'jardim', img: jardim, word: 'Jardim', title: 'Jardim de rosas', desc: 'Portal, janela e trepadeira de rosas em buttercream.', field: '#ffb9cf' },
  { id: 'margaridas', img: margaridas, word: 'Colmeia', title: 'Margaridas e abelhinhas', desc: 'Margaridas em relevo e uma trilha de abelhas em volta do bolo.', field: '#8fc7ea' },
  { id: 'casamento', img: casamento, word: 'Altar', title: 'Três andares clássico', desc: 'Drapeados e conchas em buttercream branco, para casamento.', field: '#a9bf8f' },
  { id: 'laco', img: laco, word: 'Laço', title: 'Laço pink', desc: 'Canelado com pérolas, laço de organza e plaquinha com o nome.', field: '#f3a35c' },
  { id: 'pedrarias', img: pedrarias, word: 'Joia', title: 'Pedraria colorida', desc: 'Coberto de pedras coloridas, cordões e pérolas.', field: '#f7cf52' },
  { id: 'floral', img: floral, word: 'Pétala', title: 'Pintura floral e folha de ouro', desc: 'Flores feitas à mão com folha de ouro comestível.', field: '#c5abe6' },
  { id: 'camisa', img: camisa, word: 'Golaço', title: 'Camisa 10', desc: 'Bolo de mesversário com a camisa da seleção em buttercream.', field: '#7fc4a0' },
];
