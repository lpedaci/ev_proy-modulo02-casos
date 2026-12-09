# Evaluación de Proyectos — Caso de Uso: Ferretería El Tornillo

> Material educativo para **7mo Informática 2026** — Instituto Leonardo Murialdo  
> Prof. Pedaci, Lourdes · Módulo 2 — Fases de un proyecto

---

## Descripción

Sitio web educativo de una sola página (SPA estática) que recorre de forma completa el proceso de relevamiento y análisis de un proyecto de software real: desde la entrevista inicial con el cliente hasta la definición de requerimientos y OKRs medibles.

El caso de uso está basado en **Roberto Fernández**, dueño de la Ferretería El Tornillo (Villa Bosch, Tres de Febrero), y sirve como referencia concreta para que los alumnos aprendan a:

- Diseñar y aplicar una entrevista estructurada de relevamiento
- Distinguir síntomas de causas reales en el diagnóstico de un problema
- Construir la línea de base del proyecto con datos medibles
- Definir Requerimientos Funcionales (RF) y No Funcionales (RNF) trazables
- Formular OKRs con Key Results verificables
- Armar perfiles de usuario completos con criterios de accesibilidad

El objetivo pedagógico central es demostrar que **la investigación con el usuario precede y determina las decisiones tecnológicas**: ningún requerimiento, stack ni OKR existe antes de la entrevista.

### Secciones del caso

| # | Sección | Contenido |
|---|---------|-----------|
| 01 | **El usuario real** | Perfil del cliente, por qué se elige un usuario concreto |
| 02 | **Formulario de entrevista** | 28 preguntas estructuradas en 8 bloques metodológicos (Pirámide, Embudo, Likert, Diamante, Sondeo) |
| 03 | **Análisis de resultados** | Síntomas → causas → soluciones técnicas. Línea de base medible |
| 04 | **Requerimientos** | RF, RNF, ISW y Limitaciones trazados a respuestas concretas de la entrevista |
| 05 | **OKRs** | 6 objetivos con Key Results cuantificables derivados de la línea de base |
| 06 | **Perfiles de usuario** | Fichas de Roberto (dueño) y Juan (empleado); implicancias para el diseño en Figma |

---

## Estructura de archivos

```
caso-roberto/
├── index.html              ← Caso 01: Ferretería El Tornillo (software)
├── caso02/
│   └── index.html          ← Caso 02: Estudio Contable Gómez (hardware + software)
├── README.md               ← Este archivo
├── design-system/
│   ├── evp-material.css    ← Sistema de diseño (Material 3): tokens y componentes reutilizables
│   └── DESIGN-SYSTEM.md    ← Documentación del sistema para usar en otros casos y en la landing
└── assets/
    ├── css/
    │   └── style.css       ← Layout y componentes de las páginas de caso (solo usa tokens del sistema)
    └── js/
        └── script.js       ← Tema, drawer, recorrido del caso, riel plegable, formulario, tabs y tablas
```

---

## Tecnologías usadas

| Tecnología | Uso |
|------------|-----|
| **HTML5 semántico** | Estructura del documento |
| **CSS3 con custom properties** | Sistema de diseño basado en variables, layout con Grid y Flexbox |
| **JavaScript vanilla (ES6+)** | Interactividad sin dependencias externas |
| **Material Design 3** ([design-system/DESIGN-SYSTEM.md](design-system/DESIGN-SYSTEM.md)) | Sistema de diseño: tokens de color generados con material-color-utilities, componentes en CSS puro |
| [**Roboto Flex**](https://fonts.google.com/specimen/Roboto+Flex) · **Roboto Mono** · **Material Symbols Rounded** | Tipografía e íconos de Material |
| **Intersection Observer API** | Navegación activa y TOC dinámico |

> No se usa ningún framework ni librería externa. El proyecto es 100% estático y no requiere build step.

---

## Funcionalidades interactivas

- **Formulario de entrevista**: 28 preguntas agrupadas en 8 bloques colapsables con barra de progreso en tiempo real
- **Tabs de requerimientos**: Alternancia entre RF, RNF, ISW y Limitaciones sin recarga
- **Navegación activa**: El link del nav y la píldora del TOC se resaltan según la sección visible
- **Modo claro / oscuro**: respeta la preferencia del sistema y recuerda la elección del usuario
- **Layout tipo plataforma de cursos**: drawer del curso, barra superior con miga de pan y riel con el recorrido del caso (en tablet y mobile, tabs de secciones fijas)
- **Recorrido del caso**: marca las secciones recorridas y lo recuerda entre visitas
- **Paginador por sección**: acción secundaria a la izquierda (Anterior) y primaria a la derecha (Siguiente)
- **Objetivos de aprendizaje** enlazados a cada sección desde el inicio
- **Tablas responsivas**: en mobile se convierten en tarjetas con etiquetas
- **Accesibilidad**: skip link, foco visible, acordeones y tabs con ARIA y teclado, contraste WCAG AA en ambos modos, estados que no dependen solo del color, `prefers-reduced-motion`

---

## Notas orientativas didácticas

- Cada requerimiento incluye su **trazabilidad** hacia una respuesta concreta de la entrevista.
- Los elementos marcados con `nuevo` señalan aprendizajes que emergen de los bloques B, C y F de la entrevista (tecnología, usuarios del sistema y accesibilidad).
- El caso puede usarse como plantilla para que los alumnos reemplacen el usuario ficticio por su propio cliente real.

---

## Créditos

- **Autor**: Prof. Pedaci, Lourdes — [LinkedIn](https://www.linkedin.com/in/lourdes-pedaci/)
- **Institución**: Instituto Leonardo Murialdo · 7mo Informática 2026
- **Módulo**: 02 — Fases de un Proyecto

---

> _"Definición incorrecta → solución incorrecta."_

---

*Material de uso instruccional. Los casos de uso son ficticios y fueron construidos como ejemplos pedagógicos para modelar la metodología de la asignatura.*
