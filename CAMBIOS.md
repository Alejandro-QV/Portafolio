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
