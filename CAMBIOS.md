# Optimización de fondos y gráficos

## Escena 3D del hero (medido con el grafo de la escena)
| | Antes | Después |
|---|---|---|
| Draw calls (mallas) | 335 | 74 (65 en calidad baja) |
| Mallas transparentes | 266 | 39 |
| Triángulos | 67.180 | 24.860 |
| Luces | 7 | 5 |
| Material con `transmission` (2º render de la escena) | 1 | 0 |

- `HeroScene.jsx`: trazos fusionados por color + cuentas en un `InstancedMesh`; ~190 puntos sueltos pasan a 3 mallas instanciadas; electrones animados desde un solo `useFrame` por átomo; terreno 80x60 → 48x36.
- Átomos reubicados: 3 de 8 quedaban bajo el degradado oscuro del texto (93%) y 2 medio enterrados en el terreno. Ahora son 5, repartidos por la zona visible.
- `FrameDriver.jsx` (nuevo): los dos canvas corren a 30 fps y se pausan fuera de pantalla. Si el equipo no sostiene 30 fps, baja solo a calidad baja.
- `ExperienceEngine.jsx`: media resolución, 4 octavas de ruido, sin `getComputedStyle`/`querySelectorAll` por cuadro, sin `mix-blend-mode`.

## Transiciones y reveal (App.jsx + global.css)
- Se quitaron los `filter: blur/brightness` de las animaciones (dejaban `blur(0px)` fijo en ~69 elementos = una capa de compositor cada uno) y de los paneles de pantalla completa.
- Fragmentos de transición: 84 → 40 nodos y sin `backdrop-filter`.
- Lista de selectores duplicada → constante `MOTION_TARGETS`.

## CSS / SVG
- PurgeCSS: 72 selectores muertos y 6 `@keyframes` sin uso eliminados (68,9 KB → 53,5 KB).
- `VisualSystems.jsx`: se eliminaron las ilustraciones "manifesto" y "profile" (nunca se renderizan).
- Fuentes: de `@import` bloqueante a `<link rel="preconnect">` + `<link rel="stylesheet">`.

## Otros
- `id="top"` duplicado corregido; numeración de paneles coherente (01—04).
- `vite.config.js`: three, R3F y GSAP en chunks propios (el bundle único de 1.3 MB pasa a 4 archivos; el mayor, three, pesa 722 KB).
- `package.json`: se quitaron `@react-three/drei`, `@gsap/react` y `lucide-react` (no se usaban).

---

# Mejora gráfica y de animaciones (v2)

Objetivo: más calidad visual sin perder lo ganado en rendimiento. El build compila sin errores.

## Escena 3D (HeroScene.jsx)
- Brillo tipo "bloom" sin postprocesado: sprites aditivos con textura radial compartida (núcleo + cada átomo).
- Campo de estrellas con parpadeo en shader (760 puntos, 1 solo draw call; 320 en calidad baja).
- Ondas de energía que salen del núcleo cada ~5 s (2 anillos aditivos).
- Cuentas de luz de las rutas con halo aditivo (otro InstancedMesh, sin costo por trazo).
- Terreno: más resolución (56x42), rejilla luminosa superpuesta y leve emisivo para dar profundidad.
- Cámara: respiración suave + parallax ligado al scroll horizontal (`--journey-progress`); `damp()` hace el movimiento igual de fluido a cualquier fps.
- Calidad adaptativa: equipos potentes → 60 fps, antialias y DPR hasta 1.5; si no sostienen ~40 fps, bajan solos a calidad baja (30 fps, sin antialias).

## Shader de fondo (ExperienceEngine.jsx)
- 4ª cinta de luz, toques cálidos en los cruces, más brillo y resolución (0.65).

## Ilustraciones de proyectos (VisualSystems.jsx + CSS)
- CONTROL TOWER / BASAV: línea de tendencia que se dibuja con punto viajero, área con degradado, barras que respiran, línea de escaneo, indicador LIVE.
- ECORUTA: camino con luz que recorre la ruta, hojas que se mecen, cristales flotantes, luciérnagas.
- SYNERGIA: tarjetas flotantes, olas suaves, hoja que respira, barra de progreso animada.
- Solo se animan `transform`, `opacity` y `stroke-dashoffset` (compositor); todo se apaga con `prefers-reduced-motion`.

## Animaciones GSAP (App.jsx)
- Intro del hero: el nombre entra letra por letra (SplitText, se revierte al terminar) y las etiquetas rebotan en cascada.
- Parallax: el texto del hero se queda atrás y se desvanece al avanzar; la rejilla de cada tarjeta se desliza más lento que la tarjeta.
- Tarjetas de proyecto: inclinación 3D y destello que siguen al cursor (variables CSS + rAF, sin re-render de React).

# Mejora de transiciones, fondos y distribución (v2.1)
- Transiciones: *shatter* con onda desde el centro y rotación 3D; *glitch* con movimiento escalonado y bandas cian/magenta/blancas; *portal* con anillo de energía sincronizado al círculo; línea de luz nítida en el borde de cada panel.
- Revelado de elementos con ligera rotación en las ilustraciones.
- Fondos de cada panel (About, Work, What I do, Contact): degradados de luz + rejilla fina, en lugar de color plano.
- Distribución: tarjetas de proyecto escalonadas (las pares bajan 1.8vh); filas de capacidades con hover (resaltado + número desplazado).
- Ilustraciones de About, capacidades y Contact: líneas con flujo continuo; gráficas de "What I do" en bucle (barras, tendencia, cubo, nodos que se encienden al paso del pulso).

