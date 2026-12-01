# Cartões para aprender

Cartões para imprimir e plastificar, para crianças dos 3 aos 7 anos.
**O português é a língua principal do cartão** (palavra grande, em destaque) e as outras
quatro — inglês, espanhol, francês e alemão — aparecem em segundo plano, como línguas a aprender.

## Baralhos

| Baralho | Cartões |
|---|---|
| Animais | 20 |
| Cores | 10 |
| Números | 11 (0 a 10) |
| Formas | 10 |
| Frutas | 10 |
| Veículos | 10 |
| Roupas | 10 |
| Comida | 10 |
| Animais do mar | 10 |

**Total: 101 cartões.**

## Como está organizado cada cartão

```
        ANIMAIS                  ← nome do baralho, em português
   ┌─────────────────┐
   │   ilustração    │
   └─────────────────┘
        PORTUGUÊS
          Cão                    ← palavra principal
      EN Dog    ES Perro
      FR Chien  DE Hund          ← as quatro línguas a aprender
```

Tamanho final: **65 × 65 mm**, com 3 mm de sangria. Todo o conteúdo fica a 5 mm
da linha de corte, por isso um corte ligeiramente torto não estraga o cartão.

## Ficheiros

| Ficheiro | O que é |
|---|---|
| `cartoes-para-imprimir.pdf` | **Ficheiro principal de impressão.** 40 páginas A4 em tamanho real: cada página de frente é seguida da sua página de verso, com o mesmo número de cartões. |
| `como-jogar-5-linguas.pdf` | Jogos e instruções de impressão, uma página por língua (português primeiro). |
| `out/folha-<baralho>-A4.png` | Pré-visualização de cada baralho numa folha A4 (não usar para imprimir). |
| `out/preview-<baralho>.png` | Todos os cartões de um baralho de uma só vez. |
| `out/png/<cartão>.png` | Cada cartão isolado, 300 dpi (839 × 839 px). |
| `out/guia-<língua>.png` | Página "como jogar" por língua. |

## Imprimir e plastificar

1. Imprimir a **100% / tamanho real** — nunca "ajustar à página".
2. Para o verso: ativar **frente e verso** e escolher "virar pela borda longa".
   Cada frente tem logo a seguir a sua página de verso, já alinhada.
3. Papel de 200–250 g/m², se a impressora permitir.
4. Cortar na **linha tracejada**, deixar 2 mm de margem e arredondar os cantos
   **antes** de plastificar.
5. Plastificar a 80–125 mícron.

## Acrescentar um baralho novo

O sistema é todo baseado em dados: não é preciso mexer no layout.

1. Em `data/decks.js`, acrescentar os itens (com `pt`, `en`, `es`, `fr`, `de`) e uma
   entrada no array `DECKS`, escolhendo uma `palette`, um `kind` e um `back`.
2. Em `data/illustrations-extra.js`, escrever uma função de desenho por item
   (SVG dentro de uma caixa de 400 × 400).
3. Registar o grupo em `data/illustrations.js`.
4. `npm run build`.

Tudo o resto — cartões, versos, folhas A4, pré-visualizações e o PDF de impressão —
é gerado automaticamente.

```bash
npm install
npm run build      # cartões + guias
npm run cards      # só os cartões
npm run guides     # só os guias
```

## Notas técnicas

- Vector em vez de bitmap: imprime nítido em qualquer tamanho.
- Tipografia: **Inter** (latim), com Noto Sans JP / Devanagari / Arabic já carregados.
- As cores têm um padrão tátil diferente em cada cartão, o que ajuda crianças daltónicas
  e dá um segundo critério de identificação.
- A cor da cara dos desenhos (formas) é escolhida pela luminância do preenchimento,
  por isso qualquer cor nova mantém o contraste.
- Fontes com licença aberta (SIL OFL / Apache 2.0), em `fonts/`.
