# Auditoría y rediseño de layout

## Contradicciones encontradas (y cómo se resolvieron)
| # | Hallazgo | Solución |
|---|---|---|
| 1 | `const desktop = false` en `App.jsx`: ~150 líneas de scroll horizontal (pin, parallax, reveal) y `lusion.js`/Lenis nunca se ejecutaban, pero el sitio seguía armado como "horizontal". | Código muerto eliminado; nuevo controlador único de scroll (modo pila). |
| 2 | Tres bloques de `global.css` se pisaban: uno fijaba cada sección a `100svh` con `overflow-y:auto` + `contain:layout paint`; otro, `min-height:100svh` y `overflow:visible`. El contenido largo (Especialidades + herramientas + notas, Contacto + GitHub) se recortaba o tenía scroll interno. | `src/styles/layout-stack.css` es ahora la única fuente de verdad para tamaños. |
| 3 | `.ghost-word`, `.page-agent-layer` y `.panel-index` quedaban en el flujo (`position:relative`) y empujaban el contenido hasta ~350 px. | Vueltos a `position:absolute` (son fondos). |
| 4 | `.capability-row` con alto fijo `21.5vh` y contenido más alto. | Alto automático, 3 columnas. |
| 5 | `body{overflow-x:hidden}` vuelve a `body` un contenedor de scroll y rompe `position:sticky`. | Corregido en modo pila (sin `!important`, para no romper el bloqueo del modal). |
| 6 | Archivos nunca importados: `HeroScene`, `ExperienceEngine`, `FrameDriver`, `ParticleReveal`, `lusion.js`. Dependencias sin uso: `three`, `@react-three/fiber`, `lenis`. `SplitText` registrado sin usar. Efecto GSAP sobre `.project-grid .project-card` (ya no existe). | Eliminados. |
| 7 | Texto "FOUR EXPERIMENTS" con 8 proyectos; numeración 01–04 con 5 secciones. | "EIGHT EXPERIMENTS"; numeración 00–05. |
| 8 | Se medía el desborde con contenido centrado: el desborde superior no cuenta en `scrollHeight`. | `fit()` mide alineando arriba y se repite al cargar fuentes o llegar contenido (repos de GitHub). |

## Layout nuevo
- 7 secciones, todas **100 % × 100svh** en escritorio (≥1000×680): Portada, Sistemas, Sobre mí, Trabajo, Especialidades, Herramientas y notas (nueva, antes se cortaba dentro de Especialidades), Contacto.
- **Transición**: la sección actual se abre desde el centro como dos puertas (`clip-path` animado con `--g`), con costura luminosa, y deja ver la siguiente. Scroll nativo + `position:sticky` (sin `pin` de GSAP).
- **Nada se corta ni se sobrepone**: el contenido vive en `.panel-fit`; si no cabe, se reduce solo lo justo (`zoom`, mínimo 0.5). Solo los fondos (palabra gigante, ilustraciones, malla) van detrás y al 13 % de opacidad.
- Pantallas pequeñas o "reducir movimiento": flujo vertical normal, mismo ancho, alto mínimo 100svh, sin recortes ni scroll horizontal.
- El menú lleva al tramo exacto de cada sección.

## Paleta cálida
espresso `#0E0907` · cocoa `#150F0C` · paper `#F7EFE5` · sand `#EFDFCB` · ember `#F2784B` · amber `#F4AE72` · honey `#FFD38C` · clay `#B5532F` · mocha `#6B5446` · stone `#A6978A`.
Se aplicó rotando el tono de todos los colores fríos de CSS/JSX (cian, verde ácido, azul, morado → ámbar/brasa/arcilla) y llevando los neutros a arena/espresso. Contacto usa degradado miel → brasa.

## Pendiente / no tocado
- `public/basav` y `public/maze` (mini-apps independientes) conservan su paleta.
- Los iframes `boulder/`, `zombie/` y `synergia/` dependen de los submódulos que copia el workflow de deploy; conviene probarlos tras desplegar.
- Los nombres de clase `horizontal-*` se conservaron aunque el layout ya no es horizontal (renombrarlos implica tocar ~3000 líneas de CSS).
- `ProjectCard` y `ProjectArtwork` en `App.jsx` siguen sin usarse (inofensivos; pueden borrarse).
- La API de GitHub se consulta sin token (límite de 60 peticiones/hora por IP); si falla, se muestra el aviso existente.
- Probado en Chromium 1440×900, 1280×720, 1920×1080 y 390×844. Falta probar Safari y Firefox.
