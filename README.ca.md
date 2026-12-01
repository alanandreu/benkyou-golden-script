<div align="center">

# BENKYOU 勉強

**Un diccionari i company d'estudi de japonès per a parlants de català, castellà i anglès.**

[Español](README.es.md) · **Català** · [English](README.md) · [日本語](README.ja.md)

[Prototip en línia](https://benkyou-golden-script.lovable.app) · [Repositori](https://github.com/alanandreu/benkyou-golden-script)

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
- **Tipus de lletra suplementari** per a kana poc habituals, basat en GNU Unifont (vegeu [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt); els tipus de lletra compilats estan sota la SIL Open Font License 1.1).
- Components d'interfície de [shadcn/ui](https://ui.shadcn.com) i [Radix UI](https://www.radix-ui.com).

## Llicència

Encara no s'ha triat cap llicència per a aquest projecte. Els materials de tercers esmentats més amunt conserven les seves pròpies llicències.

## Creat amb Lovable

Aquest projecte s'ha creat amb [Lovable](https://lovable.dev). Pots continuar desenvolupant-lo a l'[editor de Lovable](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65): els canvis fets allà es consoliden en aquest repositori, i els canvis enviats a `main` se sincronitzen de tornada a Lovable.
