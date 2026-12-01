# Banners de demonstração

Banners das lojas de demonstração do Atelier, com o texto já na imagem, nas fontes e nas cores dos presets. Ficam
fora de `public/` e não vão no pacote do tema. Os créditos das fotos estão no [CREDITS.md](CREDITS.md).

## Principais

Para o **Banner principal**, com uma versão para o computador (2400×1000) e outra para o celular (1080×1440).

| Banner | Campanha | Estilo |
| --- | --- | --- |
| `principal-1` | Lançamento: "O essencial, sob medida", nova coleção de inverno | Branco |
| `principal-2` | Coleção: "Couro vivo", bolsas de couro | Off-white |
| `principal-3` | Promoção: sale de meia-estação, até 40% off | Preto |
| `principal-4` | Presente: guia de presentes de Natal | Branco |
| `principal-5` | Institucional: "Feito à mão, ponto a ponto", o ateliê | Preto |

No editor, cadastre cada banner com as duas artes. Na seção:

- escolha o layout **Imagem inteira, texto por cima**;
- deixe o **Título** vazio, porque o texto já está na arte;
- ponha **Escurecer a imagem** em 0;
- use a altura **Da imagem**, que mostra a arte inteira.

Em **Tela cheia** ou **Alta**, as laterais são cortadas. O texto fica dentro da área que sobra, mas a foto pode
perder as pontas.

## Secundários

Para as seções do meio da página inicial.

| Banner | Tamanho | Onde usar |
| --- | --- | --- |
| `secundario-1`: alfaiataria, lã fria e tweed | 1200×1500 | Banners promocionais, lado a lado |
| `secundario-2`: sapatos em couro | 1200×1500 | Banners promocionais, lado a lado |
| `secundario-3`: bagagem de mão | 2400×800 e 1080×1350 | Banners promocionais com um banner só, na largura toda; a segunda arte é a do celular |
| `secundario-4`: tricô de lã | 1200×1500 | Banners promocionais, lado a lado |
| `secundario-5`: vale-presente | 1200×1500 | Banners promocionais, lado a lado |

## Refazer

Cada banner é um HTML com o `banner.css` ao lado; as fotos ficam em `fotos/`, que não entra no git.

1. Baixe as fotos pelos links do CREDITS.md e salve cada uma em `fotos/` com o nome que o HTML usa.
2. Abra o HTML no Chrome com a janela no tamanho da arte e salve a captura.
3. Converta para webp com `cwebp -q 82`.

O mesmo HTML dos principais desenha as duas versões: deitado é o do computador e em pé, o do celular.
