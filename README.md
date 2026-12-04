<div align="center">

<h1><img src="docs/images/banner.png" alt="BENKYOU 勉強" width="100%"></h1>

**A Japanese dictionary and study companion for Catalan, Spanish and English speakers.**

[Español](README.es.md) · [Català](README.ca.md) · **English** · [日本語](README.ja.md)

[Live prototype](https://benkyou-golden-script.lovable.app) · [Repository](https://github.com/alanandreu/benkyou-golden-script)

![Status: prototype](https://img.shields.io/badge/status-prototype-e0c297?style=flat-square&labelColor=671029) ![React 19](https://img.shields.io/badge/React-19-e0c297?style=flat-square&labelColor=671029&logo=react&logoColor=e0c297) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-e0c297?style=flat-square&labelColor=671029&logo=typescript&logoColor=e0c297) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-e0c297?style=flat-square&labelColor=671029&logo=tailwindcss&logoColor=e0c297) ![Interface languages: ES, CA, EN, JA](https://img.shields.io/badge/interface-ES_%C2%B7_CA_%C2%B7_EN_%C2%B7_%E6%97%A5%E6%9C%AC%E8%AA%9E-e0c297?style=flat-square&labelColor=671029)

</div>

> [!NOTE]
> **Early prototype.** BENKYOU is under active exploration and is not a finished product. Several areas are demos with a very small amount of sample data, and others are placeholder pages. See [Current status](#current-status) for an honest overview of what works today.

## About

BENKYOU (勉強, *benkyō*: "study") aims to be an online Japanese dictionary and learning space for speakers of **Catalan** and **Spanish**, with the interface also available in **English** and **Japanese**.

The dictionary is designed to work in both directions (Japanese ↔ Catalan / Spanish). The visual identity is deliberately refined and scholarly: white, beige and soft grey, a deep burgundy as the dominant colour, and gold accents.

### Origin

This project grew out of an earlier, more embryonic prototype created as a **final degree project (TFG)** in Computer Engineering, in the area of **Human-Computer Interaction (HCI)**. This repository is a new prototype built with [Lovable](https://lovable.dev) on top of that original idea. It is still exploratory and nothing here is final.

## Vision

Where the project is heading (not all of it exists yet):

- **Dictionary** with readings, translations, JLPT level, stroke counts and example sentences.
- **Lessons** in grammar and vocabulary.
- **Writing systems**: hiragana, katakana, kanji and historical scripts.
- **Mini-games** to practise different skills: reading and comprehension, writing and listening.
- **Immersion** through entertainment: reading, music, film, animation, video games…
- **Geography**: an interactive map of Japan by region and prefecture (*todōfuken*).
- **Digital tools** to support learning.
- **A shop.**
- **A personal area** with search history, favourite words and custom word lists.

## Current status

✅ Working · 🧪 Demo with sample data · 🚧 Placeholder page ("Coming soon") · 🗺️ Planned, not started

| Area | Route | Status | What is there today |
| --- | --- | :---: | --- |
| Dictionary | `/` | 🧪 | Search by kanji, kana, romaji, Catalan or Spanish. Entries show reading, JLPT level, stroke count, translations, an example sentence and spoken pronunciation (browser speech synthesis). Only a handful of entries; no real lexical source is connected yet. |
| Grammar | `/gramatica` | 🧪 | Four introductory lessons on the particles は, が, を and に, with examples in Catalan and Spanish. |
| Writing systems | `/caracteres` | ✅ | Catalogues of hiragana, katakana (including obsolete and extended forms), hentaigana, man'yōgana (a documented selection) and a starter set of kanji. Each script has its own linkable URL, e.g. `/caracteres?script=Katakana`. |
| Mini-games | `/juegos` | 🧪 | Memory (word pairs, filterable by JLPT level N5–N1), kanji stroke order and fill-in-the-blank sentences. Small demo sets. |
| Geography | `/geografia` | ✅ | Interactive political map of Japan with separate region and prefecture views, in Japanese, Spanish and Catalan. |
| Interface languages | n/a | ✅ | Spanish, Catalan, English and Japanese. The choice is remembered in the browser. |
| Personal area | `/usuario`, `/acceso` | 🧪 | Design preview of recent searches, favourites, custom lists and profile settings. It uses temporary example data: **there are no real accounts yet**. |
| Entertainment | `/entretenimiento` | 🚧 | Placeholder page. |
| Tools | `/herramientas` | 🚧 | Placeholder page. |
| Shop | `/tienda` | 🚧 | Placeholder page. Nothing can be purchased. |
| About, contact and legal pages | `/sobre-nosotros`, `/contacto`, `/terminos`, `/privacidad`, `/cookies` | 🚧 | Placeholder pages. |
| Vocabulary lessons | n/a | 🗺️ | Planned. |
| Listening and reading-comprehension games | n/a | 🗺️ | Planned. |
| Real dictionary data and user accounts | n/a | 🗺️ | Planned. |

> Route names are in Spanish (for example `/gramatica` and `/juegos`) because the project started in Spanish.

## Design

This section documents the design decisions that are visible in the current prototype.

### Visual identity

<table>
<tr>
<td width="150"><img src="docs/images/logo-seal.png" alt="BENKYOU seal logo" width="120"></td>
<td>The brand mark is a seal-like square: a burgundy field, a thin gold frame and the character <strong>勉</strong> (<em>benkyō</em>, "study") in light gold. It appears in the header, the footer and the favicon, next to the wordmark BENKYOU set in widely spaced capitals.</td>
</tr>
</table>

![BENKYOU colour palette](docs/images/palette.png)

| Colour | Hex | Used for | Contrast |
| --- | --- | --- | --- |
| Burgundy (primary) | `#671029` | Identity, headings, buttons, hero panel | 11.6:1 on ivory |
| Gold | `#B0874D` | Rules, borders, ornaments, numerals | 3.0:1 on ivory |
| Gold ink | `#715123` | Small gold text and labels | 6.7:1 on ivory |
| Gold light | `#E0C297` | Accents on burgundy | 7.3:1 on burgundy |
| Ivory (background) | `#FBF6ED` | Page background | n/a |
| Beige (secondary) | `#ECE7DE` | Tinted panels, footer | n/a |
| Border | `#DCD3C8` | Hairlines and dividers | n/a |
| Text | `#352B29` | Body text | 12.8:1 on ivory |
| Muted text | `#736A62` | Secondary text | 4.9:1 on ivory |

The colours are defined as OKLCH design tokens in `src/styles.css`; the hex values above are rounded sRGB equivalents, and the contrast ratios (WCAG 2.x) were calculated from them. Gold on ivory (3.0:1) is below the 4.5:1 level required for small text, so gold is used mostly for lines and ornaments, and the darker *gold ink* for small text.

| Role | Typeface | Where |
| --- | --- | --- |
| Display | Cormorant Garamond | Page titles, headlines, numerals |
| Interface | Manrope | Body text, labels, controls |
| Japanese | Noto Serif JP | Japanese text, with Noto Serif Hentaigana and a supplementary kana font as fallbacks for rare characters |

Each page title pairs a Latin title with its Japanese counterpart (for example *Gramática* 文法 in the Spanish interface).

### Design patterns

1. **One area, one address.** Dictionary, grammar, writing systems, games and geography each have their own page and share one navigation. The selected script is a URL parameter (`/caracteres?script=Katakana`), so any view can be linked.
2. **A consistent page anatomy.** Learning pages share one heading component: a small section label, a serif title paired with its Japanese counterpart, and a one-line introduction.
3. **One selection control.** Script tabs, JLPT level filters, lesson lists and the map mode switch use the same "choice" button: outlined when idle, filled burgundy when selected. The selected state is driven by `aria-pressed` / `aria-selected`, so the visual state and the assistive-technology state stay in sync.
4. **Study "plates".** Content sits on card-like plates with a thin gold top border and soft burgundy-tinted shadows. The hero panel adds an offset gold shadow and a stack of tilted pages, and the memory cards carry a four-point gold star.
5. **Honest placeholders.** Anything that is not real is labelled as such: demo datasets say so, the personal area is marked as an example space, and the shop never implies that purchases are possible.
6. **Multilingual by design.** The interface switches between Spanish, Catalan, English and Japanese from the header, and the choice is remembered. Dictionary translations carry explicit language tags (CA, ES), and Japanese example sentences stay in Japanese as learning content.
7. **Data colour taken from the palette.** Map regions use a ramp inside the burgundy–gold family rather than a generic categorical palette. Region and prefecture views are separate so that the region view does not reveal prefecture boundaries, and territories administered by other countries appear as separate, annotated insets.
8. **Accessibility basics.** Reduced-motion preferences are respected, controls have visible keyboard focus styles, navigation landmarks and controls are labelled, the stroke-order drawings have a text description, and Japanese words can be read aloud. On small screens the navigation collapses into a two-column menu.

### Screenshots

Screenshots show the interface in Spanish.

<table>
<tr>
<td width="50%"><img src="docs/images/screenshot-home.jpg" alt="Home page with dictionary search"><br><sub>Home and dictionary search</sub></td>
<td width="50%"><img src="docs/images/screenshot-dictionary.jpg" alt="Dictionary entry for 桜"><br><sub>Dictionary entry</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-grammar.jpg" alt="Grammar lesson on the particle は"><br><sub>Grammar lessons</sub></td>
<td width="50%"><img src="docs/images/screenshot-characters.jpg" alt="Hiragana catalogue"><br><sub>Writing systems</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-games.jpg" alt="Memory game"><br><sub>Memory game</sub></td>
<td width="50%"><img src="docs/images/screenshot-geography.jpg" alt="Interactive map of Japan by region"><br><sub>Interactive map of Japan</sub></td>
</tr>
</table>

## Tech stack

- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router) (file-based routing, server-side rendering)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) and [Nitro](https://nitro.build) for development and builds
- [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) (built on [Radix UI](https://www.radix-ui.com)), with [Lucide](https://lucide.dev) icons

## Getting started

**Requirements:** Node.js `^20.19` or `>=22.12`, and npm. The repository also includes a `bun.lock`, so [Bun](https://bun.sh) works too.

```sh
git clone https://github.com/alanandreu/benkyou-golden-script.git
cd benkyou-golden-script
npm install
npm run dev
```

The development server starts at <http://localhost:8080>.

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates a production build. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint. |
| `npm run format` | Formats the code with Prettier. |

## Project structure

```text
src/
├── routes/          # One file per page (file-based routing)
├── components/      # Shared components (header, map, games); ui/ holds shadcn/ui primitives
└── lib/
    ├── dictionary.ts            # Demo dictionary dataset and search
    ├── kana.ts, hentaigana.ts   # Character catalogues
    ├── kanji-strokes.ts         # Stroke data for the stroke-order game
    ├── japan-geo.ts             # Map geometry and prefecture data
    ├── japan-regions.ts         # Merged regional outlines
    └── i18n.tsx, i18n/ui.ts     # Language provider and interface translations
docs/images/      # Banner, logo, palette and screenshots used in this README
public/fonts/        # Supplementary font for rare kana
roadmap.md           # Internal task log (in Spanish)
```

## Translating the interface

Interface text is written in Spanish in the code and translated through a lookup table:

1. Wrap the text with the `t()` helper, for example `t("Gramática")`.
2. Add an entry to `src/lib/i18n/ui.ts`, using the Spanish text as the key, with its `ca`, `en` and `ja` translations.

Spanish is the source language, so it needs no entry. Any text without a translation falls back to Spanish.

## Credits and data sources

- **Kanji stroke paths** adapted from [KanjiVG](https://kanjivg.tagaini.net/) (Ulrich Apel et al.), licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- **Map geometry** derived from [dataofjapan/land](https://github.com/dataofjapan/land) (public domain), simplified.
- **Character inventories and phonetic values**: [Unicode charts](https://www.unicode.org/charts/PDF/U3040.pdf) and the [SLJ FAQ man'yōgana table](https://www.sljfaq.org/afaq/manyougana-table.html).
- **Hentaigana**: [NINJAL — 学術情報交換用変体仮名, complete list](https://cid.ninjal.ac.jp/kana/list/) (National Institute for Japanese Language and Linguistics). The section follows its 293 records: equivalent hiragana, source kanji (*jibo*), record IDs, Unicode/MJ mappings and alternate readings. The 28 records without a Unicode code point use images from this source. This list is not the complete Unicode hentaigana inventory; each study record links to its original NINJAL entry.
- **Supplementary font** for rare kana, based on GNU Unifont (see [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt); the compiled fonts are under the SIL Open Font License 1.1).
- **Typefaces** loaded from Google Fonts: Cormorant Garamond, Manrope, Noto Serif JP and Noto Serif Hentaigana (SIL Open Font License).
- UI components from [shadcn/ui](https://ui.shadcn.com) and [Radix UI](https://www.radix-ui.com).

## License

A license for this project has not been chosen yet. The third-party materials listed above keep their own licenses.

## Built with Lovable

This project was built with [Lovable](https://lovable.dev). You can keep developing it in the [Lovable editor](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65): changes made there are committed to this repository, and changes pushed to `main` sync back into Lovable.
