<div align="center">

# BENKYOU 勉強

**Un diccionario y compañero de estudio de japonés para hablantes de catalán, castellano e inglés.**

**Español** · [Català](README.ca.md) · [English](README.md) · [日本語](README.ja.md)

[Prototipo en línea](https://benkyou-golden-script.lovable.app) · [Repositorio](https://github.com/alanandreu/benkyou-golden-script)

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
- **Fuente suplementaria** para kana poco comunes, basada en GNU Unifont (véase [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt); las fuentes compiladas están bajo la SIL Open Font License 1.1).
- Componentes de interfaz de [shadcn/ui](https://ui.shadcn.com) y [Radix UI](https://www.radix-ui.com).

## Licencia

Todavía no se ha elegido una licencia para este proyecto. Los materiales de terceros citados arriba conservan sus propias licencias.

## Creado con Lovable

Este proyecto se ha creado con [Lovable](https://lovable.dev). Puedes seguir desarrollándolo en el [editor de Lovable](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65): los cambios hechos allí se confirman en este repositorio, y los cambios enviados a `main` se sincronizan de vuelta en Lovable.
