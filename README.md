# Evaluación de Proyectos · Casos de uso del Módulo 2

> Material educativo para **7mo Informática 2026** · Instituto Leonardo Murialdo
> Prof. Pedaci, Lourdes · Módulo 02: Fases de un Proyecto

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Material Design 3](https://img.shields.io/badge/Material_Design_3-757575?style=flat-square&logo=materialdesign&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=flat-square&logo=googlefonts&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG_2.2-AA-2E7D32?style=flat-square)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-2b5bd7?style=flat-square)

**Sitio publicado:** [lpedaci.github.io/ev_proy-modulo02-casos](https://lpedaci.github.io/ev_proy-modulo02-casos/)

---

## Índice

1. [Qué es](#qué-es)
2. [Los dos casos](#los-dos-casos)
3. [Diseño instruccional](#diseño-instruccional)
4. [Diseño web y UX](#diseño-web-y-ux)
5. [Sistema de diseño](#sistema-de-diseño)
6. [Accesibilidad](#accesibilidad)
7. [Tecnologías](#tecnologías)
8. [Estructura de archivos](#estructura-de-archivos)
9. [Uso local y publicación](#uso-local-y-publicación)
10. [Notas para docentes](#notas-para-docentes)
11. [Créditos](#créditos)

---

## Qué es

Un hub con los **casos de uso del Módulo 2**. Cada caso recorre un proyecto completo, desde la entrevista con un usuario real hasta los requerimientos, los OKRs y los perfiles de usuario.

Antes cada caso vivía en su propio sitio. Ahora los dos comparten un único lugar, el mismo diseño y la misma navegación. Así el estudiante puede pasar de uno a otro y comparar qué cambia cuando un proyecto suma hardware.

La idea central de los dos casos es la misma: **la investigación con el usuario precede a toda decisión técnica**. Ningún requerimiento, stack, sensor ni OKR existe antes de la entrevista.

---

## Los dos casos

| | Caso 01 · Ferretería El Tornillo | Caso 02 · Estudio Contable Gómez |
|---|---|---|
| **Tipo de proyecto** | Software | Hardware + software (IoT) |
| **Usuario real** | Roberto Fernández, dueño de una ferretería en Villa Bosch | Valeria Gómez, socia administradora de un estudio contable en Caseros |
| **Problema** | Pierde ventas por quedarse sin stock y no tiene registro de lo que vende | Ambientes incómodos, factura eléctrica alta y mala calidad de aire |
| **Entrevista** | 28 preguntas en 8 bloques | 29 preguntas en 8 bloques |
| **Requerimientos** | RF, RNF, ISW y Limitaciones | RF, RNF, **RHW**, ISW y Limitaciones |
| **OKRs** | 6 objetivos | 4 objetivos, con métricas del mundo físico |
| **Perfiles** | Dueño y empleado | Administradora, empleados y **técnico instalador** |
| **Ruta** | [`/`](https://lpedaci.github.io/ev_proy-modulo02-casos/) | [`/caso02/`](https://lpedaci.github.io/ev_proy-modulo02-casos/caso02/) |

### Las seis secciones de cada caso

| # | Sección | Qué aprende el estudiante |
|---|---|---|
| 01 | **El usuario real** | Por qué se trabaja con una persona concreta y no con un usuario imaginado |
| 02 | **Las entrevistas** | A aplicar un formulario interactivo de relevamiento con estructuras de pregunta distintas |
| 03 | **Análisis de resultados** | A separar síntomas de causas y a construir una línea de base medible |
| 04 | **Requerimientos** | A escribir requerimientos trazables a una respuesta concreta de la entrevista |
| 05 | **OKRs** | A formular objetivos con Key Results verificables contra la línea de base |
| 06 | **Perfiles de usuario** | A armar fichas con criterios de accesibilidad y a decidir los próximos pasos |

### Qué suma el Caso 02 respecto del Caso 01

| Elemento nuevo | Dónde aparece |
|---|---|
| Arquitectura en capas (nodos, backend, dashboard) con animación del flujo de datos | Sección 01 |
| Bloques de **entorno físico** y **restricciones de instalación** en la entrevista | Sección 02 |
| Mapa de sensores y decisiones de hardware que emergen del análisis | Sección 03 |
| Categoría **RHW** (requerimientos de hardware) | Sección 04 |
| OKRs con métricas físicas (temperatura, CO₂, consumo) | Sección 05 |
| Perfil del **técnico instalador**, exclusivo de proyectos con hardware | Sección 06 |

Todo lo que es hardware usa el mismo color violeta en etiquetas, avisos y tarjetas, para que se identifique de un vistazo.

#### Stack del sistema propuesto en el Caso 02 (SensorOffice)

![ESP32](https://img.shields.io/badge/ESP32-E7352C?style=flat-square&logo=espressif&logoColor=white)
![Arduino](https://img.shields.io/badge/Arduino-00878F?style=flat-square&logo=arduino&logoColor=white)
![C++](https://img.shields.io/badge/C++-00599C?style=flat-square&logo=cplusplus&logoColor=white)
![MQTT](https://img.shields.io/badge/MQTT-660066?style=flat-square&logo=mqtt&logoColor=white)
![Mosquitto](https://img.shields.io/badge/Mosquitto-3C5280?style=flat-square&logo=eclipsemosquitto&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![SmartThings](https://img.shields.io/badge/SmartThings-15BFFF?style=flat-square&logo=smartthings&logoColor=white)

| Capa | Stack |
|---|---|
| Firmware | C++ / Arduino en ESP32, cliente MQTT PubSubClient |
| Sensores | DHT22 (temperatura y humedad), MQ-135 (calidad de aire), BH1750 (luz), PIR (movimiento), SCT-013 (consumo eléctrico) |
| Comunicación | MQTT con broker Mosquitto |
| Backend | Node.js + Express + PostgreSQL |
| Frontend | Dashboard en React + Vite + Recharts |
| Integración | Samsung SmartThings API (enchufes inteligentes para los splits) |

> Este stack es parte del **contenido** del caso: es lo que el equipo de estudiantes propondría construir. El sitio en sí no usa ninguna de estas tecnologías.

---

## Diseño instruccional

![Aprendizaje basado en casos](https://img.shields.io/badge/Aprendizaje-basado_en_casos-6750A4?style=flat-square)
![Diseño centrado en el usuario](https://img.shields.io/badge/Diseño-centrado_en_el_usuario-6750A4?style=flat-square)
![OKR](https://img.shields.io/badge/Metodología-OKR-6750A4?style=flat-square)
![PMBOK](https://img.shields.io/badge/Referencia-PMBOK-6750A4?style=flat-square)

**Enfoque.** Aprendizaje basado en casos: el estudiante no lee una definición de "requerimiento", sino que ve cómo nace uno a partir de lo que dijo una persona. Cada caso funciona como un **ejemplo resuelto** que después se reemplaza por el cliente real de cada equipo.

**Objetivos de aprendizaje visibles.** Cada caso abre con los objetivos ("Al terminar este caso vas a poder…") y cada uno enlaza con la sección donde se trabaja. El estudiante sabe desde el principio qué se espera de él.

**Recorrido guiado.** Las seis secciones siguen el orden real de un proyecto, alineado con las 6 etapas de la asignatura (E01 a E06). El riel "Recorrido del caso" marca qué secciones ya se recorrieron y lo recuerda entre visitas, y el paginador al final de cada sección indica cuál sigue.

**Trazabilidad como hilo conductor.** Cada requerimiento muestra de qué respuesta de la entrevista sale, y cada Key Result se mide contra un dato de la línea de base. El estudiante puede seguir una idea desde la pregunta hasta el OKR.

**Estructuras de entrevista.** El formulario combina distintas técnicas de pregunta, marcadas con etiquetas: **pirámide**, **embudo**, **diamante**, **escala Likert** y **sondeo** (preguntas que se disparan según una respuesta anterior). Una barra de progreso cuenta las preguntas respondidas.

**Notas destacadas.** Las ideas que no se pueden olvidar tienen un diseño propio y un antetítulo que dice qué son: *Idea clave*, *Resumen de la entrevista*, *Decisiones de diseño*, *Alcance* o *Pendiente*. Los datos de la entrevista se presentan agrupados por categoría, no como texto corrido.

**Comparación entre casos.** El Caso 02 repite la estructura del Caso 01 a propósito. Lo que cambia (bloques nuevos, RHW, el técnico instalador) se vuelve visible justamente porque todo lo demás es igual.

**Carga cognitiva.** Un tema por sección, bloques de la entrevista plegables, tabs para las categorías de requerimientos y tablas que en mobile se convierten en tarjetas. El contenido se ve de a partes, sin perder el contexto.

---

## Diseño web y UX

**Layout de plataforma de cursos.** Menú lateral con los casos y recursos, barra superior con miga de pan y cambio de tema, contenido a todo el ancho y un riel derecho plegable con el recorrido del caso.

| Pantalla | Comportamiento |
|---|---|
| Desktop (≥ 1440 px) | Menú lateral fijo, contenido y riel del recorrido (plegable) |
| Laptop (1024 a 1439 px) | Menú lateral fijo; el recorrido pasa a tabs de secciones fijas arriba |
| Tablet (600 a 1023 px) | Menú lateral como panel modal con botón de menú |
| Mobile (< 600 px) | Una columna, tablas como tarjetas, botones a ancho completo |

**Reglas del sistema aplicadas en las páginas:**

- **Orden de botones:** la acción secundaria va a la izquierda y la primaria a la derecha, y el orden en el HTML coincide con el visual.
- **Sin huecos:** el contenido ocupa el ancho de su contenedor. Las tarjetas que comparten fila tienen contenido parecido; el texto largo va en una fila propia.
- **Movimiento con propósito:** la única animación continua es el flujo de datos de la arquitectura del Caso 02, que cuenta cómo viaja una lectura del sensor al dashboard. Se pausa al pasar el puntero y se desactiva con "reducir movimiento".
- **Íconos, no emojis:** todos los símbolos salen de Material Symbols.

---

## Sistema de diseño

![Material Design 3](https://img.shields.io/badge/Material_Design_3-757575?style=flat-square&logo=materialdesign&logoColor=white)
![Modo claro y oscuro](https://img.shields.io/badge/modo-claro_y_oscuro-1d1b20?style=flat-square)

La carpeta [`design-system/`](design-system/) tiene un sistema de diseño reutilizable para la landing y para los próximos casos:

- [`evp-material.css`](design-system/evp-material.css): tokens y componentes.
- [`DESIGN-SYSTEM.md`](design-system/DESIGN-SYSTEM.md): la guía de uso, con ejemplos de HTML y una lista de control.

| Capa | Detalle |
|---|---|
| **Color** | Paleta Material 3 generada con `material-color-utilities` a partir de la semilla `#2b5bd7`, en modo claro y oscuro. Colores extendidos para éxito, advertencia, información y **hardware** (violeta). |
| **Tipografía** | [Figtree](https://fonts.google.com/specimen/Figtree) en títulos, [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) en el texto y Roboto Mono en IDs y datos. |
| **Íconos** | [Material Symbols Rounded](https://fonts.google.com/icons), cargando solo los íconos que usa cada página. |
| **Componentes** | Botones, botones de ícono, cards, notas destacadas, chips, tabs, acordeones, formularios, tablas, callouts, menú lateral, barra superior, grilla que llena el ancho (`.md-fill-grid`). |
| **Movimiento** | Curvas y duraciones de Material 3, siempre condicionadas a `prefers-reduced-motion`. |

> Los componentes están escritos en CSS puro siguiendo las especificaciones de Material 3. No se usa la librería oficial `@material/web`: así el sitio sigue siendo estático, liviano y sin paso de build.

---

## Accesibilidad

![WCAG 2.2 AA](https://img.shields.io/badge/WCAG_2.2-AA-2E7D32?style=flat-square)
![Teclado](https://img.shields.io/badge/navegación-con_teclado-2E7D32?style=flat-square)

- Contraste AA en modo claro y en modo oscuro.
- Enlace para saltar al contenido, foco visible y orden de foco lógico.
- Acordeones, tabs y menú lateral con roles ARIA y manejo completo con teclado (incluye `Esc` para cerrar el menú).
- Los estados (alerta, pendiente, cumplido) usan ícono además de color.
- Áreas táctiles de 40 a 48 px.
- Las tablas en mobile mantienen la etiqueta de cada dato.
- Botones de ícono con `aria-label` y aviso de "se abre en una pestaña nueva" en los enlaces externos.
- Respeta `prefers-reduced-motion` y la preferencia de tema del sistema.

---

## Tecnologías

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python_(servidor_local)-3776AB?style=flat-square&logo=python&logoColor=white)

| Tecnología | Uso |
|---|---|
| **HTML5 semántico** | Estructura de cada caso: landmarks, encabezados jerárquicos, listas de definición para datos |
| **CSS3** | Custom properties (tokens), Grid, Flexbox, container queries, `color-mix()`, `:has()` y animaciones con keyframes |
| **JavaScript (ES6+)** | Tema, menú lateral, riel plegable, recorrido del caso, formulario con progreso, tabs y tablas responsivas |
| **APIs del navegador** | `IntersectionObserver` (sección activa y recorrido) y `localStorage` (tema, riel y secciones recorridas) |
| **Google Fonts** | Figtree, Roboto Flex, Roboto Mono y Material Symbols |
| **GitHub Pages** | Publicación del sitio estático |

> Sin frameworks, sin librerías y sin paso de build: se abre el HTML y funciona.

---

## Estructura de archivos

```
ev_proy-modulo02-casos/
├── index.html                 ← Caso 01: Ferretería El Tornillo (software)
├── caso02/
│   └── index.html             ← Caso 02: Estudio Contable Gómez (hardware + software)
├── design-system/
│   ├── evp-material.css       ← Sistema de diseño Material 3: tokens y componentes
│   └── DESIGN-SYSTEM.md       ← Guía del sistema para la landing y los próximos casos
├── assets/
│   ├── css/
│   │   └── style.css          ← Layout y componentes de las páginas de caso (solo tokens del sistema)
│   ├── js/
│   │   └── script.js          ← Comportamiento compartido por los dos casos
│   └── img/
│       ├── og-caso01.png      ← Tarjeta para redes (1200 × 630) del Caso 01
│       └── og-caso02.png      ← Tarjeta para redes (1200 × 630) del Caso 02
├── favicon.svg / .ico         ← Ícono del sitio (cronograma Gantt con hito, igual que la landing)
├── apple-touch-icon.png       ← Ícono para iOS (180 × 180)
├── icon-192.png, icon-512.png, icon-maskable-512.png
├── site.webmanifest           ← Nombre, colores e íconos para instalar el sitio
├── robots.txt, sitemap.xml    ← Indexación en buscadores
└── README.md
```

Los dos casos comparten `style.css` y `script.js`. Cada página indica qué caso es con `data-case` en el `<body>`, así el recorrido de cada caso se guarda por separado.

### Metadatos para buscadores y redes

Cada página declara URL canónica, autora, Open Graph y Twitter Card con su propia tarjeta e imagen alternativa, y datos estructurados `LearningResource` de schema.org (nivel educativo, temas que enseña y colección a la que pertenece). Al compartir el enlace en WhatsApp, LinkedIn o Classroom se ve la tarjeta del caso correspondiente.

---

## Uso local y publicación

Para verlo en tu computadora, desde la carpeta del proyecto:

```bash
python -m http.server 5517
```

Después abrí `http://localhost:5517/` (Caso 01) o `http://localhost:5517/caso02/` (Caso 02).

Para publicar, cada push a `main` actualiza GitHub Pages.

**Para sumar un caso nuevo:** copiá `caso02/` a `casoNN/`, cambiá `data-case` y el contenido, y seguí la lista de control de [`DESIGN-SYSTEM.md`](design-system/DESIGN-SYSTEM.md).

---

## Notas para docentes

- **Plantilla para el equipo.** Cada caso puede usarse como modelo: el equipo reemplaza al usuario ficticio por su cliente real y recorre las mismas seis secciones.
- **Comparar casos.** Una buena actividad es pedir que identifiquen qué preguntas del Caso 02 no existen en el Caso 01 y por qué (bloques de entorno físico y restricciones de instalación).
- **Limitaciones como contrato.** La categoría de Limitaciones documenta qué no hace el sistema en esta entrega. Es un buen disparador para hablar de alcance y de expectativas del cliente.
- **Perfiles incompletos a propósito.** El perfil de Juan (Caso 01) está pendiente: muestra que no se diseña una interfaz para alguien que todavía no fue entrevistado.
- **Técnico instalador.** En el Caso 02 aparece un usuario interno al equipo, que no existe en proyectos de solo software y que condiciona cómo se configura cada nodo.

---

## Créditos

- **Autoría:** Prof. Pedaci, Lourdes · [LinkedIn](https://www.linkedin.com/in/lourdes-pedaci/)
- **Institución:** Instituto Leonardo Murialdo · 7mo Informática 2026
- **Asignatura:** Evaluación de Proyectos · Módulo 02: Fases de un Proyecto
- **Referencias:** Módulo 01 (El Proyecto y sus generalidades), Módulo 02 (Fases de un Proyecto), Lineamientos y Metodologías de trabajo 2026, PMBOK (fases del proyecto).

> *"Definición incorrecta → solución incorrecta."*
> *"Sensor incorrecto → dato incorrecto → decisión incorrecta."*

---

*Material de uso instruccional. Los casos de uso son ficticios y fueron construidos como ejemplos pedagógicos para modelar la metodología de la asignatura.*