# Gráficas de "What I do" rehechas (v2.2) — `src/components/CapabilityGraphics.jsx`
- **Automation**: nodos SAP → PY → XLS → TMS con icono propio y etapa (EXTRACT / PROCESS / REPORT / DELIVER); un paquete de datos recorre el flujo, cada nodo se ilumina cuando llega y al final aparece un check de "entregado".
- **Digital craft**: ventana con líneas que se dibujan, un cursor que se mueve y hace clic en un botón (ondulación), y un cubo 3D que gira con un satélite en órbita.
- **Data systems**: datos sueltos que vibran, un barrido los convierte en barras + línea de tendencia y se enciende la etiqueta INSIGHT.
- **Cabecera**: el mini-resumen era diminuto (≈76 px); ahora es ~3 veces más grande, con tres tarjetas (CONNECT / DESIGN / UNDERSTAND) unidas por un flujo animado.

# Sección "About" rehecha (v2.3) — `src/components/AboutGraphic.jsx`
- **Gráfico "Technology as a language"** rehecho: tarjetas IDEA (con cursor parpadeante) y LOGIC alimentan un cubo-traductor con caras sombreadas, núcleo que late y un satélite en órbita; de él sale el SYSTEM (líneas que se dibujan, indicador activo). Paquetes de datos recorren las conexiones, anillos giran al fondo, glifos de código flotan y abajo una línea de tiempo INPUT → TRANSFORM → OUTPUT se enciende en secuencia. Antes la tarjeta LOGIC tocaba el cubo; ahora hay espacio entre piezas.
- **Titular**: entra palabra por palabra y "La veo como un lenguaje." se subraya al terminar.
- **Texto**: chips OPERATIONS / AUTOMATION / DEVELOPMENT / DIGITAL CREATIVITY; la ✳ gira lentamente; el enlace se abre al pasar el cursor.
- **Fondo**: degradados + rejilla (ver v2.1).
- **Corrección**: el logo y los enlaces de la barra de navegación eran blancos sobre el panel claro y no se veían; ahora la barra cambia a tinta oscura sobre los paneles claros (About, What I do, Contact).

# Sección "Contact" rehecha (v2.4) — `src/components/ContactGraphic.jsx`
- **Gráfico**: TU IDEA (chispa con rayos que giran y burbujas de pensamiento) ↔ MI TOOLKIT (4 fichas PY / JS / 3D / SQL que se encienden), unidos por un puente con dos corchetes que se acercan a un núcleo con ondas; un paquete de datos cruza el puente y debajo se levanta una escalera de bloques ("let's build something meaningful").
- **Titular**: entra palabra por palabra; "Let's build it." tenía poco contraste sobre el verde y ahora lleva sombra suave.
- **Texto**: línea de invitación bajo el titular (editable en `App.jsx`, clase `contact-lead`).
- **Enlaces**: la flecha de "Explore my GitHub" se desplaza y el texto se abre al pasar el cursor.

# Capa estilo Lusion (v3) — `src/animations/lusion.js`
- **Scroll con inercia** (Lenis) sincronizado con ScrollTrigger; los enlaces del menú viajan con animación suave. Solo escritorio.
- **Cursor propio**: punto + anillo que crece sobre enlaces y muestra "VER" sobre los proyectos; cambia de color en paneles claros.
- **Botones magnéticos** (menú, logo, enlaces de About y Contact).
- **Palabras gigantes de fondo** (ABOUT / SELECTED WORK / CRAFT / HELLO) con parallax a otra velocidad que el panel.
- **Titulares con máscara por línea** en "Ideas en movimiento" y "Different tools".
- **Cortina** que se abre en cada tarjeta de proyecto + zoom-out de la ilustración.
- **Inclinación según la velocidad del scroll** (tarjetas, textos, filas, palabras gigantes).
- **Menú**: el texto rueda hacia arriba al pasar el cursor.
- Se apaga con `prefers-reduced-motion` y en móvil. Nueva dependencia: `lenis` (ejecuta `npm install`).

# Entradas y salidas épicas (v3.1) — `App.jsx` + `lusion.js`
- Cada elemento ahora **entra y sale ligado al scroll** (scrub): aparece al llegar por la derecha y se desvanece al irse por la izquierda; al retroceder, se reproduce al revés.
- Animación según el tipo: **titulares** giran en 3D con inclinación; **textos** se deslizan y se inclinan; **gráficos** hacen zoom con giro; **etiquetas y cabeceras** entran en barrido lateral; **botones y enlaces** hacen pop.
- Los titulares con máscara también **salen** subiendo línea por línea.
- Las tarjetas de proyecto conservan la cortina y la inclinación con el cursor.
- Los enlaces magnéticos de About y Contact mueven solo la flecha.

# Viaje 3D entre páginas (v3.2) — `lusion.js` + CSS
- Las secciones ya no se deslizan como diapositivas: cada página **se abre en 3D desde el fondo** al entrar y **se pliega hacia atrás** al salir (bisagra en el borde, perspectiva en el viewport).
- **Capas con profundidad** dentro de cada panel (titulares, textos, tarjetas y filas se mueven a distinta velocidad).
- **Líneas de velocidad** (efecto warp) que aparecen al acelerar el scroll.
- Se reemplazan las transiciones shatter/glitch/portal anteriores.
