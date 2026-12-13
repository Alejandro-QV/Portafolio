# Portafolio inmersivo

Portafolio personal construido con React, Vite, Three.js y GSAP. Diseñado como una experiencia narrativa que conecta identidad, experiencia, proyectos y habilidades mediante escenas visuales y desplazamiento.

## Stack
- React + Vite
- Three.js mediante React Three Fiber y Drei
- GSAP + ScrollTrigger para narrativa y movimiento
- GitHub Pages para publicación estática

## Requisitos
- Node.js LTS
- npm

## Desarrollo local
```bash
npm install
npm run dev
```

## Compilar
```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages
El proyecto está configurado con la ruta base `/Portafolio/`.

1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions**.
3. Añade un workflow que instale dependencias, ejecute `npm run build` y publique la carpeta `dist`.

## Estructura
```
public/
  models/       Modelos GLB/GLTF
  textures/     Texturas de escenas
src/
  animations/   Secuencias GSAP y ScrollTrigger
  assets/       Recursos importados
  components/   Componentes reutilizables
  scenes/       Escenarios 3D
  styles/       Estilos globales y temáticos
  App.jsx
  main.jsx
```

## Próximas etapas
1. Definir dirección artística y narrativa visual.
2. Construir escenas 3D por sección y sincronizar cámara con scroll.
3. Incorporar proyectos reales, capturas y resultados verificables.
4. Optimizar carga, accesibilidad y experiencia móvil.
5. Automatizar despliegue con GitHub Actions.

> El contenido inicial es una base de desarrollo. Revisar y validar datos, enlaces y métricas antes de publicar.
