# Little World Cards

Cartões de aprendizagem para imprimir e plastificar, para crianças dos 3 aos 7 anos.
**O português é a língua principal do cartão** (palavra grande, em destaque) e as outras
quatro — inglês, espanhol, francês e alemão — aparecem em segundo plano, como línguas a aprender.

41 cartões: **20 animais**, **10 cores** e **11 números (0 a 10)**.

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
| `cartoes-para-imprimir.pdf` | **Ficheiro principal de impressão.** 16 páginas A4: 6 cartões por página em tamanho real, cada frente seguida do seu verso (mesma quantidade de cartões, espelhado para imprimir frente-e-verso). |
| `out/pdf/how-to-play-5-languages.pdf` | Jogos e instruções de impressão, uma página por língua (português primeiro). |
| `out/folha-animals-A4.png` | Pré-visualização do baralho dos animais numa folha A4 (não usar para imprimir). |
| `out/folha-colors-A4.png` | Baralho das cores numa folha A4. |
| `out/folha-numbers-A4.png` | Baralho dos números numa folha A4. |
| `out/png/<cartão>.png` | Cada cartão isolado, 300 dpi (839 × 839 px). |
| `out/preview-<baralho>.png` | Todos os cartões de um baralho de uma só vez. |
| `out/guia-<língua>.png` | Página "como jogar" por língua. |

## Imprimir e plastificar

1. Imprimir a **100% / tamanho real** — nunca "ajustar à página". O PDF tem 2 colunas × 3 filas porque 3 colunas não caberiam nos 210 mm do A4 em tamanho real.
2. Papel de 200–250 g/m², se a impressora permitir.
3. Para imprimir o verso: ativar **frente e verso** e escolher "virar pela borda longa". Cada página de frente tem logo a seguir a sua página de verso já alinhada.
4. Deixar 2 mm de margem e arredondar os cantos (furador de cantos) **antes** de plastificar.
5. Plastificar a 80–125 mícron. Limpa-se com um pano húmido e dura anos.

## Regerar

Precisa de Node.js 18+.

```bash
npm install
npm run build      # cartões + guias
npm run cards      # só os cartões
npm run guides     # só os guias
```

- Palavras e traduções: `data/content.js`
- Desenhos: `data/illustrations.js` (cada um devolve SVG dentro de uma caixa de 400 × 400)
- Layout, margens e tipografia: `lib/render.js`
- Texto dos jogos: `scripts/generate-guides.js`

## Notas técnicas

- Vector em vez de bitmap: imprime nítido em qualquer tamanho.
- Tipografia: **Inter** (latim), com Noto Sans JP / Devanagari / Arabic já carregados,
  para acrescentar outras escritas basta adicionar as palavras em `data/content.js`.
- As cores têm um padrão tátil diferente em cada cartão, o que ajuda crianças daltónicas
  e dá um segundo critério de identificação.
- Fontes com licença aberta (SIL OFL / Apache 2.0), em `fonts/`.
