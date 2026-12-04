<div align="center">

<h1><img src="docs/images/banner.png" alt="BENKYOU 勉強" width="100%"></h1>

**Un diccionari i company d'estudi de japonès per a parlants de català, castellà i anglès.**

[Español](README.es.md) · **Català** · [English](README.md) · [日本語](README.ja.md)

[Prototip en línia](https://benkyou-golden-script.lovable.app) · [Repositori](https://github.com/alanandreu/benkyou-golden-script)

![Estat: prototip](https://img.shields.io/badge/estat-prototip-e0c297?style=flat-square&labelColor=671029) ![React 19](https://img.shields.io/badge/React-19-e0c297?style=flat-square&labelColor=671029&logo=react&logoColor=e0c297) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-e0c297?style=flat-square&labelColor=671029&logo=typescript&logoColor=e0c297) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-e0c297?style=flat-square&labelColor=671029&logo=tailwindcss&logoColor=e0c297) ![Idiomes de la interfície: ES, CA, EN, JA](https://img.shields.io/badge/interf%C3%ADcie-ES_%C2%B7_CA_%C2%B7_EN_%C2%B7_%E6%97%A5%E6%9C%AC%E8%AA%9E-e0c297?style=flat-square&labelColor=671029)

</div>

> [!NOTE]
> **Prototip en fase primerenca.** BENKYOU és en plena exploració i no és un producte acabat. Diverses àrees són demostracions amb molt pocs dades d'exemple, i d'altres són pàgines provisionals. Consulta l'[estat actual](#estat-actual) per saber amb claredat què funciona avui.

## Sobre el projecte

BENKYOU (勉強, *benkyō*: «estudi») vol ser un diccionari de japonès en línia i un espai d'aprenentatge per a parlants de **català** i **castellà**, amb la interfície disponible també en **anglès** i **japonès**.

El diccionari està pensat per funcionar en tots dos sentits (japonès ↔ català / castellà). La identitat visual és deliberadament fina i culta: blanc, beix i gris clar, amb un grana aulic com a color dominant i tocs daurats.

### Origen

Aquest projecte parteix d'un prototip anterior, més embrionari, creat com a **Treball de Final de Grau (TFG)** d'Enginyeria Informàtica, a l'àrea d'**Interacció Persona-Ordinador (HCI)**. Aquest repositori és un nou prototip construït amb [Lovable](https://lovable.dev) sobre aquella idea original. Continua sent exploratori i res del que conté no és definitiu.

## Visió

Cap on va el projecte (no tot existeix encara):

- **Diccionari** amb lectures, traduccions, nivell JLPT, nombre de traços i frases d'exemple.
- **Lliçons** de gramàtica i vocabulari.
- **Sistemes d'escriptura**: hiragana, katakana, kanji i escriptures històriques.
- **Minijocs** per practicar diferents habilitats: lectura i comprensió, escriptura i audició.
- **Immersió** a través de l'entreteniment: lectura, música, cinema, animació, videojocs…
- **Geografia**: un mapa interactiu del Japó per regions i prefectures (*todōfuken*).
- **Eines digitals** d'ajuda a l'aprenentatge.
- **Una botiga.**
- **Una àrea personal** amb historial de cerques, paraules preferides i llistes pròpies.

## Estat actual

✅ Funciona · 🧪 Demostració amb dades d'exemple · 🚧 Pàgina provisional («Pròximament») · 🗺️ Planificat, sense començar

| Àrea | Ruta | Estat | Què hi ha avui |
| --- | --- | :---: | --- |
| Diccionari | `/` | 🧪 | Cerca per kanji, kana, rōmaji, català o castellà. Cada entrada mostra lectura, nivell JLPT, nombre de traços, traduccions, una frase d'exemple i pronunciació en veu (síntesi de veu del navegador). Només unes poques entrades; encara no hi ha cap font lèxica real connectada. |
| Gramàtica | `/gramatica` | 🧪 | Quatre lliçons introductòries sobre les partícules は, が, を i に, amb exemples en català i castellà. |
| Sistemes d'escriptura | `/caracteres` | ✅ | Catàlegs d'hiragana, katakana (incloses formes obsoletes i ampliades), hentaigana, man'yōgana (una selecció documentada) i un conjunt inicial de kanji. Cada escriptura té la seva pròpia URL enllaçable, p. ex. `/caracteres?script=Katakana`. |
| Minijocs | `/juegos` | 🧪 | Memòria (parelles de paraules, filtrable per nivell JLPT N5–N1), ordre de traços de kanji i frases amb buits. Conjunts de demostració petits. |
| Geografia | `/geografia` | ✅ | Mapa polític interactiu del Japó amb vistes separades de regions i prefectures, en japonès, castellà i català. |
| Idiomes de la interfície | n/a | ✅ | Castellà, català, anglès i japonès. L'elecció es recorda al navegador. |
| Àrea personal | `/usuario`, `/acceso` | 🧪 | Disseny d'exemple de cerques recents, preferits, llistes pròpies i paràmetres de perfil. Fa servir dades d'exemple temporals: **encara no hi ha comptes reals**. |
| Entreteniment | `/entretenimiento` | 🚧 | Pàgina provisional. |
| Eines | `/herramientas` | 🚧 | Pàgina provisional. |
| Botiga | `/tienda` | 🚧 | Pàgina provisional. No es pot comprar res. |
| Sobre nosaltres, contacte i pàgines legals | `/sobre-nosotros`, `/contacto`, `/terminos`, `/privacidad`, `/cookies` | 🚧 | Pàgines provisionals. |
| Lliçons de vocabulari | n/a | 🗺️ | Planificat. |
| Jocs d'audició i comprensió lectora | n/a | 🗺️ | Planificat. |
| Dades reals del diccionari i comptes d'usuari | n/a | 🗺️ | Planificat. |

> Els noms de les rutes són en castellà (per exemple `/gramatica` i `/juegos`) perquè el projecte va néixer en aquest idioma.

## Disseny

Aquesta secció documenta les decisions de disseny que es poden veure en el prototip actual.

### Identitat visual

<table>
<tr>
<td width="150"><img src="docs/images/logo-seal.png" alt="Logotip de BENKYOU: segell" width="120"></td>
<td>La marca és un quadrat a manera de segell: camp grana, un fi marc daurat i el caràcter <strong>勉</strong> (<em>benkyō</em>, «estudi») en daurat clar. Apareix a la capçalera, al peu de pàgina i al favicon, al costat del nom BENKYOU en majúscules molt espaiades.</td>
</tr>
</table>

![Paleta de colors de BENKYOU](docs/images/palette.png)

| Color | Hex | Ús | Contrast |
| --- | --- | --- | --- |
| Grana (primari) | `#671029` | Identitat, títols, botons, panell principal | 11,6:1 sobre marfil |
| Daurat | `#B0874D` | Filets, vores, ornaments, numerals | 3,0:1 sobre marfil |
| Tinta daurada | `#715123` | Text petit i etiquetes en daurat | 6,7:1 sobre marfil |
| Daurat clar | `#E0C297` | Accents sobre grana | 7,3:1 sobre grana |
| Marfil (fons) | `#FBF6ED` | Fons de pàgina | n/a |
| Beix (secundari) | `#ECE7DE` | Panells tintats, peu de pàgina | n/a |
| Vora | `#DCD3C8` | Línies fines i separadors | n/a |
| Text | `#352B29` | Text de cos | 12,8:1 sobre marfil |
| Text atenuat | `#736A62` | Text secundari | 4,9:1 sobre marfil |

Els colors estan definits com a tokens de disseny en OKLCH a `src/styles.css`; els valors hexadecimals de dalt són equivalents sRGB arrodonits, i els contrasts (WCAG 2.x) s'han calculat a partir d'ells. El daurat sobre marfil (3,0:1) queda per sota del 4,5:1 exigit per a text petit; per això el daurat es reserva sobretot per a línies i ornaments, i per al text petit es fa servir la *tinta daurada*, més fosca.

| Funció | Tipografia | On |
| --- | --- | --- |
| Display | Cormorant Garamond | Títols de pàgina, titulars, numerals |
| Interfície | Manrope | Text de cos, etiquetes, controls |
| Japonès | Noto Serif JP | Text japonès, amb Noto Serif Hentaigana i una font suplementària de kana com a reserva per a caràcters poc habituals |

Cada títol de pàgina fa parella amb un títol en alfabet llatí i el seu equivalent japonès (per exemple, *Gramática* 文法 a la interfície en castellà).

### Patrons de disseny

1. **Una àrea, una adreça.** Diccionari, gramàtica, sistemes d'escriptura, jocs i geografia tenen cadascun la seva pàgina i comparteixen una mateixa navegació. L'escriptura seleccionada és un paràmetre de l'URL (`/caracteres?script=Katakana`), de manera que qualsevol vista es pot enllaçar.
2. **Una anatomia de pàgina coherent.** Les pàgines d'aprenentatge comparteixen un component de capçalera: una petita etiqueta de secció, un títol amb serif aparellat amb el seu equivalent japonès i una introducció d'una línia.
3. **Un únic control de selecció.** Les pestanyes d'escriptura, els filtres de nivell JLPT, les llistes de lliçons i el selector de mode del mapa fan servir el mateix botó d'«elecció»: amb contorn en repòs i grana ple en seleccionar-lo. L'estat seleccionat depèn d'`aria-pressed` / `aria-selected`, de manera que l'estat visual i el de les tecnologies de suport van sempre a la una.
4. **«Plaques» d'estudi.** El contingut es recolza en plaques tipus targeta amb una fina vora superior daurada i ombres suaus tenyides de grana. El panell principal afegeix una ombra daurada desplaçada i una pila de pàgines inclinades, i les cartes del joc de memòria porten una estrella daurada de quatre puntes.
5. **Provisionalitat sense dissimular.** Tot el que no és real s'etiqueta com a tal: els conjunts de demostració ho indiquen, l'àrea personal es marca com a espai d'exemple i la botiga mai no fa pensar que es pugui comprar.
6. **Multilingüe des del disseny.** La interfície canvia entre castellà, català, anglès i japonès des de la capçalera, i l'elecció es recorda. Les traduccions del diccionari porten etiquetes d'idioma explícites (CA, ES) i les frases d'exemple en japonès es mantenen en japonès com a material d'aprenentatge.
7. **Color de dades pres de la paleta.** Les regions del mapa fan servir una rampa dins de la família grana–daurat en lloc d'una paleta categòrica genèrica. Les vistes de regions i prefectures estan separades perquè la de regions no revel·li els límits de les prefectures, i els territoris administrats per altres països apareixen com a requadres a part amb la seva nota.
8. **Accessibilitat bàsica.** Es respecta la preferència de moviment reduït, els controls tenen estils visibles de focus de teclat, els punts de referència de navegació i els controls estan etiquetats, els dibuixos de l'ordre de traços tenen descripció en text i les paraules japoneses es poden escoltar. En pantalles petites la navegació es plega en un menú de dues columnes.

### Captures

Les captures mostren la interfície en castellà.

<table>
<tr>
<td width="50%"><img src="docs/images/screenshot-home.jpg" alt="Pàgina d'inici amb el cercador del diccionari"><br><sub>Inici i cercador del diccionari</sub></td>
<td width="50%"><img src="docs/images/screenshot-dictionary.jpg" alt="Entrada del diccionari per a 桜"><br><sub>Entrada del diccionari</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-grammar.jpg" alt="Lliçó de gramàtica sobre la partícula は"><br><sub>Lliçons de gramàtica</sub></td>
<td width="50%"><img src="docs/images/screenshot-characters.jpg" alt="Catàleg d'hiragana"><br><sub>Sistemes d'escriptura</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-games.jpg" alt="Joc de memòria"><br><sub>Joc de memòria</sub></td>
<td width="50%"><img src="docs/images/screenshot-geography.jpg" alt="Mapa interactiu del Japó per regions"><br><sub>Mapa interactiu del Japó</sub></td>
</tr>
</table>

## Tecnologies

- [TanStack Start](https://tanstack.com/start) i [TanStack Router](https://tanstack.com/router) (enrutament basat en fitxers, renderitzat al servidor)
- [React 19](https://react.dev) i [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) i [Nitro](https://nitro.build) per al desenvolupament i la compilació
- [Tailwind CSS 4](https://tailwindcss.com) i [shadcn/ui](https://ui.shadcn.com) (basat en [Radix UI](https://www.radix-ui.com)), amb icones de [Lucide](https://lucide.dev)

## Posada en marxa

**Requisits:** Node.js `^20.19` o `>=22.12`, i npm. El repositori inclou també un `bun.lock`, de manera que [Bun](https://bun.sh) també serveix.

```sh
git clone https://github.com/alanandreu/benkyou-golden-script.git
cd benkyou-golden-script
npm install
npm run dev
```

El servidor de desenvolupament s'inicia a <http://localhost:8080>.

| Script | Què fa |
| --- | --- |
| `npm run dev` | Inicia el servidor de desenvolupament. |
| `npm run build` | Genera la compilació de producció. |
| `npm run preview` | Previsualitza la compilació de producció en local. |
| `npm run lint` | Executa ESLint. |
| `npm run format` | Dona format al codi amb Prettier. |

## Estructura del projecte

```text
src/
├── routes/          # Un fitxer per pàgina (enrutament basat en fitxers)
├── components/      # Components compartits (capçalera, mapa, jocs); ui/ conté les peces de shadcn/ui
└── lib/
    ├── dictionary.ts            # Dades de demostració del diccionari i cerca
    ├── kana.ts, hentaigana.ts   # Catàlegs de caràcters
    ├── kanji-strokes.ts         # Dades de traços per al joc d'ordre de traços
    ├── japan-geo.ts             # Geometria del mapa i dades de prefectures
    ├── japan-regions.ts         # Contorns regionals units
    └── i18n.tsx, i18n/ui.ts     # Proveïdor d'idioma i traduccions de la interfície
docs/images/      # Bàner, logotip, paleta i captures utilitzats en aquest README
public/fonts/        # Tipus de lletra suplementari per a kana poc habituals
roadmap.md           # Registre intern de tasques (en castellà)
```

## Traduir la interfície

El text de la interfície s'escriu en castellà al codi i es tradueix mitjançant una taula de consulta:

1. Envolta el text amb la funció `t()`, per exemple `t("Gramática")`.
2. Afegeix una entrada a `src/lib/i18n/ui.ts`, fent servir el text en castellà com a clau, amb les seves traduccions `ca`, `en` i `ja`.

El castellà és l'idioma d'origen, de manera que no necessita entrada. Qualsevol text sense traducció es mostra en castellà.

## Crèdits i fonts de dades

- **Traços dels kanji** adaptats de [KanjiVG](https://kanjivg.tagaini.net/) (Ulrich Apel i col·laboradors), amb llicència [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- **Geometria del mapa** derivada de [dataofjapan/land](https://github.com/dataofjapan/land) (domini públic), simplificada.
- **Inventaris de caràcters i valors fonètics**: [taules d'Unicode](https://www.unicode.org/charts/PDF/U3040.pdf) i la [taula de man'yōgana de SLJ FAQ](https://www.sljfaq.org/afaq/manyougana-table.html).
- **Hentaigana**: [NINJAL — 学術情報交換用変体仮名, llista completa](https://cid.ninjal.ac.jp/kana/list/) (Institut Nacional de Llengua i Lingüística Japoneses). La secció segueix les seves 293 fitxes: hiragana equivalent, kanji d’origen (*jibo*), identificadors, correspondències Unicode/MJ i lectures alternatives. Les 28 fitxes sense codi Unicode utilitzen imatges d’aquesta font. Aquesta llista no és l’inventari complet de hentaigana d’Unicode; cada fitxa enllaça amb la seva entrada original a NINJAL.
- **Tipus de lletra suplementari** per a kana poc habituals, basat en GNU Unifont (vegeu [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt); els tipus de lletra compilats estan sota la SIL Open Font License 1.1).
- **Tipografies** carregades des de Google Fonts: Cormorant Garamond, Manrope, Noto Serif JP i Noto Serif Hentaigana (SIL Open Font License).
- Components d'interfície de [shadcn/ui](https://ui.shadcn.com) i [Radix UI](https://www.radix-ui.com).

## Llicència

Encara no s'ha triat cap llicència per a aquest projecte. Els materials de tercers esmentats més amunt conserven les seves pròpies llicències.

## Creat amb Lovable

Aquest projecte s'ha creat amb [Lovable](https://lovable.dev). Pots continuar desenvolupant-lo a l'[editor de Lovable](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65): els canvis fets allà es consoliden en aquest repositori, i els canvis enviats a `main` se sincronitzen de tornada a Lovable.
