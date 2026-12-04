<div align="center">

<h1><img src="docs/images/banner.png" alt="BENKYOU 勉強" width="100%"></h1>

**Un diccionario y compañero de estudio de japonés para hablantes de catalán, castellano e inglés.**

**Español** · [Català](README.ca.md) · [English](README.md) · [日本語](README.ja.md)

[Prototipo en línea](https://benkyou-golden-script.lovable.app) · [Repositorio](https://github.com/alanandreu/benkyou-golden-script)

![Estado: prototipo](https://img.shields.io/badge/estado-prototipo-e0c297?style=flat-square&labelColor=671029) ![React 19](https://img.shields.io/badge/React-19-e0c297?style=flat-square&labelColor=671029&logo=react&logoColor=e0c297) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-e0c297?style=flat-square&labelColor=671029&logo=typescript&logoColor=e0c297) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-e0c297?style=flat-square&labelColor=671029&logo=tailwindcss&logoColor=e0c297) ![Idiomas de la interfaz: ES, CA, EN, JA](https://img.shields.io/badge/interfaz-ES_%C2%B7_CA_%C2%B7_EN_%C2%B7_%E6%97%A5%E6%9C%AC%E8%AA%9E-e0c297?style=flat-square&labelColor=671029)

</div>

> [!NOTE]
> **Prototipo en fase temprana.** BENKYOU está en plena exploración y no es un producto terminado. Varias áreas son demostraciones con muy pocos datos de ejemplo, y otras son páginas provisionales. Consulta el [estado actual](#estado-actual) para saber con claridad qué funciona hoy.

## Acerca del proyecto

BENKYOU (勉強, *benkyō*: «estudio») pretende ser un diccionario de japonés en línea y un espacio de aprendizaje para hablantes de **catalán** y **castellano**, con la interfaz disponible también en **inglés** y **japonés**.

El diccionario está pensado para funcionar en ambos sentidos (japonés ↔ catalán / castellano). La identidad visual es deliberadamente fina y culta: blanco, beige y gris claro, con un granate aúlico como color dominante y toques dorados.

### Origen

Este proyecto parte de un prototipo anterior, más embrionario, creado como **Trabajo de Fin de Grado (TFG)** de Ingeniería Informática, en el área de **Interacción Persona-Ordenador (HCI)**. Este repositorio es un nuevo prototipo construido con [Lovable](https://lovable.dev) sobre aquella idea original. Sigue siendo exploratorio y nada de lo que contiene es definitivo.

## Visión

Hacia dónde se dirige el proyecto (no todo existe todavía):

- **Diccionario** con lecturas, traducciones, nivel JLPT, número de trazos y frases de ejemplo.
- **Lecciones** de gramática y vocabulario.
- **Sistemas de escritura**: hiragana, katakana, kanji y escrituras históricas.
- **Minijuegos** para practicar distintas habilidades: lectura y comprensión, escritura y audición.
- **Inmersión** a través del entretenimiento: lectura, música, cine, animación, videojuegos…
- **Geografía**: un mapa interactivo de Japón por regiones y prefecturas (*todōfuken*).
- **Herramientas digitales** de ayuda al aprendizaje.
- **Una tienda.**
- **Un área personal** con historial de búsquedas, palabras favoritas y listas propias.

## Estado actual

✅ Funciona · 🧪 Demostración con datos de ejemplo · 🚧 Página provisional («Próximamente») · 🗺️ Planificado, sin empezar

| Área | Ruta | Estado | Qué hay hoy |
| --- | --- | :---: | --- |
| Diccionario | `/` | 🧪 | Búsqueda por kanji, kana, rōmaji, catalán o castellano. Cada entrada muestra lectura, nivel JLPT, número de trazos, traducciones, una frase de ejemplo y pronunciación en voz (síntesis de voz del navegador). Solo unas pocas entradas; todavía no hay una fuente léxica real conectada. |
| Gramática | `/gramatica` | 🧪 | Cuatro lecciones introductorias sobre las partículas は, が, を y に, con ejemplos en catalán y castellano. |
| Sistemas de escritura | `/caracteres` | ✅ | Catálogos de hiragana, katakana (incluidas formas obsoletas y ampliadas), hentaigana, man'yōgana (una selección documentada) y un conjunto inicial de kanji. Cada escritura tiene su propia URL enlazable, p. ej. `/caracteres?script=Katakana`. |
| Minijuegos | `/juegos` | 🧪 | Memoria (parejas de palabras, filtrable por nivel JLPT N5–N1), orden de trazos de kanji y frases con huecos. Conjuntos de demostración pequeños. |
| Geografía | `/geografia` | ✅ | Mapa político interactivo de Japón con vistas separadas de regiones y prefecturas, en japonés, castellano y catalán. |
| Idiomas de la interfaz | n/a | ✅ | Castellano, catalán, inglés y japonés. La elección se recuerda en el navegador. |
| Área personal | `/usuario`, `/acceso` | 🧪 | Diseño de ejemplo de búsquedas recientes, favoritos, listas propias y ajustes de perfil. Usa datos de ejemplo temporales: **todavía no hay cuentas reales**. |
| Entretenimiento | `/entretenimiento` | 🚧 | Página provisional. |
| Herramientas | `/herramientas` | 🚧 | Página provisional. |
| Tienda | `/tienda` | 🚧 | Página provisional. No se puede comprar nada. |
| Sobre nosotros, contacto y páginas legales | `/sobre-nosotros`, `/contacto`, `/terminos`, `/privacidad`, `/cookies` | 🚧 | Páginas provisionales. |
| Lecciones de vocabulario | n/a | 🗺️ | Planificado. |
| Juegos de audición y comprensión lectora | n/a | 🗺️ | Planificado. |
| Datos reales del diccionario y cuentas de usuario | n/a | 🗺️ | Planificado. |

> Los nombres de las rutas están en castellano (por ejemplo `/gramatica` y `/juegos`) porque el proyecto nació en este idioma.

## Diseño

Esta sección documenta las decisiones de diseño que se aprecian en el prototipo actual.

### Identidad visual

<table>
<tr>
<td width="150"><img src="docs/images/logo-seal.png" alt="Logotipo de BENKYOU: sello" width="120"></td>
<td>La marca es un cuadrado a modo de sello: campo granate, un fino marco dorado y el carácter <strong>勉</strong> (<em>benkyō</em>, «estudio») en dorado claro. Aparece en la cabecera, el pie de página y el favicon, junto al nombre BENKYOU en mayúsculas muy espaciadas.</td>
</tr>
</table>

![Paleta de colores de BENKYOU](docs/images/palette.png)

| Color | Hex | Uso | Contraste |
| --- | --- | --- | --- |
| Granate (primario) | `#671029` | Identidad, títulos, botones, panel principal | 11,6:1 sobre marfil |
| Dorado | `#B0874D` | Filetes, bordes, ornamentos, numerales | 3,0:1 sobre marfil |
| Tinta dorada | `#715123` | Texto pequeño y etiquetas en dorado | 6,7:1 sobre marfil |
| Dorado claro | `#E0C297` | Acentos sobre granate | 7,3:1 sobre granate |
| Marfil (fondo) | `#FBF6ED` | Fondo de página | n/a |
| Beige (secundario) | `#ECE7DE` | Paneles tintados, pie de página | n/a |
| Borde | `#DCD3C8` | Líneas finas y separadores | n/a |
| Texto | `#352B29` | Texto de cuerpo | 12,8:1 sobre marfil |
| Texto atenuado | `#736A62` | Texto secundario | 4,9:1 sobre marfil |

Los colores están definidos como tokens de diseño en OKLCH en `src/styles.css`; los valores hexadecimales de arriba son equivalentes sRGB redondeados, y los contrastes (WCAG 2.x) se han calculado a partir de ellos. El dorado sobre marfil (3,0:1) queda por debajo del 4,5:1 exigido para texto pequeño, por eso el dorado se reserva sobre todo para líneas y ornamentos, y para el texto pequeño se usa la *tinta dorada*, más oscura.

| Función | Tipografía | Dónde |
| --- | --- | --- |
| Display | Cormorant Garamond | Títulos de página, titulares, numerales |
| Interfaz | Manrope | Texto de cuerpo, etiquetas, controles |
| Japonés | Noto Serif JP | Texto japonés, con Noto Serif Hentaigana y una fuente suplementaria de kana como respaldo para caracteres poco comunes |

Cada título de página empareja un título en alfabeto latino con su equivalente japonés (por ejemplo, *Gramática* 文法 en la interfaz en castellano).

### Patrones de diseño

1. **Un área, una dirección.** Diccionario, gramática, sistemas de escritura, juegos y geografía tienen cada uno su propia página y comparten una misma navegación. La escritura seleccionada es un parámetro de la URL (`/caracteres?script=Katakana`), de modo que cualquier vista se puede enlazar.
2. **Una anatomía de página coherente.** Las páginas de aprendizaje comparten un componente de encabezado: una pequeña etiqueta de sección, un título con serifa emparejado con su equivalente japonés y una introducción de una línea.
3. **Un único control de selección.** Las pestañas de escritura, los filtros de nivel JLPT, las listas de lecciones y el selector de modo del mapa usan el mismo botón de «elección»: con contorno en reposo y granate relleno al seleccionarlo. El estado seleccionado depende de `aria-pressed` / `aria-selected`, así que el estado visual y el de las tecnologías de apoyo van siempre a la par.
4. **«Placas» de estudio.** El contenido se apoya en placas tipo tarjeta con un fino borde superior dorado y sombras suaves teñidas de granate. El panel principal añade una sombra dorada desplazada y una pila de páginas inclinadas, y las cartas del juego de memoria llevan una estrella dorada de cuatro puntas.
5. **Provisionalidad sin disimulo.** Todo lo que no es real se etiqueta como tal: los conjuntos de demostración lo indican, el área personal se marca como espacio de ejemplo y la tienda nunca da a entender que se pueda comprar.
6. **Multilingüe desde el diseño.** La interfaz cambia entre castellano, catalán, inglés y japonés desde la cabecera, y la elección se recuerda. Las traducciones del diccionario llevan etiquetas de idioma explícitas (CA, ES) y las frases de ejemplo en japonés se mantienen en japonés como material de aprendizaje.
7. **Color de datos tomado de la paleta.** Las regiones del mapa usan una rampa dentro de la familia granate–dorado en lugar de una paleta categórica genérica. Las vistas de regiones y prefecturas están separadas para que la de regiones no revele los límites de las prefecturas, y los territorios administrados por otros países aparecen como recuadros aparte con su nota.
8. **Accesibilidad básica.** Se respeta la preferencia de movimiento reducido, los controles tienen estilos visibles de foco de teclado, los puntos de referencia de navegación y los controles están etiquetados, los dibujos del orden de trazos tienen descripción en texto y las palabras japonesas se pueden escuchar. En pantallas pequeñas la navegación se pliega en un menú de dos columnas.

### Capturas

Las capturas muestran la interfaz en castellano.

<table>
<tr>
<td width="50%"><img src="docs/images/screenshot-home.jpg" alt="Página de inicio con el buscador del diccionario"><br><sub>Inicio y buscador del diccionario</sub></td>
<td width="50%"><img src="docs/images/screenshot-dictionary.jpg" alt="Entrada del diccionario para 桜"><br><sub>Entrada del diccionario</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-grammar.jpg" alt="Lección de gramática sobre la partícula は"><br><sub>Lecciones de gramática</sub></td>
<td width="50%"><img src="docs/images/screenshot-characters.jpg" alt="Catálogo de hiragana"><br><sub>Sistemas de escritura</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-games.jpg" alt="Juego de memoria"><br><sub>Juego de memoria</sub></td>
<td width="50%"><img src="docs/images/screenshot-geography.jpg" alt="Mapa interactivo de Japón por regiones"><br><sub>Mapa interactivo de Japón</sub></td>
</tr>
</table>

## Tecnologías

- [TanStack Start](https://tanstack.com/start) y [TanStack Router](https://tanstack.com/router) (enrutado basado en archivos, renderizado en servidor)
- [React 19](https://react.dev) y [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) y [Nitro](https://nitro.build) para desarrollo y compilación
- [Tailwind CSS 4](https://tailwindcss.com) y [shadcn/ui](https://ui.shadcn.com) (basado en [Radix UI](https://www.radix-ui.com)), con iconos de [Lucide](https://lucide.dev)

## Puesta en marcha

**Requisitos:** Node.js `^20.19` o `>=22.12`, y npm. El repositorio incluye también un `bun.lock`, así que [Bun](https://bun.sh) también sirve.

```sh
git clone https://github.com/alanandreu/benkyou-golden-script.git
cd benkyou-golden-script
npm install
npm run dev
```

El servidor de desarrollo se inicia en <http://localhost:8080>.

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la compilación de producción. |
| `npm run preview` | Previsualiza la compilación de producción en local. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run format` | Da formato al código con Prettier. |

## Estructura del proyecto

```text
src/
├── routes/          # Un archivo por página (enrutado basado en archivos)
├── components/      # Componentes compartidos (cabecera, mapa, juegos); ui/ contiene las piezas de shadcn/ui
└── lib/
    ├── dictionary.ts            # Datos de demostración del diccionario y búsqueda
    ├── kana.ts, hentaigana.ts   # Catálogos de caracteres
    ├── kanji-strokes.ts         # Datos de trazos para el juego de orden de trazos
    ├── japan-geo.ts             # Geometría del mapa y datos de prefecturas
    ├── japan-regions.ts         # Contornos regionales unidos
    └── i18n.tsx, i18n/ui.ts     # Proveedor de idioma y traducciones de la interfaz
docs/images/      # Banner, logotipo, paleta y capturas usados en este README
public/fonts/        # Fuente suplementaria para kana poco comunes
roadmap.md           # Registro interno de tareas (en castellano)
```

## Traducir la interfaz

El texto de la interfaz se escribe en castellano en el código y se traduce mediante una tabla de consulta:

1. Envuelve el texto con la función `t()`, por ejemplo `t("Gramática")`.
2. Añade una entrada en `src/lib/i18n/ui.ts`, usando el texto en castellano como clave, con sus traducciones `ca`, `en` y `ja`.

El castellano es el idioma de origen, así que no necesita entrada. Cualquier texto sin traducción se muestra en castellano.

## Créditos y fuentes de datos

- **Trazos de los kanji** adaptados de [KanjiVG](https://kanjivg.tagaini.net/) (Ulrich Apel y colaboradores), con licencia [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- **Geometría del mapa** derivada de [dataofjapan/land](https://github.com/dataofjapan/land) (dominio público), simplificada.
- **Inventarios de caracteres y valores fonéticos**: [tablas de Unicode](https://www.unicode.org/charts/PDF/U3040.pdf) y la [tabla de man'yōgana de SLJ FAQ](https://www.sljfaq.org/afaq/manyougana-table.html).
- **Hentaigana**: [NINJAL — 学術情報交換用変体仮名, lista completa](https://cid.ninjal.ac.jp/kana/list/) (Instituto Nacional de Lengua y Lingüística Japonesas). La sección sigue sus 293 fichas: hiragana equivalente, kanji de origen (*jibo*), identificadores, correspondencias Unicode/MJ y lecturas alternativas. Las 28 fichas sin código Unicode utilizan imágenes de esta fuente. Esta lista no es el inventario completo de hentaigana de Unicode; cada ficha enlaza con su entrada original en NINJAL.
- **Fuente suplementaria** para kana poco comunes, basada en GNU Unifont (véase [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt); las fuentes compiladas están bajo la SIL Open Font License 1.1).
- **Tipografías** cargadas desde Google Fonts: Cormorant Garamond, Manrope, Noto Serif JP y Noto Serif Hentaigana (SIL Open Font License).
- Componentes de interfaz de [shadcn/ui](https://ui.shadcn.com) y [Radix UI](https://www.radix-ui.com).

## Licencia

Todavía no se ha elegido una licencia para este proyecto. Los materiales de terceros citados arriba conservan sus propias licencias.

## Creado con Lovable

Este proyecto se ha creado con [Lovable](https://lovable.dev). Puedes seguir desarrollándolo en el [editor de Lovable](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65): los cambios hechos allí se confirman en este repositorio, y los cambios enviados a `main` se sincronizan de vuelta en Lovable.
