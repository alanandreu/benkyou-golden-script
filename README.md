<div align="center">

# BENKYOU 勉強

**A Japanese dictionary and study companion for Catalan, Spanish and English speakers.**

[Español](README.es.md) · [Català](README.ca.md) · **English** · [日本語](README.ja.md)

[Live prototype](https://benkyou-golden-script.lovable.app) · [Repository](https://github.com/alanandreu/benkyou-golden-script)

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
- **Supplementary font** for rare kana, based on GNU Unifont (see [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt); the compiled fonts are under the SIL Open Font License 1.1).
- UI components from [shadcn/ui](https://ui.shadcn.com) and [Radix UI](https://www.radix-ui.com).

## License

A license for this project has not been chosen yet. The third-party materials listed above keep their own licenses.

## Built with Lovable

This project was built with [Lovable](https://lovable.dev). You can keep developing it in the [Lovable editor](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65): changes made there are committed to this repository, and changes pushed to `main` sync back into Lovable.
