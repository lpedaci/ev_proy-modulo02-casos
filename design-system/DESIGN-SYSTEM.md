# EVP Material · Sistema de diseño

Sistema de diseño de **Evaluación de Proyectos** (7mo Informática, Instituto Leonardo Murialdo), basado en **Material Design 3**. Sirve para los casos de uso, la landing y cualquier material nuevo del curso.

| | |
|---|---|
| Versión | 1.2.0 |
| Base | [Material Design 3](https://m3.material.io/) |
| Archivo de estilos | `design-system/evp-material.css` |
| Referencia de uso | `index.html` del Caso 01 |
| Modos | Claro y oscuro (sigue al sistema, con selector manual) |

> **Qué es y qué no es.** Es una implementación en CSS puro de los tokens y componentes de Material 3, pensada para sitios estáticos de GitHub Pages sin paso de build. No usa el paquete `@material/web`. Los nombres de tokens (`--md-sys-*`) son los oficiales, así que se pueden reemplazar por un tema exportado del [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/) sin tocar los componentes.

---

## 1. Cómo usarlo en una página nueva

Copiá la carpeta `design-system/` al repositorio y pegá esto en el `<head>`, en este orden:

```html
<meta name="color-scheme" content="light dark">
<script>
  /* Aplica el tema antes del primer pintado (evita el destello) */
  (function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Roboto+Flex:opsz,wght@8..144,400;8..144,500;8..144,600;8..144,700&family=Roboto+Mono:wght@500;700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0..1,0&icon_names=arrow_forward,close,menu&display=block">
<link rel="stylesheet" href="design-system/evp-material.css">
<link rel="stylesheet" href="assets/css/style.css"> <!-- estilos propios de la página -->
```

**Reglas para el CSS propio de cada página**

1. Solo usa tokens del sistema (`var(--md-sys-…)`, `var(--md-ext-…)`, `var(--md-space-…)`). Nada de colores en hexadecimal, tamaños de fuente sueltos ni radios inventados.
2. Nada de estilos inline en el HTML (`style="…"`). Si algo necesita un estilo, lleva una clase.
3. Si un patrón se repite en dos páginas, se mueve a `evp-material.css` y se documenta acá.

---

## 2. Principios

1. **Primero se lee.** Es material de estudio: el texto largo usa `--evp-typescale-reading` (17px, interlineado 28px) y ocupa el ancho del contenedor.
2. **El sitio aplica lo que enseña.** Los casos piden accesibilidad, modo oscuro y estados que no dependen solo del color. El sitio cumple lo mismo.
3. **Una acción principal por grupo.** Cada grupo de botones tiene como máximo un botón *filled*.
4. **Orientación constante.** El alumno siempre ve dónde está (miga de pan, tabs o riel), cuánto recorrió y cuál es el paso siguiente.
5. **Sin huecos.** El contenido usa todo el ancho del contenedor donde está. Un grupo de tarjetas nunca deja espacios vacíos al costado ni debajo de una columna (ver 6.11).

---

## 3. Color

La paleta se generó con la librería oficial [`@material/material-color-utilities`](https://github.com/material-foundation/material-color-utilities) usando **SchemeFidelity** y la semilla **`#2b5bd7`**. Para regenerarla con otra semilla, ver la sección 11.

### 3.1 Roles principales

| Rol | Claro | Oscuro | Uso |
|---|---|---|---|
| `primary` | `#0041ba` | `#b5c4ff` | Botón filled, links, acentos, indicador de tab |
| `on-primary` | `#ffffff` | `#00297b` | Texto sobre `primary` |
| `primary-container` | `#2b5bd7` | `#2b5bd7` | Encabezados de fichas, avatar |
| `on-primary-container` | `#ffffff` | `#ffffff` | Texto sobre `primary-container` |
| `secondary-container` | `#dce1ff` | `#364574` | Ítem activo del drawer, selección, botón tonal |
| `on-secondary-container` | `#1f2e5c` | `#dce1ff` | Texto sobre `secondary-container` |
| `tertiary-container` | `#ffdbcc` | `#7a3000` | Tarjetas de "principio clave" |
| `error` / `error-container` | `#ba1a1a` / `#ffdad6` | `#ffb4ab` / `#93000a` | Prioridad alta, valores críticos |
| `surface` | `#faf8ff` | `#11131a` | Fondo de la página |
| `surface-container-low` | `#f3f3fd` | `#191b23` | Drawer, tarjetas de datos |
| `surface-container` | `#ededf8` | `#1e1f27` | Encabezados de tabla y formulario |
| `surface-container-highest` | `#e2e1ec` | `#33343d` | Card filled |
| `on-surface` | `#191b23` | `#e2e1ec` | Texto principal |
| `on-surface-variant` | `#434654` | `#c3c5d6` | Texto secundario, íconos |
| `outline` / `outline-variant` | `#747685` / `#c3c5d6` | `#8d90a0` / `#434654` | Bordes de botones y divisores |

**Ajustes de contraste sobre el esquema generado** (para cumplir WCAG AA):

- `on-primary-container` pasa a `#ffffff` en ambos modos (el generado daba 4.7:1 en claro).
- `secondary-container` en claro pasa a `#dce1ff` y su texto a `#1f2e5c` (el par generado no llegaba a 4.5:1).
- `tertiary-container` usa tonos de la paleta terciaria (90/20 en claro, 30/90 en oscuro) en lugar del contenedor "fiel" a la semilla, que era demasiado saturado para fondos de lectura.

Todos los pares texto/fondo del sistema dan **4.5:1 o más** en ambos modos. `outline` (4.27:1) se usa solo para bordes e íconos no textuales, donde el mínimo es 3:1.

### 3.2 Colores extendidos (semánticos del curso)

Material 3 permite "custom colors" armonizados con la semilla. Se usan para categorías del contenido. Cada uno tiene cuatro tokens: `--md-ext-{nombre}`, `--md-ext-on-{nombre}`, `--md-ext-{nombre}-container`, `--md-ext-on-{nombre}-container`.

| Nombre | Significado en el curso |
|---|---|
| `success` | RF, preguntas abiertas, embudo, aprendizajes "nuevo", prioridad baja, valores objetivo |
| `warning` | Limitaciones, Likert, prioridad media, restricciones |
| `info` | RNF, preguntas cerradas, pirámide, avisos informativos |
| `cyan` | Interfaces de software (ISW) |
| `pink` | Accesibilidad (HCI), sondeo |
| `violet` | Diamante |

**El color nunca va solo.** Toda etiqueta de color lleva texto, y los estados (alerta, correcto, pendiente, prioridad) llevan además un ícono.

---

## 4. Tipografía

- **Figtree** para títulos (`display`, `headline` y `title-large`, vía `--md-ref-typeface-brand`): letras más abiertas y menos altas que Roboto Flex en tamaños grandes.
- **Roboto Flex** para el resto del texto (`--md-ref-typeface-plain`).
- **Roboto Mono** solo para identificadores: `RF01`, `KR 1`, `E03`, letras de bloque.

| Token | Tamaño / interlineado | Uso |
|---|---|---|
| `display-small` | 36 / 44 | Título del caso (pantallas anchas) |
| `headline-large` | 32 / 40 | Título del caso (compacto), título de sección (ancho) |
| `headline-medium` | 28 / 36 | Título de sección (compacto) |
| `headline-small` | 24 / 32 | Valores destacados (línea de base) |
| `title-large` | 22 / 28 | Títulos de card, nombre en fichas |
| `title-medium` | 16 / 24 · 500 | Preguntas del formulario, títulos de bloque |
| `title-small` | 14 / 20 · 500 | Encabezados de tabla, tabs, encabezados del drawer |
| `body-large` | 16 / 24 | Texto general |
| `body-medium` | 14 / 20 | Texto secundario, tablas |
| `body-small` | 12 / 16 | Notas al pie de un dato |
| `label-large` | 14 / 20 · 500 | Botones, chips |
| `label-medium` | 12 / 16 · 500 | Etiquetas |
| `evp-typescale-reading` | 17 / 28 | Extensión: párrafos de lectura larga |

Mínimo absoluto: **12px**. Material usa 11px en `label-small`; acá se sube a 12px.

Se aplican con el atajo `font: var(--md-sys-typescale-title-large);` o con las clases `.md-typescale-*`.

---

## 5. Forma, elevación, espacio y movimiento

**Forma** (`--md-sys-shape-corner-*`)

| Token | Radio | Uso |
|---|---|---|
| `extra-small` | 4px | Campos de texto y selects |
| `small` | 8px | Chips, etiquetas, letra de bloque |
| `medium` | 12px | Cards, tablas, callouts, ítems del riel |
| `large` | 16px | Borde derecho del drawer modal |
| `full` | pill | Botones, tabs de navegación, ítems del drawer, avatares |

**Elevación:** `--md-sys-elevation-0` a `-5`. Se usa poco: botones filled y tonal al hacer hover (nivel 1), drawer modal (nivel 1). Las cards se separan por color de superficie, no por sombra.

**Espacio:** grilla de 4px. `--md-space-1` (4) · `-2` (8) · `-3` (12) · `-4` (16) · `-5` (20) · `-6` (24) · `-8` (32) · `-10` (40) · `-12` (48) · `-16` (64).

**Movimiento:** `--md-sys-motion-easing-standard`, `-emphasized-decelerate` (entradas) y `-emphasized-accelerate` (salidas). Duraciones: `short4` (200ms) en estados, `medium2` (300ms) en indicadores, `medium4` (400ms) en el drawer. Con `prefers-reduced-motion` todo pasa a instantáneo.

**Capas de estado:** hover 8%, foco 10%, presionado 10%, sobre el color del contenido (`::before` con `currentColor`). El foco con teclado se marca además con un anillo de 3px en `secondary`.

---

## 6. Componentes

### 6.1 Botones

| Clase | Énfasis | Cuándo |
|---|---|---|
| `.md-button--filled` | Alto | La acción principal. **Una por grupo.** |
| `.md-button--tonal` | Medio | Acción importante pero no principal |
| `.md-button--outlined` | Medio-bajo | Acción secundaria al lado de una filled |
| `.md-button--text` | Bajo | Acciones terciarias, enlaces dentro de tarjetas |
| `.md-button--elevated` | Medio | Solo sobre fondos con imagen o color |

Alto visible de 40px con **área táctil de 48px** (pseudo-elemento). El texto entra en una línea y tiene 3 palabras o menos.

### 6.2 Orden de botones (regla del sistema)

> **La acción secundaria va a la izquierda y la primaria a la derecha.**

```html
<div class="md-button-group">
  <a class="md-button md-button--outlined" href="#entrevista">
    <span class="md-icon" aria-hidden="true">assignment</span><span>Ver el formulario</span>
  </a>
  <a class="md-button md-button--filled" href="#caso">
    <span>Empezar el caso</span><span class="md-icon" aria-hidden="true">arrow_forward</span>
  </a>
</div>
```

- En el HTML se escriben **en el mismo orden** (secundaria primero). Así el orden de tabulación coincide con el visual. No usar `flex-direction: row-reverse` ni `order`.
- Ícono de flecha hacia adelante a la **derecha** del texto; ícono de volver a la **izquierda**.
- Variantes del grupo:
  - `.md-button-group`: alineado a la izquierda (encabezados, contenido).
  - `.md-button-group--end`: alineado a la derecha (diálogos, pie de formularios).
  - `.md-button-group--spread`: secundaria en el borde izquierdo y primaria en el derecho (paginador entre secciones).
  - `.md-button-group--fill`: en pantallas de menos de 600px los botones se reparten el ancho y conservan el orden izquierda/derecha.

**Paginador de sección** (al final de cada sección):

```html
<nav class="md-button-group md-button-group--spread md-button-group--fill" aria-label="Navegación entre secciones">
  <a class="md-button md-button--outlined" href="#caso"><span class="md-icon" aria-hidden="true">arrow_back</span><span>Anterior</span></a>
  <a class="md-button md-button--filled" href="#analisis"><span>Siguiente<span class="pager-target">: Análisis</span></span><span class="md-icon" aria-hidden="true">arrow_forward</span></a>
</nav>
```

### 6.3 Botón de ícono

`.md-icon-button` (estándar), `--filled`, `--tonal`, `--outlined`. **Siempre con `aria-label`.** Para conmutadores (por ejemplo el modo oscuro) el `aria-label` describe la acción que va a ocurrir ("Activar modo oscuro").

### 6.4 Cards

`.md-card` + `--elevated` | `--filled` | `--outlined`. Contenido dentro de `.md-card__content` (16px de relleno en compacto, 24px en el resto). En el curso:

- **Outlined:** tarjetas de concepto y fichas.
- **Filled:** objetivos de aprendizaje.
- **Tertiary container:** principio clave ("Definición incorrecta, solución incorrecta").
- **Warning container:** alcance y limitaciones.

### 6.5 Chips y etiquetas

- `.md-chip`: metadatos del caso (módulo, tipo de proyecto, cantidad de secciones). Interactivo solo si es `<a>` o `<button>`.
- `.md-tag` + `--success | --warning | --info | --cyan | --pink | --violet | --error | --primary | --secondary`: rótulo no interactivo (RF, RNF, tipo de pregunta, prioridad). Es una extensión del sistema; Material no tiene un componente equivalente.

Prioridades con ícono además de color: alta `keyboard_double_arrow_up`, media `drag_handle`, baja `keyboard_double_arrow_down`.

### 6.6 Tabs

`.md-tabs` + `.md-tab` (primary tabs). Dos usos:

- **Pestañas de contenido** (`role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`; se cambian con las flechas del teclado, Inicio y Fin).
- **Navegación de secciones** (enlaces con `aria-current="location"`), fija bajo la barra superior cuando no hay riel.

### 6.7 Botones segmentados

`.md-segmented-button` con `.md-segmented-button__segment` que envuelve un `<input type="radio">`. Se usa para escalas Likert. Mínimo 48px de alto.

### 6.8 Navegación

- **Navigation drawer** (`.md-navigation-drawer`, `.md-nav-headline`, `.md-nav-item`): navegación del curso. El ítem actual lleva `aria-current="page"`. Fijo en ventanas de 1024px o más; **modal** por debajo (con scrim, `Esc` para cerrar, foco en el drawer y resto de la página `inert`).
- **Top app bar** (`.md-top-app-bar`): miga de pan + acciones. Al desplazarse cambia a `surface-container` (`.md-top-app-bar--scrolled`).
- **Lista** (`.md-list`, `.md-list-item`): recorrido del caso en el riel derecho.
- **Riel plegable**: el botón `#outline-toggle` (`right_panel_close` / `right_panel_open`) pliega el riel a 64px y deja solo los íconos, como un navigation rail. El estado se guarda en `localStorage` (`evp-rail`) y se aplica antes del primer pintado con `data-rail="collapsed"` en `<html>`. Plegado, cada ícono muestra el nombre de la sección al pasar el puntero y conserva su nombre accesible.

### 6.9 Formularios

- Etiqueta **arriba** del campo (`.md-field__label`), texto de ayuda debajo de la etiqueta (`.md-field__supporting`). Nunca el placeholder como etiqueta.
- `.md-select`, `.md-textarea`, `.md-text-input`: campos outlined de 56px.
- `.md-radio-list`: opciones de 48px de alto; la elegida se marca con `secondary-container`.
- Cada control se vincula a su pregunta con `aria-labelledby` y a la ayuda con `aria-describedby`; los grupos de radio llevan `role="radiogroup"`.

### 6.10 Progreso, callouts, tablas

- `.md-linear-progress` + `.md-linear-progress__bar`, con `role="progressbar"` y `aria-valuenow` / `aria-valuetext`.
- `.md-callout` + `--info | --success | --warning | --error | --neutral`: aviso con ícono a la izquierda (`info`, `lightbulb`, `warning`) y el texto en `.md-callout__body`. Extensión del sistema.
- `.md-table` dentro de `.md-table-wrap`. Con `.md-table--stack-compact`, en menos de 600px cada fila se muestra como tarjeta; el JS copia el encabezado de cada columna en `data-label`.

### 6.11 Grilla que llena el ancho (`.md-fill-grid`)

> **Regla del sistema: un grupo de tarjetas nunca deja huecos.**

Toda colección de tarjetas, tiles o fichas (conceptos, línea de base, sensores, perfiles) va dentro de `.md-fill-grid`:

- Cada fila ocupa todo el ancho del contenedor. Las tarjetas de una fila toman la misma altura.
- Si en la última fila queda una sola tarjeta (o menos que en las anteriores), se estiran hasta completar el ancho.
- El ancho mínimo de cada elemento antes de bajar a otra fila se define con `--md-fill-min` (por defecto 280px) y el espacio entre elementos con `--md-fill-gap`.
- Para que un elemento ocupe siempre la fila entera: `flex-basis: 100%`.
- **Solo comparten fila elementos de contenido parecido** (tiles de datos, sensores). Las tarjetas de texto largo van una por fila (`--md-fill-min: 100%`): si dos tarjetas con distinta cantidad de texto comparten fila, la más corta queda con espacio vacío adentro.
- Los avisos (`.md-callout`) dentro de una `.md-fill-grid` siempre ocupan su propia fila y nunca se estiran al alto de otra tarjeta.
- Si una tarjeta queda más alta que su contenido porque comparte fila con otra (por ejemplo, las etapas al lado de los objetivos), su lista interna se reparte en el alto disponible.

```html
<div class="theory md-fill-grid">  <!-- .theory { --md-fill-min: 340px; } -->
  <div class="md-card md-card--outlined">…</div>
  <div class="md-card md-card--outlined">…</div>
  <div class="md-note md-note--key">…</div>
</div>
```

**No usar** `columns` de CSS (deja huecos debajo de la columna más corta) ni `grid` con `auto-fill` para colecciones de tarjetas (deja celdas vacías al final de la fila).

Valores usados en los casos: conceptos y perfiles 100% (una por fila), datos dentro de una ficha 320px, línea de base 180px, sensores 150px.

### 6.12 Botón con logo de marca

Para enlaces a redes (LinkedIn) se usa la versión mínima: un botón de ícono estándar (`.md-icon-button`) con solo el logo oficial en SVG (`.md-brand-icon`, tomado de [Simple Icons](https://simpleicons.org/)), sin texto visible. El nombre accesible va en `aria-label` ("LinkedIn de … (se abre en una pestaña nueva)") y `title` muestra "LinkedIn" al pasar el puntero. Material Symbols no incluye logos de marcas.

---

### 6.13 Nota destacada (`.md-note`)

Las notas importantes tienen un diseño propio, distinto de las cards comunes: ícono en una insignia, antetítulo en mayúsculas del color del tipo, borde del mismo color y un degradé suave en la esquina.

| Tipo | Clase | Ícono | Antetítulo | Uso |
|---|---|---|---|---|
| Idea clave | `.md-note--key` | `key`, `flag` | Idea clave / Para la defensa | El concepto que no se puede olvidar |
| Datos | `.md-note--data` | `forum` | Resumen de la entrevista | Respuestas del usuario, agrupadas |
| Hardware | `.md-note--hw` | `memory` | Decisiones de diseño | Decisiones sobre componentes físicos |
| Alcance | `.md-note--scope` | `block` | Alcance | Limitaciones y lo que el sistema no hace |
| Pendiente | `.md-note--pending` | `person_search` | Pendiente | Algo que falta relevar antes de diseñar |

```html
<div class="md-note md-note--key">
  <span class="md-note__icon" aria-hidden="true"><span class="md-icon">key</span></span>
  <div class="md-note__head"><p class="md-note__kicker">Idea clave</p><h3 class="md-note__title">…</h3></div>
  <div class="md-note__body">…</div>
</div>
```

- **Datos: nunca como texto corrido separado por puntos.** Usá `.answer-rows`: cada fila es una categoría con ícono (`dt`) y sus valores como `.answer-chips` (o texto, si cada valor es una oración).
- Una cadena de consecuencias (A, luego B, luego C) va como `.md-note__chain`: chips unidos por flechas.
- Una sugerencia práctica dentro de la nota va en `.md-note__tip`.
- Dentro de una `.md-fill-grid`, la nota siempre ocupa su propia fila.

## 7. Íconos

**Material Symbols Rounded**, peso 400, relleno 0 (relleno 1 para el estado activo). Se cargan **solo los íconos usados** con el parámetro `icon_names` de Google Fonts, que tiene que ir **en orden alfabético**:

```
…&icon_names=analytics,apartment,arrow_back,arrow_forward,…&display=block
```

```html
<span class="md-icon" aria-hidden="true">arrow_forward</span>
```

- Decorativo: siempre `aria-hidden="true"`.
- Si el ícono es lo único que hay en un botón, el nombre accesible va en el `aria-label` del botón.
- Para agregar un ícono, sumalo a `icon_names` respetando el orden alfabético. Si falta, se ve el nombre en texto.

Íconos del Caso 01: `analytics apartment arrow_back arrow_forward arrow_upward assignment change_history check_circle checklist chevron_right close code dark_mode description diamond drag_handle expand_more filter_alt flag group home info keyboard_double_arrow_down keyboard_double_arrow_up light_mode lightbulb menu menu_book new_releases open_in_new pending person_search radio_button_unchecked school search slideshow storefront task_alt timeline warning`.

---

## 8. Layout de las páginas de caso

Estructura (inspirada en plataformas de cursos):

```
┌──────────────┬───────────────────────────────────────────┬──────────────┐
│ Drawer       │ Barra superior: miga de pan · tema · acc. │              │
│ (curso)      ├───────────────────────────────────────────┤ Riel:        │
│ · Casos      │ Encabezado del caso + objetivos + etapas  │ recorrido    │
│ · Recursos   │ Sección 01 … 06 (teoría → práctica →      │ del caso y   │
│              │ paginador)                                │ progreso     │
│              │ Footer                                    │              │
└──────────────┴───────────────────────────────────────────┴──────────────┘
```

Clases de tamaño de ventana de Material 3:

| Ancho | Clase M3 | Comportamiento |
|---|---|---|
| ≥ 1440px | Large / extra-large | Drawer fijo + contenido (todo el ancho disponible) + riel derecho plegable |
| 1024 a 1439px | Large | Drawer fijo + contenido. El riel pasa a tabs de secciones bajo la barra |
| 600 a 1023px | Medium / expanded | Drawer modal (botón de menú) + tabs de secciones |
| < 600px | Compact | Igual que medium, márgenes de 16px, miga de pan corta, botones a todo el ancho, tablas como tarjetas |

Dentro del contenido se usan *container queries*: desde 720px de ancho de contenido, las tarjetas de concepto se acomodan en dos columnas.

---

## 9. Modo claro y oscuro

- El tema se guarda en `data-theme` en `<html>`: `light` o `dark`.
- Por defecto sigue a `prefers-color-scheme`. Si la persona elige con el botón, se guarda en `localStorage` (`theme`) y tiene prioridad.
- El script del `<head>` (sección 1) evita el destello al cargar.
- `meta[name="theme-color"]` se actualiza con el color de `surface` del tema activo.
- **Toda página nueva se revisa en los dos modos** antes de publicarla.

---

## 10. Accesibilidad (lista de control)

- [ ] Contraste de texto ≥ 4.5:1 en claro y en oscuro (≥ 3:1 en bordes e íconos no textuales).
- [ ] Área táctil ≥ 48px (botones, tabs, opciones, ítems de navegación).
- [ ] Foco visible con teclado en todos los elementos interactivos.
- [ ] Enlace "Saltar al contenido" (`.md-skip-link`) como primer elemento.
- [ ] Miga de pan, drawer y tabs de secciones dentro de `<nav>` con `aria-label` propio.
- [ ] Botones de ícono con `aria-label`; íconos decorativos con `aria-hidden="true"`.
- [ ] Enlaces que abren otra pestaña avisan "(se abre en una pestaña nueva)".
- [ ] El color nunca es el único indicador (texto o ícono acompañan).
- [ ] Secundaria a la izquierda, primaria a la derecha, en el mismo orden en el HTML.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Sin raya (—) en los textos de interfaz: usar dos puntos, coma o guion.
- [ ] Ninguna colección de tarjetas deja huecos (`.md-fill-grid`).

---

## 11. Regenerar la paleta con otra semilla

```bash
npm i @material/material-color-utilities
```

```js
import { argbFromHex, hexFromArgb, Hct, SchemeFidelity, MaterialDynamicColors as M } from '@material/material-color-utilities';
const seed = '#2b5bd7';
for (const dark of [false, true]) {
  const s = new SchemeFidelity(Hct.fromInt(argbFromHex(seed)), dark, 0);
  for (const role of ['primary', 'onPrimary', 'primaryContainer', 'onPrimaryContainer', 'surface', 'onSurface' /* … */]) {
    console.log(`--md-sys-color-${role.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${hexFromArgb(M[role].getArgb(s))};`);
  }
}
```

Después de regenerar, volvé a comprobar los contrastes (sección 3.1) y aplicá los mismos ajustes si hace falta.

---

## 12. Registro de cambios

- **1.2.0** · Componente `.md-note` (notas destacadas) y `.answer-rows` para datos de entrevistas. Sin footer en las páginas de caso.
- **1.1.0** · Regla "sin huecos" y componente `.md-fill-grid`. Botón con logo de marca. Títulos en Figtree. Contenido a todo el ancho (sin límite de caracteres por línea). Riel del recorrido plegable. Violeta extendido para todo lo que es hardware (Caso 02): etiquetas RHW, avisos `md-callout--hw`, tarjetas `concept-card--hw`, arquitectura en capas y sensores.
- **1.0.0** · Primera versión. Tokens M3, colores extendidos del curso, 15 componentes, layout de caso con drawer, barra superior y riel de recorrido.
