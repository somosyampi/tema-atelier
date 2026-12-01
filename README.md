# Atelier

Tema editorial da vitrine nova da Yampi, para moda autoral, alfaiataria e luxo: monocromático, com grade
assimétrica, fotos grandes e tipografia de alto contraste.

## Usar numa loja

Instale o Atelier pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Seções da moda autoral:** lookbook com "compre o look" (peças numeradas sobre a foto), mosaico editorial
  assimétrico, manifesto em texto grande, coleção em destaque dividida entre imagem e texto e faixa da coleção
  em movimento (parada para quem pede menos movimento).
- **Seções de sempre:** banner principal (dividido, imagem inteira, moldura ou só tipografia), banners
  promocionais, carrossel de imagens, vitrine de coleção, produtos em destaque, lista de categorias (índice
  tipográfico ou grade), imagem com texto, texto, depoimentos, perguntas frequentes, benefícios e vídeo.
- **Cabeçalho:** logo à esquerda ou no centro; menu na barra (com submenu largo), em gaveta ou em tela inteira;
  busca e sacola em ícones ou em palavras.
- **Vitrine e produto:** grade editorial com peças maiores no ritmo da página, filtros num painel ou na lateral,
  ordenação num menu curto, galeria com miniaturas ao lado e informações fixas na rolagem.
- **Configurações:** cores de fundo, superfície, texto, acento, botões, selo de promoção, cabeçalho, rodapé e
  barra de aviso; fontes, escala, peso, largura e caixa dos títulos; largura do conteúdo, espaço entre as seções,
  cantos e o estilo do card de produto (formato, segunda foto ao passar o mouse, selos e compra rápida).
- **Presets:** Branco (galeria, serifa de alto contraste), Preto (noturno, Italiana em caixa alta) e Off-white
  (tons de couro, Archivo estreita e botões arredondados).

## Fontes

As fontes vêm do Google Fonts e ficam em `public/fonts/`, servidas pelo próprio tema, só nos subconjuntos
`latin` e `latin-ext`. Todas têm a licença SIL Open Font License 1.1:

- [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display), dos títulos, com o itálico;
- [Italiana](https://fonts.google.com/specimen/Italiana), a alternativa fina dos títulos;
- [Archivo](https://fonts.google.com/specimen/Archivo), variável em peso e largura, do texto e dos rótulos.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo de temas.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@yampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)); a das fontes, a OFL.
