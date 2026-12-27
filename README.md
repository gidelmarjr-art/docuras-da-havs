# Doçuras da Hav's

Site de um ateliê de bolos e doces personalizados no Gama, Distrito Federal. O visitante vê o bolo se montar na abertura, conhece os trabalhos do ateliê, **monta o próprio pedido** e envia a mensagem pronta pelo WhatsApp.

**Site publicado:** [docuras-da-havs.vercel.app](https://docuras-da-havs.vercel.app) · **Instagram:** [@docurasdahavs](https://www.instagram.com/docurasdahavs/)

![Abertura do site: o nome Doçuras atrás de um bolo com rosas em buttercream](docs/abertura.webp)

**Neste arquivo:** [O que o site faz](#o-que-o-site-faz) · [As páginas](#as-páginas) · [Como rodar](#como-rodar) · [Como mudar o conteúdo](#como-mudar-o-conteúdo) · [Como o projeto é organizado](#como-o-projeto-é-organizado) · [Como funciona por dentro](#como-funciona-por-dentro) · [Antes de publicar](#antes-de-publicar)

## O que o site faz

- **Entrada animada:** massa, recheio, cobertura e flores caem na tela, camada por camada, até formar o bolo.
- **Bolo que abre na rolagem:** as camadas se separam e mostram o que tem dentro.
- **Favoritos da casa:** sete bolos em um carrossel, com o nome de cada um em letras gigantes ao fundo.
- **Galeria com filtros:** 28 fotos por ocasião, começando pelas mais recentes. Cada foto abre em tamanho grande e pode virar um pedido.
- **Pedido pelo WhatsApp:** o visitante marca as opções e a mensagem já sai escrita.
- **Página Sobre:** o que é confeitaria afetiva, a história de alguns bolos e como cada um nasce.

![Animação: o bolo se monta em camadas e, na rolagem, abre para mostrar massa e recheio](docs/animacao.webp)

## As páginas

### Página inicial (`/`)

#### Por dentro de cada bolo

Durante a rolagem, a tela fica presa e o bolo se abre. Cada camada ganha uma legenda: decoração, massa, recheio e prato.

![O bolo aberto, com as camadas de massa e recheio separadas](docs/bolo-aberto.webp)

#### Favoritos

Dá para arrastar, usar as setas da tela ou as do teclado. O botão "Quero um assim" abre o WhatsApp já com o nome do bolo.

![Favoritos: o bolo vintage lilás no centro, sobre fundo laranja](docs/favoritos.webp)

#### Monte o seu pedido

Ocasião, estilo, número de pessoas, data e uma ideia livre. A prévia da mensagem muda a cada escolha.

![Formulário de pedido preenchido, com a prévia da mensagem ao lado](docs/pedido.webp)

#### Da ocasião à encomenda

| Ocasiões                                                                       | Galeria                                                       |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| ![Cartões de aniversário, casamento, temáticos e docinhos](docs/ocasioes.webp) | ![Fotos dos bolos, com os filtros no topo](docs/galeria.webp) |
| **Foto aberta**                                                                | **O ateliê**                                                  |
| ![Um bolo em tamanho grande, com o botão de pedido](docs/foto.webp)            | ![Fotos do trabalho do ateliê](docs/atelie.webp)              |

Escolher uma ocasião leva à galeria já filtrada. A página termina com as dúvidas frequentes, a chamada final e o rodapé, com os contatos.

![Dúvidas frequentes, com a primeira resposta aberta](docs/duvidas.webp)

### Sobre (`/sobre/`)

Uma página só para contar quem faz os bolos: o que é confeitaria afetiva, quatro encomendas e a ideia por trás delas, o que sai do ateliê e o caminho de um bolo, da conversa até a festa.

![Abertura da página Sobre, com cinco bolos em leque](docs/sobre.webp)

| Bolos que contam histórias                                                          | O que sai do ateliê                                                      |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| ![Bolo com lavandas e dois bolos de uma festa de gêmeos](docs/sobre-historias.webp) | ![Caixas de doces finos e a lista do que é feito](docs/sobre-doces.webp) |

### No celular

O site tem uma composição própria para telas de até 859 px de largura.

![Abertura, favoritos, pedido e página Sobre no celular](docs/celular.webp)

### Como a mensagem é montada

O texto do WhatsApp nasce das escolhas do visitante. Se a data ficar em branco, ela sai como "a combinar". A linha da ideia só aparece quando algo foi escrito.

Exemplo, o pedido da foto acima:

| Escolha       | Linha na mensagem                               |
| ------------- | ----------------------------------------------- |
| Ocasião       | Ocasião: Casamento                              |
| Estilo        | Estilo: Laços e pérolas                         |
| Pessoas       | Pessoas: cerca de 80                            |
| Data          | Data: 20/03/2027                                |
| Ideia (livre) | Minha ideia: Tons de branco, com flores no topo |

O site não mostra preços. O valor depende do projeto e é passado na conversa.

## Como rodar

É preciso ter o Node.js instalado, na versão 20.19 ou na 22.12 em diante.

```bash
npm install
npm run dev
```

O terminal mostra o endereço, que costuma ser `http://localhost:5173`. A página Sobre fica em `/sobre/`.

| Comando           | O que faz                                           |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Abre o site no computador e atualiza a cada mudança |
| `npm run lint`    | Procura erros no código                             |
| `npm run build`   | Gera a versão final na pasta `dist/`                |
| `npm run preview` | Mostra a versão final antes de publicar             |

## Como mudar o conteúdo

| O que mudar                                 | Onde                                     |
| ------------------------------------------- | ---------------------------------------- |
| WhatsApp, Instagram, e-mail e cidade        | `src/data/siteConfig.js`                 |
| Fotos, filtros e ocasiões da galeria        | `src/data/gallery.js`                    |
| Bolos dos favoritos                         | `src/data/showcase.js`                   |
| Perguntas e respostas                       | `src/data/faq.js`                        |
| Links do menu e do rodapé                   | `src/data/nav.js`                        |
| Opções e etapas do pedido                   | `src/sections/HowItWorks/HowItWorks.jsx` |
| Textos da página Sobre                      | `src/pages/AboutPage.jsx`                |
| Cores e tamanhos de texto                   | `src/styles/variables.css`               |
| Título e descrição para o Google e as redes | `index.html` e `sobre/index.html`        |

### Colocar uma foto nova na galeria

1. Salve a imagem em `src/assets/images/`, de preferência em WebP e com 1000 px de largura.
2. Importe a imagem no topo de `src/data/gallery.js`.
3. Acrescente um item no começo da lista `GALLERY`:

```js
{
  id: 'novo-bolo',
  src: novoBolo,
  size: [1000, 1111], // largura e altura da imagem
  title: 'Nome do bolo',
  desc: 'O que aparece na foto',
  category: 'aniversario', // aniversario, casamento, tematico ou doces
  isNew: true, // mostra no filtro Novidades
},
```

Os favoritos usam fotos com o fundo recortado, que ficam em `src/assets/vitrine/`.

## Como o projeto é organizado

```
index.html        Página inicial
sobre/            Página Sobre
src/
  main.jsx        Entrada da página inicial
  sobre.jsx       Entrada da página Sobre
  App.jsx         Ordem das seções da página inicial
  sections/       Seções, uma pasta para cada, com o próprio estilo
  pages/          Conteúdo da página Sobre
  components/     Cabeçalho, ícones e enfeites
  data/           Conteúdo editável
  lib/            Animação e rolagem
  styles/         Cores, tamanhos e estilos comuns
  assets/
    bolo/         Peças do bolo da abertura
    vitrine/      Bolos recortados dos favoritos
    images/       Fotos da galeria e da página Sobre
public/           Ícone e imagem de compartilhamento
docs/             Fotos deste README
```

### Tecnologias

| Tecnologia             | Para que serve aqui                        |
| ---------------------- | ------------------------------------------ |
| React 19               | Páginas e componentes                      |
| Vite 8                 | Servidor de desenvolvimento e versão final |
| GSAP 3 e ScrollTrigger | Entrada da abertura e animações de rolagem |
| Canvas 2D              | Desenho do bolo, peça por peça             |
| CSS puro               | Estilos por seção, com as cores da marca   |
| Caprasimo e Work Sans  | Fontes, servidas pelo próprio site         |
| oxlint                 | Verificação do código                      |
| Vercel                 | Hospedagem                                 |

## Como funciona por dentro

- **Bolo da abertura:** `src/sections/Hero/cakeScene.js` desenha as peças em um canvas. A cobertura e as flores vêm da foto de um bolo real do ateliê. A massa e o recheio são um render 3D feito no mesmo ângulo da foto.
- **Rolagem:** `Hero.jsx` prende a abertura à tela e usa o avanço da rolagem para abrir o bolo. Quem rola antes de a montagem terminar não espera: ela acelera.
- **Entradas dos textos:** `src/lib/motion.js` faz subir cada elemento marcado com `data-rise`, uma única vez, quando ele aparece.
- **Duas páginas:** `vite.config.js` gera a inicial e a Sobre como páginas separadas, cada uma com título e descrição próprios. Links como `/#galeria` funcionam nas duas.
- **Pedido:** `whatsappLink`, em `src/data/siteConfig.js`, transforma a mensagem em um link do WhatsApp. O site não tem servidor de pedidos, banco de dados nem pagamento.
- **Acessibilidade:** quem prefere menos movimento no aparelho vê o site sem as animações de entrada e de rolagem. Há também atalho para o conteúdo, carrossel e fotos pelo teclado e textos alternativos nas imagens.

## Antes de publicar

- [ ] Confirmar com o ateliê as respostas sobre prazo, pagamento, entrega e alergias, em `src/data/faq.js`.
- [ ] Confirmar a autorização para usar as fotos de bolos com nomes de crianças.
- [ ] Conferir se o WhatsApp e o e-mail de `src/data/siteConfig.js` estão ativos.
- [ ] Rodar `npm run lint` e `npm run build` sem erros.
- [ ] Abrir as duas páginas no celular e enviar um pedido de teste.

A Vercel publica o site a cada envio para a branch `main`.
