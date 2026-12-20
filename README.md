# Portafolio inmersivo · GAQV

Portafolio personal de Gabriel Alejandro Quispe Vasquez. Experiencia web narrativa construida con React y Vite, con una escena 3D interactiva, animaciones GSAP y navegación horizontal en escritorio.

## Stack

- React 19 + Vite 7
- Three.js + React Three Fiber
- GSAP, ScrollTrigger y SplitText
- CSS responsive
- GitHub Pages mediante GitHub Actions

> El proyecto no utiliza React Three Drei en sus dependencias actuales.

## Desarrollo local

Requisitos: Node.js 22 o una versión LTS compatible y npm.

```bash
npm ci
npm run dev
```

## Compilación local

```bash
npm run build
npm run preview
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`. El workflow compila el sitio principal y prepara las experiencias alojadas en los submódulos de `vendor/` antes de publicar `dist/` en GitHub Pages.

La ruta base de Vite es `/Portafolio/`.

## Estructura

```
src/
  animations/   Animaciones GSAP y efectos de interacción
  components/  Navegación, proyectos, gráficos y agentes visuales
  scenes/      Escenas 3D y control de renderizado
  styles/      Estilos globales y de introducción
  App.jsx
  main.jsx
public/
  basav/       Visualización BASAV
  maze/        Visualización Maze Solver
vendor/        Experiencias externas enlazadas como submódulos Git
.github/
  workflows/   Compilación y despliegue
```

## Experiencias incluidas

- Control Tower
- EcoRuta 3D
- Synergia y Synergia Landing
- Boulder Escape
- Operación Extracción
- Maze Solver
- BASAV · TTII BI

Las experiencias de `vendor/` se mantienen en sus repositorios de origen y se incorporan al despliegue mediante submódulos.
