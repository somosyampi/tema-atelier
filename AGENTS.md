# tema-atelier

O Atelier é um tema da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o
núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Branco, Preto e Off-white).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`: o `src/page.tsx` só monta a página.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o card e a grade de produtos (`card.tsx`), a vitrine que a categoria e a busca dividem
  (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes e imagens, servidas em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, compra rápida, carrinho, variação, busca, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca e filtros são popover; a sacola e a
   foto ampliada, `<dialog>`; perguntas, ordenação e vídeo, `<details>`; carrosséis, scroll-snap; a faixa em
   movimento e as animações ao rolar, CSS. Uma ilha é um componente `'use client'`, exportado pelo nome, com
   duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.
8. **Cores, fontes e medidas vêm dos tokens.** Toda configuração global com `css` vira uma variável em `:root`,
   que o editor troca ao vivo; o `theme.css` traz o mesmo valor padrão. Os títulos usam a escala `--t-*`, que já
   multiplica pelo tamanho escolhido; o espaço entre as seções é `--section`. Variação de uma seção vai em
   atributo `data-*` no elemento dela, e cor da seção, em variável no `style`, vazia quando o lojista não escolhe.
9. **Estilo que vale na loja toda mora nas configurações globais.** Cabeçalho, sacola, rodapé, card, galeria,
   informações do produto e filtros são `select` do `settings_schema.json`: as seções leem `model.settings` e
   põem a escolha num atributo `data-*`, que o CSS desenha. Os presets combinam esses estilos.
10. **Mudou a fonte padrão dos títulos?** Troque também o arquivo do `preload` em `src/index.tsx`.
11. **Movimento é opcional.** Toda animação respeita `prefers-reduced-motion`, e as que dependem da rolagem
    seguem também a configuração `motion`.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit à sacola" (`addKit`, `KIT_LABELS`, da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. Os ícones `shield` e
  `check` das garantias estão no `src/icons.ts`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `carousel`, `faq`,
  `image-text`, `manifesto`, `marquee`, `mosaic`, `perks`, `testimonials`, `text` e `video`. As outras
  (`categories`, `collection-split`, `featured`, `lookbook` e `shelf`) ficaram de fora: listam outros produtos,
  levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva os banners até a borda, dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o texto longo
  (`.prose`) fica em 72ch. O padrão do tema é a tela cheia.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: etiqueta, o padrão, com a descrição aberta e a ficha técnica numa etiqueta de costura
  (`.care-label`), e abas ou sanfonas, que segue "Informações do produto" (`product_info`) nas configurações.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** moda autoral, alfaiataria, couro e acessórios de luxo: marcas pequenas, de coleção e de corte.
- **Tom:** editorial e monocromático, de revista de moda: foto grande, muito branco e quase nenhum ornamento. Os
  textos são curtos e falam de tempo, corte e acabamento ("O essencial, sob medida", "o caimento de quem não tem
  pressa"), com o vocabulário do ateliê: peça, coleção, estação, sacola.
- **Tipografia:** DM Serif Display nos títulos, serifa de alto contraste em tamanho de capa (até 150px no banner)
  e linha cheia (100%); Archivo no texto, uma grotesca de largura variável, que nos rótulos sai larga
  (`--label-stretch`), em 11px maiúsculos e espaçados. A Italiana, fina e alta, é a dos títulos do Preto.
- **Cores:** preto e branco: `--bg` branco, `--ink` e `--accent` em #111, `--surface` e `--muted` em cinza.
  Até a promoção é preta (`--sale`); só `--save` tem um verde discreto. O aviso e o rodapé são pretos.
- **Formas e ritmo:** canto reto em tudo (`--radius` 0), botão retangular em maiúsculas espaçadas, linhas finas.
  Página de até 1440px, com margem lateral própria (`--side`) e seções altas, de 72 a 144px. A vitrine usa a
  grade editorial, com algumas peças maiores no ritmo da página; o card é mínimo, com a foto inteira em 3:4.
- **Variações:** cabeçalho em linha, empilhado ou mínimo, com as ações em palavras ou ícones; sacola lateral,
  central ou flutuante; rodapé editorial, centralizado ou em colunas; card mínimo, sobre a foto ou de catálogo
  (numerado); galeria ao lado, embaixo ou em grade; filtros num painel, na lateral ou no topo; banner principal
  dividido, inteiro ou em moldura; categorias em índice de nomes grandes, grade ou carrossel; banners lado a
  lado, em mosaico ou escalonados.
- **Presets:** Branco (o padrão), Preto (Italiana em maiúsculas, rótulos extralargos, cabeçalho empilhado e
  transparente, card sobre a foto e grade regular) e Off-white (creme e caramelo, Archivo estreita, negrito e em
  maiúsculas nos títulos, botão arredondado, cantos de 8px, mais ar e card de catálogo).
- **Fotos:** editoriais, em luz natural e lateral: peça no cabide ou no manequim, tecido, costura e couro de
  perto, still life em tons de terra, a cidade como cenário. Corpo só sem rosto identificável; nada de logo.
- **Evite:** cor no Branco (nem na promoção), canto arredondado, selo colorido, sombra, foto de banco de imagem
  com fundo branco chapado nos banners, linguagem de liquidação e grade em que tudo tem o mesmo peso na página
  inicial.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste: o
  `yampi theme push` devolve o link. Olhe em 390, 768 e 1440 px de largura e com os três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
