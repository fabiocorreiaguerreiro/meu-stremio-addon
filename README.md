# Little World Cards

Printable, laminate-ready learning cards for small children — **animals, colors and numbers**,
each card labelled in the **five main world languages**: English, Português, Español, Français, Deutsch.

41 cards total (20 animals + 10 colors + 11 numbers from 0 to 10), drawn as clean vector art
so everything prints sharp at any size.

## What you get

| File | What it is |
|---|---|
| `out/pdf/little-world-cards-print.pdf` | **Main print file.** A4 pages, 9 cards per page, cut marks, plus the matching card back per deck. |
| `out/pdf/how-to-play-5-languages.pdf` | 5 game ideas and printing/laminating tips, one A4 page per language. |
| `out/folha-animals-A4.png` | Animals deck laid out on one A4 sheet. |
| `out/folha-colors-A4.png` | Colors deck on one A4 sheet. |
| `out/folha-numbers-A4.png` | Numbers deck on one A4 sheet. |
| `out/png/<card>.png` | Every card as a single 300 dpi image (839 × 839 px). |
| `out/preview-animals.png` | All 20 animal cards at a glance. |
| `out/preview-colors.png` | All 10 color cards. |
| `out/preview-numbers.png` | All 11 number cards. |
| `out/guia-<lang>.png` | The "how to play" page per language. |

## Printing and laminating

1. Print **at 100% / "actual size"** — never "fit to page", or the cards shrink.
2. Use 200–250 g/m² card stock if your printer allows it.
3. Cut on the **dashed line** (the artwork already includes a 3 mm bleed, so a slightly wobbly cut is fine).
4. Leave a small white border (2 mm), then round the corners with a corner punch before laminating.
5. Laminate at 80–125 micron. Wipe with a damp cloth — the cards clean up and last for years.

Card size: **65 × 65 mm** finished. Everything important sits at least 5 mm inside the cut line.

## Regenerating

Requires Node.js 18+.

```bash
npm install
npm run build      # cards + guides
npm run cards      # cards only
npm run preview    # quick sample render to /tmp/kilo2/prev
```

- Edit words and translations in `data/content.js`
- Edit drawings in `data/illustrations.js` (each returns SVG inside a 400 × 400 box)
- Layout, print marks and fonts in `lib/render.js`
- Game text in `scripts/generate-guides.js`

## Fonts

The card text uses **Inter** (Latin), **Noto Sans JP** (Japanese, kept for name cards),
**Noto Sans Devanagari** and **Noto Sans Arabic**, so the pipeline already renders the
other major world scripts if you add them to the content file.
Font files live in `fonts/` and are open-licensed (SIL Open Font License / Apache 2.0).
