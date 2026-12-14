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
  tipográfico, grade ou carrossel), imagem com texto, texto, depoimentos, perguntas frequentes, benefícios e vídeo.
- **Estilos para escolher nas configurações do tema:**
  - cabeçalho: logo à esquerda com o menu na linha, logo no centro com o menu embaixo, ou mínimo, com o menu
    na gaveta; fixo ao rolar e transparente sobre o banner principal; menu do celular em gaveta ou em tela
    inteira; busca e sacola em palavras ou ícones;
  - sacola: lateral, central ou flutuante sob o botão;
  - rodapé: editorial, com a frase da marca; centralizado e enxuto; ou em colunas iguais;
  - card de produto: minimalista, com as informações sobre a foto no hover, ou de catálogo, numerado;
  - página de produto: galeria com miniaturas ao lado, embaixo ou em grade, e as informações em acordeão ou
    em abas;
  - vitrine e busca: filtros num painel, na lateral ou numa barra no topo; grade editorial ou regular.
- **Configurações:** cores de fundo, superfície, texto, acento, botões, selo de promoção, cabeçalho, rodapé e
  barra de aviso; fontes, escala, peso, largura e caixa dos títulos; largura do conteúdo, espaço entre as seções,
  cantos e o card de produto (formato, segunda foto ao passar o mouse, selos e compra rápida).
- **Presets**, cada um com o seu conjunto de estilos:
  - Branco: galeria, serifa de alto contraste, menu na linha e sacola lateral;
  - Preto: noturno, com a Italiana em caixa alta, cabeçalho centralizado e transparente sobre o banner, sacola
    central, galeria em grade e informações em abas;
  - Off-white: tons de couro, Archivo estreita, botões arredondados, cabeçalho mínimo, cards de catálogo e
    filtros na lateral.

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
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)); a das fontes, a OFL.
