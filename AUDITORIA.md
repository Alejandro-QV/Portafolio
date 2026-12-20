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


---
# Auditoría 2 · Scroll por secciones y transiciones 3D

## Errores encontrados y corregidos
| # | Hallazgo | Solución |
|---|---|---|
| 1 | **La rueda no dejaba bajar sobre la rueda de proyectos**: `WorksWheel` cancelaba (`preventDefault`) *toda* rueda vertical sobre ella y atrapaba al usuario en la sección. Además React registra `wheel` como pasivo, así que el `preventDefault` ni siquiera funcionaba bien (scroll doble + avisos). | Solo el gesto **horizontal** gira la rueda; la vertical pasa a la página. Listener nativo no pasivo. Flechas ↑/↓ quedan libres para cambiar de sección. |
| 2 | **Pantallas pequeñas/medianas: la rueda no hacía nada.** La portada era un contenedor de scroll (`overflow:hidden` + `overscroll-behavior:contain`) y se tragaba la rueda. | Secciones en `overflow:clip` y `overscroll-behavior:auto` en modo flujo. |
| 3 | El scroll "scrub" (scroll continuo atado a la animación) dejaba las secciones a medias y se sentía pegajoso; no había salto completo entre partes. | Nuevo controlador: **un gesto = una sección completa**, con transición temporizada (rueda, trackpad con filtro de inercia, deslizar, ↑↓/PgUp/PgDn/Espacio/Home/End, menú y puntos laterales). |
| 4 | Reglas heredadas `transform:none !important` sobre `.horizontal-panel` (global.css) anulaban cualquier transformación 3D. | Eliminadas; el modo flujo conserva su propio `transform:none`. |
| 5 | Modo pila solo desde 1000×680 y sin "reducir movimiento": en laptops (viewport ~1366×650) el sitio caía a flujo normal sin transiciones. | Umbral 900×560. Con "reducir movimiento" se usa un fundido simple (sin 3D). |
| 6 | La portada bloqueaba el scroll hasta terminar su animación sin forma de saltarla; si fallaba, el sitio quedaba bloqueado. | Cualquier rueda/toque/tecla la acelera ×7; respaldo automático a los 15 s. |
| 7 | Barra de progreso dependía de `scrollY` (siempre 0 en modo pila). | Se alimenta del controlador. |
| 8 | Código muerto: efecto del hero (selectores inexistentes), referencias a Lenis, `ScrollTrigger`, `.stack-seam`, `ProjectCard`/`ProjectArtwork`, `Section.jsx`. | Eliminados (el bundle de GSAP baja de 122 kB a 78 kB). |
| 9 | Advertencias de GSAP por objetivos vacíos; enlace `#top` del logo no llevaba a la portada en modo pila. | Corregido. |
| 10 | Móvil: el titular de "Sobre mí" quedaba en 0 px de ancho (una letra por línea) por reglas heredadas que lo mandaban a la columna 2. | Reset de columnas ≤899 px. |

## Transición nueva (entrada a cada sección)
- Perspectiva 1800 px en el viewport. La sección que sale **se hunde** (z −320, escala .9, inclinación 7°) y se oscurece; la que llega **sube por el borde** inclinada hacia atrás y se endereza, con sombra y un filo luminoso en su borde de ataque.
- El contenido de la sección entrante sube por bloques con perspectiva propia y escalonado (`expo.out`); la palabra gigante de fondo hace parallax.
- **Se conservan los cursores de agentes** (SectionAgentMotion): durante el movimiento la sección entrante oculta sus bloques y, al asentarse (geometría final), los cursores los construyen como antes.
- Subir (↑ / rueda arriba) invierte la dirección.

## Pendiente / no tocado
- Los submódulos de `vendor/` (ecoruta, synergia, boulder, zombie…) no vienen en el zip; se probaron solo la portada y las 7 secciones.
- `global.css` (3 000+ líneas) acumula reglas heredadas; conviene limpiarlo por bloques.
- Probado en Chromium (1440×900, 1366×640, 800×900, 390×844 y con "reducir movimiento"). Falta Safari/Firefox.
