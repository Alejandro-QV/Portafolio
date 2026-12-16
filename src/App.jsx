import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { HeroScene } from "./scenes/HeroScene.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { VisualPanel, ProjectVisual } from "./components/VisualSystems.jsx";
import { CapabilityGraphic } from "./components/CapabilityGraphics.jsx";
import { WorksWheel } from "./components/WorksWheel.jsx";
import { initLusion } from "./animations/lusion.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Elementos que se revelan al hacer scroll (antes la lista estaba copiada 2 veces y citaba paneles inexistentes).
const MOTION_TARGETS = ".horizontal-panel:not(.hero-panel) :is(h1,h2,h3,h4,p,a,button,span,small,strong,em,img,picture,video,svg,.project-art,.capability-signal,.hero-hud,.hero-index,.intro-meta,.project-card-top,.project-tags,.art-index,.contact-top,.contact-bottom,.panel-index)";
const VISUAL_TARGETS = "img,picture,video,svg,.project-art,.capability-signal";

const projects = [
  { number:"01", category:"AUTOMATION / PYTHON / SAP", title:"CONTROL TOWER", summary:"De procesos manuales a decisiones visibles.", description:"Una herramienta que conecta SAP, Python y Excel para automatizar reportes operativos, clasificar entregas y dar visibilidad a la operación TMS.", detail:"CONTROL TOWER reúne automatizaciones operativas en una aplicación de escritorio. Su objetivo es reducir tareas repetitivas de extracción y clasificación para que la información de traslados sea más rápida de consultar.", focus:"Automatización de reportes TTII y TTNN a partir de información de SAP, con procesamiento en Python y generación de archivos Excel clasificados.", components:["Extracción de información desde SAP GUI","Procesamiento y clasificación de entregas","Generación de reportes Excel","Interfaz de escritorio para ejecutar módulos"], tags:["Python","SAP S/4HANA","Excel","UNIGIS TMS"], visual:"control", year:"2026" },
  { number:"02", category:"INTERACTIVE 3D / GAME DEVELOPMENT", title:"ECORUTA 3D", summary:"Un mundo que invita a explorar.", description:"Una experiencia tridimensional construida con Three.js. Exploración, interacción y diseño de entornos se encuentran en un espacio pensado para aprender jugando.", detail:"EcoRuta 3D plantea el aprendizaje ambiental como una experiencia explorable. En lugar de limitarse a presentar información, propone un entorno tridimensional donde el espacio y la interacción forman parte del mensaje.", focus:"Diseño de un entorno 3D interactivo con Three.js, combinando composición espacial, navegación y elementos visuales asociados al cuidado del entorno.", components:["Escenario tridimensional","Elementos y recorridos explorables","Interacción desarrollada con JavaScript","Diseño visual orientado al aprendizaje"], tags:["Three.js","JavaScript","3D","Game design"], visual:"eco", year:"2026" },
  { number:"03", category:"DIGITAL PRODUCT / FRONTEND", title:"SYNERGIA", summary:"Bienestar convertido en experiencia digital.", description:"Una plataforma web que reúne movimiento, alimentación equilibrada y descanso mediante una interfaz clara, identidad visual propia y diseño responsive.", detail:"Synergia explora cómo una plataforma digital puede presentar el bienestar de forma clara y cercana. La experiencia organiza hábitos cotidianos alrededor de tres ejes: movimiento, alimentación y descanso.", focus:"Diseño y desarrollo frontend de una experiencia responsive, con una identidad visual coherente y una estructura que facilita recorrer sus contenidos.", components:["Interfaz web responsive","Organización de contenidos de bienestar","Identidad visual y componentes de interfaz","Desarrollo frontend con React y CSS"], tags:["React","UI / UX","CSS","Responsive"], visual:"synergia", year:"2026" },
  { number:"04", category:"DIGITAL EXPERIENCE / LANDING PAGE", title:"SYNERGIA LANDING", summary:"Una puerta de entrada al bienestar universitario.", description:"Landing page de Synergia, una iniciativa que acerca hábitos de movimiento, alimentación equilibrada y descanso a estudiantes universitarios.", detail:"Synergia Landing presenta la propuesta de bienestar universitario con una experiencia visual inmersiva, secciones informativas y una llamada a la acción para conocer la iniciativa y registrarse.", focus:"Diseño de una página de aterrizaje responsive con identidad visual propia, contenido organizado por pilares de bienestar y recursos audiovisuales.", components:["Hero visual con video de fondo","Presentación de los tres pilares de bienestar","Sección de progreso y hábitos","Formulario de registro visual","Diseño responsive"], tags:["HTML","CSS","JavaScript","Landing page","Responsive"], source:"https://github.com/Alejandro-QV/synergia-landing", module:"synergia-landing", visual:"synergia", year:"2026" },
  { number:"05", category:"DATA / BUSINESS INTELLIGENCE", title:"BASAV · TTII BI", summary:"De los movimientos operativos a indicadores medibles.", description:"Solución de inteligencia de negocios para analizar traslados entre almacenes mediante SQL Server, procesos ETL, un modelo dimensional y un dashboard en Power BI.", detail:"BASAV-TTII organiza información de traslados para evaluar magnitudes, comportamiento por fecha y turno, y rendimiento de consultas. El proyecto documenta la carga y validación de 7,457 registros, experimentos Rowstore vs. Columnstore y pruebas de escalabilidad con datos sintéticos.", focus:"Diseño de una solución analítica con SQL Server: staging, validación y conciliación ETL, modelo dimensional, consultas de indicadores y evaluación de rendimiento. Los resultados corresponden al entorno y las condiciones documentadas en el repositorio.", components:["ETL y validación de 7,457 registros en staging y tabla de hechos","Modelo dimensional y dimensión de fechas","Indicadores diarios, mensuales y por turno","Experimento Rowstore vs. Columnstore con 500 ejecuciones por condición","Pruebas de escalabilidad sintética hasta 1,000,000 de registros","Dashboard Power BI con tres páginas documentadas"], tags:["SQL Server 2022","T-SQL","ETL","Power BI","Data modeling","Performance"], source:"https://github.com/Alejandro-QV/basav-bi-traslados-almacenes", demo:true, visual:"data", year:"2026" },

  { number:"06", category:"INTERACTIVE 3D / GAME DEVELOPMENT", title:"BOULDER ESCAPE", summary:"Corre. Esquiva. Sobrevive.", description:"Un runner tridimensional ambientado en una selva profunda, desarrollado con Three.js.", detail:"Boulder Escape propone una experiencia de supervivencia en tercera persona: el explorador avanza por un sendero selvático mientras esquiva obstáculos y evita una roca que lo persigue.", focus:"Escenario procedural, cámara de seguimiento, movimiento lateral, salto y obstáculos dinámicos construidos con Three.js.", components:["Escenario 3D de selva","Personaje con animación de carrera y salto","Obstáculos y roca perseguidora","Controles de teclado"], tags:["Three.js","JavaScript","3D","Game development"], source:"https://github.com/Alejandro-QV/boulder-escape", module:"boulder", visual:"boulder", year:"2026" },
  { number:"07", category:"3D / FIRST-PERSON GAME", title:"OPERACIÓN EXTRACCIÓN", summary:"Explora el laboratorio y alcanza la zona de extracción.", description:"Videojuego FPS desarrollado con Three.js, con escenarios 3D, IA de enemigos y progresión por rondas.", detail:"Operación Extracción es un proyecto de computación gráfica en primera persona. Integra un laboratorio compuesto por salas conectadas, personajes 3D animados, objetivos por rondas y una zona final de extracción.", focus:"Renderizado 3D, navegación en primera persona, colisiones, animaciones, estados de enemigos y HUD de partida.", components:["Laboratorio 3D de siete salas","Cámara en primera persona","Enemigos con estados de comportamiento","Sistema de rondas, salud y munición","Condiciones de victoria y derrota"], tags:["Three.js","JavaScript","GLTF","Game AI"], source:"https://github.com/Alejandro-QV/threejs-zombie-survival", module:"zombie", visual:"zombie", year:"2026" },
  { number:"08", category:"ALGORITHMS / PYTHON", title:"MAZE SOLVER", summary:"Encontrar una salida mediante Backtracking.", description:"Solucionador de laberintos con recursividad, matrices, obstáculos y un sistema de vidas.", detail:"El proyecto representa un laberinto de 9 × 9 y explora rutas desde el inicio hasta la meta. El algoritmo retrocede cuando una ruta no es válida o las penalizaciones consumen las vidas disponibles.", focus:"Implementación de búsqueda recursiva con Backtracking, validación de movimientos, seguimiento de visitados y reconstrucción de la ruta.", components:["Matriz de 9 × 9","Búsqueda automática de inicio y destino","Exploración en cuatro direcciones","Penalizaciones de una o dos vidas","Visualización animada de la ruta"], tags:["Python","Algorithms","Recursion","Backtracking"], source:"https://github.com/Alejandro-QV/Maze_Solver_Backtracking", module:"maze", visual:"maze", year:"2026" },
];

const capabilities = [
  { id:"01", title:"AUTOMATION", headline:"Hacer que las cosas sucedan solas.", copy:"Conecto sistemas, archivos y procesos para reducir fricción operativa. Python, SAP, Excel y TMS como piezas de una misma solución.", stack:"PYTHON / SAP / PROCESS DESIGN" },
  { id:"02", title:"DIGITAL CRAFT", headline:"Diseñar también es construir.", copy:"Creo interfaces, sitios web y experiencias interactivas donde la lógica y la estética trabajan juntas.", stack:"REACT / JAVASCRIPT / THREE.JS" },
  { id:"03", title:"DATA SYSTEMS", headline:"Encontrar señales dentro del ruido.", copy:"Modelo, organizo y visualizo datos para convertir información dispersa en conocimiento que ayude a decidir.", stack:"SQL / POWER BI / ANALYTICS" }
];

const introTools = [
  { id:"sap", name:"SAP", sub:"S/4HANA", mark:"SAP" },
  { id:"unigis", name:"UNIGIS", sub:"TMS", mark:"UNIGIS" },
  { id:"python", name:"PYTHON", sub:"AUTOMATION", mark:"PY" },
  { id:"powerbi", name:"POWER BI", sub:"ANALYTICS", mark:"BI" },
  { id:"excel", name:"EXCEL", sub:"SPREADSHEETS", mark:"X" },
  { id:"sql", name:"SQL SERVER", sub:"DATABASE", mark:"SQL" },
  { id:"javascript", name:"JAVASCRIPT", sub:"DEVELOPMENT", mark:"JS" },
  { id:"react", name:"REACT", sub:"FRONTEND", mark:"⚛" },
  { id:"three", name:"THREE.JS", sub:"REAL-TIME 3D", mark:"3D" },
  { id:"java", name:"JAVA", sub:"PROGRAMMING", mark:"JAVA" },
  { id:"csharp", name:"C#", sub:"PROGRAMMING", mark:"C#" },
  { id:"html5", name:"HTML5", sub:"WEB STRUCTURE", mark:"HTML" },
  { id:"css3", name:"CSS3", sub:"WEB STYLING", mark:"CSS" },
  { id:"nodejs", name:"NODE.JS", sub:"RUNTIME", mark:"NODE" },
  { id:"git", name:"GIT", sub:"VERSION CONTROL", mark:"GIT" },
  { id:"github", name:"GITHUB", sub:"REPOSITORIES", mark:"GH" },
  { id:"vscode", name:"VS CODE", sub:"DEVELOPMENT", mark:"CODE" },
  { id:"powerautomate", name:"POWER AUTOMATE", sub:"WORKFLOW AUTOMATION", mark:"FLOW" },
  { id:"docker", name:"DOCKER", sub:"CONTAINERS", mark:"DOCKER" }
];

const introLogoSources = {
  sap: "https://cdn.simpleicons.org/sap/0FA6D6",
  unigis: "https://www.unigis.com/wp-content/uploads/2019/02/logotipo-mobil-unigis-1.svg",
  python: "https://cdn.simpleicons.org/python/FFD43B",
  powerbi: "https://cdn.jsdelivr.net/gh/microsoft/PowerBI-Icons@main/SVG/Power-BI.svg",
  excel: "https://cdn.simpleicons.org/microsoftexcel/217346",
  sql: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
  javascript: "https://cdn.simpleicons.org/javascript/F7DF1E",
  react: "https://cdn.simpleicons.org/react/61DAFB",
  three: "https://cdn.simpleicons.org/threedotjs/FFFFFF",
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/java/java-original.svg",
  csharp: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/csharp/csharp-original.svg",
  html5: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/html5/html5-original.svg",
  css3: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/css3/css3-original.svg",
  nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/nodejs/nodejs-original.svg",
  git: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/git/git-original.svg",
  github: "https://cdn.simpleicons.org/github/FFFFFF",
  vscode: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/vscode/vscode-original.svg",
  powerautomate: "https://raw.githubusercontent.com/loryanstrant/MicrosoftCloudLogos/main/logos/power-automate/2020-2025-powerautomate-scalable.svg",
  docker: "https://cdn.simpleicons.org/docker/2496ED"
};

function IntroToolMark({ tool }) {
  const fallbacks = {
    excel: [
      "https://cdn.jsdelivr.net/gh/microsoft/PowerBI-Icons@main/SVG/Excel.svg",
      "https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/microsoftexcel.svg"
    ],
    sql: [
      "https://raw.githubusercontent.com/devicons/devicon/v2.16.0/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/azuresqldatabase/azuresqldatabase-original.svg"
    ],
    powerautomate: [
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Microsoft%20Power%20Automate.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/powerplatform/powerplatform-original.svg"
    ]
  };
  const sources = [introLogoSources[tool.id], ...(fallbacks[tool.id] || [])];
  const excelFallback = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="17" y="5" width="42" height="54" rx="5" fill="#217346"/><path d="M25 5h27v54H25z" fill="#185C37"/><path d="M5 16h31v32H5z" rx="3" fill="#107C41"/><path d="m12 23 6 9-6 9h6l3-5 3 5h6l-6-9 6-9h-6l-3 5-3-5z" fill="#fff"/><path d="M37 17h14M37 26h14M37 35h14M37 44h14" stroke="#fff" stroke-opacity=".72" stroke-width="2"/></svg>'
  );
  return <img
    src={sources[0]}
    alt={`Logotipo de ${tool.name}`}
    loading="eager"
    decoding="async"
    draggable="false"
    onError={(event) => {
      const current = Number(event.currentTarget.dataset.fallbackIndex || 0) + 1;
      if (current < sources.length) {
        event.currentTarget.dataset.fallbackIndex = String(current);
        event.currentTarget.src = sources[current];
      } else if (tool.id === "excel" && event.currentTarget.dataset.localFallback !== "1") {
        event.currentTarget.dataset.localFallback = "1";
        event.currentTarget.src = excelFallback;
      }
    }}
  />;
}

function IntroToolTile({ tool, index, column }) {
  const angle = (index / introTools.length) * Math.PI * 2 - Math.PI / 2;
  return <div className={`alder-loader-tile alder-loader-tile--${index+1} alder-loader-tool alder-loader-tool--${tool.id}`} style={{
    "--tile-delay":"0ms",
    "--tile-rotation":`${index%2?-5:4}deg`,
    "--tile-orbit-start":`${index * (100 / introTools.length)}%`,
    "--burst-x":`${(Math.cos(angle) * 76).toFixed(2)}vw`,
    "--burst-y":`${(Math.sin(angle) * 76).toFixed(2)}vh`
  }}>
    <div className="alder-loader-art alder-loader-tool-art">
      <strong>{tool.name}</strong>
      <div className="alder-tool-mark"><IntroToolMark tool={tool}/></div>
    </div>
  </div>;
}

function ProjectArtwork({ project, onOpen }) {
  const frame = useRef(0);
  // Inclinación 3D + destello que sigue al cursor. Solo escribe variables CSS (sin re-render de React).
  const move = (event) => {
    if (event.pointerType === "touch") return;
    const el = event.currentTarget, { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (clientX - r.left) / r.width, y = (clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${((x - .5) * 9).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((.5 - y) * 7).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
  };
  const leave = (event) => {
    cancelAnimationFrame(frame.current);
    const el = event.currentTarget;
    el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg");
  };
  return <button className={`project-art project-art--${project.visual} project-art-trigger`} type="button" onClick={() => onOpen(project)} onPointerMove={move} onPointerLeave={leave} aria-label={`Ver detalles de ${project.title}`}>
    <span className="art-grid" /><span className="art-glare" /><ProjectVisual type={project.visual}/>
    <span className="art-index">FIELD STUDY / {project.visual.toUpperCase()}</span>
    <span className="art-open-hint">EXPLORE PROJECT <b>↗</b></span>
  </button>;
}

function ProjectCard({ project, onOpen }) {
  return <article className="project-card reveal">
    <div className="project-card-top"><span>{project.number} / SELECTED WORK</span><span>{project.year}</span></div>
    <ProjectArtwork project={project} onOpen={onOpen}/>
    <div className="project-card-copy">
      <span className="project-category">{project.category}</span>
      <h3>{project.title}</h3>
      <h4>{project.summary}</h4>
      <p>{project.description}</p>
      <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    </div>
  </article>;
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    const modal = document.querySelector(".project-modal");
    const modalMotion = gsap.timeline();
    if (modal && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      modalMotion.fromTo(modal, { y: 54, scale: .965, opacity: 0, rotateX: 2, transformPerspective: 1200 }, { y: 0, scale: 1, opacity: 1, rotateX: 0, duration: .72, ease: "power4.out" })
        .fromTo(modal.querySelectorAll(".project-modal-kicker,.project-category,#project-modal-title,.project-modal-content h3,.project-modal-description,.project-modal-focus,.project-modal-components,.project-modal-content .project-tags"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .48, stagger: .045, ease: "power3.out" }, .16);
    }
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const previousFocus = document.activeElement;
    document.querySelector(".project-modal-close")?.focus();
    const keepFocusInside = (event) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key !== "Tab") return;
      const modal = document.querySelector(".project-modal");
      const focusable = modal ? [...modal.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')] : [];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", keepFocusInside);
    return () => {
      modalMotion.kill();
      document.body.style.overflow = previousOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", keepFocusInside);
      previousFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;
  return <div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section data-lenis-prevent className={`project-modal project-modal--${project.visual} ${project.module ? "project-modal--game" : ""}`} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button className="project-modal-close" type="button" onClick={onClose} aria-label="Cerrar detalles">×</button>
      <div className="project-modal-visual">
        {project.module === "synergia-landing" ? (
          <iframe className="synergia-frame" title="Synergia Landing — Bienestar universitario" src={`${import.meta.env.BASE_URL}synergia/landing/index.html`} tabIndex={0} onLoad={(event) => { event.currentTarget.focus(); }} loading="lazy" />
        ) : project.module === "boulder" ? (
          <iframe className="game-frame" title="Boulder Escape" src={`${import.meta.env.BASE_URL}boulder/index.html`} allow="fullscreen" tabIndex={0} onLoad={(event) => { event.currentTarget.focus(); event.currentTarget.contentWindow?.focus(); }} loading="lazy" />
        ) : project.module === "zombie" ? (
          <iframe className="game-frame" title="Operación Extracción" src={`${import.meta.env.BASE_URL}zombie/index.html`} allow="fullscreen; pointer-lock" tabIndex={0} onLoad={(event) => { event.currentTarget.focus(); event.currentTarget.contentWindow?.focus(); }} loading="lazy" />
        ) : project.module === "maze" ? (
          <iframe className="game-frame" title="Maze Solver — Backtracking" src={`${import.meta.env.BASE_URL}maze/index.html`} tabIndex={0} onLoad={(event) => { event.currentTarget.focus(); event.currentTarget.contentWindow?.focus(); }} loading="lazy" />
        ) : project.visual === "eco" ? (
          <iframe
            className="ecoruta-frame"
            title="EcoRuta 3D — Rescate del Parque"
            src={`${import.meta.env.BASE_URL}ecoruta/index.html`}
            allow="fullscreen"
            loading="lazy"
          />
        ) : project.visual === "synergia" ? (
          <iframe
            className="synergia-frame"
            title="Synergia — Hábitos saludables"
            src={`${import.meta.env.BASE_URL}synergia/index.html`}
            loading="lazy"
          />
        ) : project.visual === "data" ? (
          <iframe
            className="basav-frame"
            title="BASAV TTII — Dashboard de resultados"
            src={`${import.meta.env.BASE_URL}basav/index.html`}
            loading="lazy"
          />
        ) : (
          <div className={`project-art project-art--${project.visual}`} aria-hidden="true"><div className="art-grid"/><ProjectVisual type={project.visual}/></div>
        )}
      </div>
      <div className="project-modal-content">
        <div className="project-modal-kicker"><span>{project.number} / PROJECT DETAIL</span><span>{project.year}</span></div>
        <span className="project-category">{project.category}</span>
        <h2 id="project-modal-title">{project.title}</h2>
        <h3>{project.summary}</h3>
        <p className="project-modal-description">{project.detail}</p>
        <div className="project-modal-focus"><span>THE APPROACH</span><p>{project.focus}</p></div>
        <div className="project-modal-components"><span>WHAT'S INSIDE</span><ul>{project.components.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        {project.source && <a className="project-source-link" href={project.source} target="_blank" rel="noopener noreferrer">VER REPOSITORIO Y DOCUMENTACIÓN <span>↗</span></a>}
      </div>
    </section>
  </div>;
}

export default function App() {
  const [loadingExit, setLoadingExit] = useState(false);
  const [loadingDone, setLoadingDone] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [language, setLanguage] = useState("es");
  const [projectFilter, setProjectFilter] = useState("ALL");
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubStatus, setGithubStatus] = useState("loading");
  const filteredProjects = projects.filter((p) => projectFilter === "ALL" ||
    (projectFilter === "AUTOMATION" && /AUTOMATION|PYTHON|SAP/.test(p.category)) ||
    (projectFilter === "3D" && /3D|GAME/.test(p.category)) ||
    (projectFilter === "WEB" && /FRONTEND|DIGITAL PRODUCT/.test(p.category)) ||
    (projectFilter === "DATA" && /DATA|BUSINESS INTELLIGENCE/.test(p.category)));
  const labels = language === "es" ? {
    about:"Sobre mí", projects:"Proyectos", capabilities:"Especialidades", contact:"Contacto",
    intro:"No veo la tecnología como una herramienta.", accent:"La veo como un lenguaje.",
    work:"Ideas en", workAccent:"movimiento.", all:"Todos", automation:"Automatización",
    threeD:"3D / Juegos", web:"Web", data:"Datos", toolkit:"Tecnologías que",
    toolkitAccent:"convierto en soluciones.", journal:"Notas de aprendizaje",
    journalIntro:"Ideas breves nacidas del trabajo con automatización, desarrollo y datos.",
  } : {
    about:"About", projects:"Projects", capabilities:"Expertise", contact:"Contact",
    intro:"I do not see technology as a tool.", accent:"I see it as a language.",
    work:"Ideas in", workAccent:"motion.", all:"All", automation:"Automation",
    threeD:"3D / Games", web:"Web", data:"Data", toolkit:"Technologies I",
    toolkitAccent:"turn into solutions.", journal:"Learning notes",
    journalIntro:"Short ideas shaped by working with automation, development and data.",
  };
  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Alejandro-QV/repos?sort=updated&per_page=12", { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } })
      .then((response) => { if (!response.ok) throw new Error("GitHub API unavailable"); return response.json(); })
      .then((items) => {
        setGithubRepos(items.filter((repo) => !repo.fork && !repo.archived && repo.name.toLowerCase() !== "portafolio").slice(0, 3));
        setGithubStatus("ready");
      })
      .catch((error) => { if (error.name !== "AbortError") setGithubStatus("unavailable"); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    ScrollTrigger.clearScrollMemory("manual");
    document.body.style.overflow = "hidden";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 320 : 7200;
    const exitDuration = reducedMotion ? 180 : 680;
    let frame = 0;
    let finishTimer = 0;
    let startedAt = 0;
    const previousFocus = document.activeElement;

    const finishIntro = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
      setLoadingExit(true);
      setLoadingDone(true);
    };

    const tick = (now) => {
      if (!startedAt) startedAt = now;
      if (now - startedAt >= duration) {
        setLoadingExit(true);
        finishTimer = window.setTimeout(() => setLoadingDone(true), exitDuration);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finishIntro();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus?.({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    if (!loadingDone) return;

    document.body.style.overflow = "";
    window.__lenis?.start();

    const contentItems = gsap.utils.toArray(".hero-content > *");
    const hudItems = gsap.utils.toArray(".hero-index, .hero-hud");
    const heroItems = [...contentItems, ...hudItems];
    const showHero = () => {
      heroItems.forEach((element) => {
        gsap.killTweensOf(element);
        element.style.opacity = "1";
        element.style.visibility = "visible";
        element.style.filter = "none";
        element.style.transform = "none";
      });
    };

    // La visibilidad del sitio no depende de GSAP, SplitText ni del WebGL.
    showHero();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => showHero();
    }

    let timeline;
    try {
      timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: showHero,
        onInterrupt: showHero
      });

      contentItems.forEach((element, index) => {
        timeline.fromTo(element,
          { y: index % 2 === 0 ? -42 : 42, opacity: 0, filter: "blur(7px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: .58, immediateRender: false },
          index === 0 ? 0 : "-=.3"
        );
      });

      hudItems.forEach((element, index) => {
        timeline.fromTo(element,
          { y: index % 2 === 0 ? 22 : -22, opacity: 0 },
          { y: 0, opacity: 1, duration: .42, immediateRender: false },
          "-=.24"
        );
      });
    } catch {
      showHero();
    }

    return () => {
      timeline?.kill();
      showHero();
    };
  }, [loadingDone]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = gsap.utils.toArray(".project-grid .project-card");
    if (!cards.length) return;
    gsap.fromTo(cards, { y: 34, opacity: 0, rotateX: 3, transformPerspective: 900 }, {
      y: 0, opacity: 1, rotateX: 0, duration: .72, stagger: .085, ease: "power3.out", clearProps: "transform"
    });
  }, [projectFilter]);

  useEffect(() => {
    if (!loadingDone) return;
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    ScrollTrigger.clearScrollMemory("manual");
    const initialTrack = document.querySelector(".horizontal-track");
    if (initialTrack) gsap.set(initialTrack, { x: 0, clearProps: "transform" });
    document.documentElement.classList.add("app-ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 801px)").matches;
    const viewport = document.querySelector(".horizontal-viewport");
    const track = document.querySelector(".horizontal-track");
    let context;
    let stopSmooth, stopLusion;

    if (!reduce && desktop && viewport && track) {
      // Scroll nativo: evita que Lenis compita con ScrollTrigger al invertir la rueda.
      // El scrub de GSAP conserva la inercia visual y permite retroceder de forma inmediata.
      context = gsap.context(() => {
        const horizontalTween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: viewport,
            pin: true,
            scrub: .6,
            onUpdate: (self) => {
              document.documentElement.style.setProperty("--journey-progress", self.progress.toFixed(4));
              // La barra de navegación cambia a tinta oscura cuando está sobre un panel claro (antes se perdía en blanco sobre blanco).
              const probe = self.progress * (track.scrollWidth - window.innerWidth) + window.innerWidth * .5;
              const panel = [...track.children].find((p) => probe >= p.offsetLeft && probe < p.offsetLeft + p.offsetWidth);
              const light = !!panel?.matches(".intro-band,.capabilities-section,.contact-section");
              const nav = document.querySelector(".navigation");
              if (nav && nav.classList.contains("on-light") !== light) nav.classList.toggle("on-light", light);
            },
            start: "top top",
            end: () => `+=${Math.max(1, track.scrollWidth - window.innerWidth)}`,
            invalidateOnRefresh: true,
            anticipatePin: 1
          }
        });

        // Parallax: el texto del hero se queda atrás y se desvanece; la rejilla de cada tarjeta se desliza más lento que la tarjeta.
        gsap.to(".hero-content", { x: 150, opacity: .1, ease: "none", scrollTrigger: { trigger: viewport, start: "top top", end: () => `+=${Math.round(window.innerWidth * .85)}`, scrub: true, invalidateOnRefresh: true } });
        gsap.utils.toArray(".project-art .art-grid").forEach((grid) => {
          gsap.fromTo(grid, { xPercent: 9 }, { xPercent: -9, ease: "none", scrollTrigger: { trigger: grid.closest(".project-art"), containerAnimation: horizontalTween, start: "left right", end: "right left", scrub: true } });
        });

        // Contact: el titular también entra palabra por palabra.
        try {
          const cs = new SplitText(".contact-section h2", { type: "words", wordsClass: "ct-word" });
          if (cs.words.length) gsap.from(cs.words, { y: 70, opacity: 0, rotation: 4, duration: 1, ease: "power4.out", stagger: .09, scrollTrigger: { trigger: ".contact-section h2", containerAnimation: horizontalTween, start: "left 85%", toggleActions: "play none none reverse" } });
        } catch { /* sin SplitText el titular se revela completo */ }

        // About: el titular entra palabra por palabra y "lenguaje" se subraya al terminar.
        try {
          const split = new SplitText(".intro-layout h2", { type: "words", wordsClass: "ab-word" });
          if (split.words.length) {
            const enter = { trigger: ".intro-layout h2", containerAnimation: horizontalTween, start: "left 80%", toggleActions: "play none none reverse" };
            gsap.from(split.words, { y: 46, opacity: 0, rotation: 3, duration: .9, ease: "power4.out", stagger: .045, scrollTrigger: enter });
            gsap.to(split.words.filter((w) => w.closest("em")), { "--u": "100%", duration: .8, ease: "power2.inOut", stagger: .12, delay: .9, scrollTrigger: enter });
          }
        } catch { /* sin SplitText el titular simplemente se revela completo */ }

        // La sección se abre desde una unión central: dos hojas salen hacia los bordes.
        // El reveal ocupa el primer tramo de entrada para que se perciba como transición, no como animación de contenido.
        const systemsScene = gsap.timeline({
          scrollTrigger: {
            trigger: ".systems-transition",
            containerAnimation: horizontalTween,
            start: "left 100%",
            end: "left 48%",
            scrub: .65,
            invalidateOnRefresh: true
          }
        });
        systemsScene
          .fromTo(".systems-reveal-half--left", { xPercent: 0 }, { xPercent: -101, duration: .58, ease: "power3.inOut" }, 0)
          .fromTo(".systems-reveal-half--right", { xPercent: 0 }, { xPercent: 101, duration: .58, ease: "power3.inOut" }, 0)
          .fromTo(".systems-reveal-seam", { scaleY: 1, opacity: 1 }, { scaleY: 0, opacity: 0, duration: .38, ease: "power2.in" }, 0)
          .fromTo(".systems-transition-copy", { x: -42, opacity: 0, filter: "blur(8px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: .38, ease: "power2.out" }, .42)
          .fromTo(".systems-architecture", { x: 52, y: 18, rotateY: -10, scale: .96, opacity: 0 }, { x: 0, y: 0, rotateY: -5, scale: 1, opacity: 1, duration: .42, ease: "power2.out" }, .46)
          .fromTo(".systems-node", { y: 12, scale: .94, opacity: .25 }, { y: 0, scale: 1, opacity: 1, duration: .3, stagger: .035, ease: "power2.out" }, .68)
          .fromTo(".systems-transition-index", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .2 }, .82);

        stopLusion = initLusion(horizontalTween);

        const motionTargets = MOTION_TARGETS;
        const targets = gsap.utils.toArray(motionTargets).filter((element) => {
          if (element.closest(".navigation,.systems-transition") || element.matches(".mask-title")) return false;
          const parent = element.parentElement?.closest(motionTargets);
          return !parent;
        });

        // Entradas y salidas ligadas al scroll (scrub): cada tipo de elemento entra y sale distinto.
        const span = { containerAnimation: horizontalTween, start: "left 98%", end: "right 2%", scrub: .5, invalidateOnRefresh: true };
        targets.forEach((element, index) => {
          const bounds = element.getBoundingClientRect();
          const centerY = bounds.top + bounds.height / 2;
          const up = centerY < window.innerHeight * .5 || (Math.abs(centerY - window.innerHeight * .5) < 100 && index % 2 === 0);
          const dir = up ? -1 : 1;

          // Las tarjetas de proyecto conservan su inclinación CSS: entrada por toggle y cortina (lusion.js).
          if (element.matches(".project-art")) {
            gsap.fromTo(element, { y: dir * 90, opacity: 0, scale: .92, rotation: dir * 2.5, immediateRender: false }, { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.2, ease: "power4.out", clearProps: "transform", scrollTrigger: { trigger: element, containerAnimation: horizontalTween, start: "left 88%", toggleActions: "play reverse play reverse", invalidateOnRefresh: true } });
            return;
          }

          let from, to;
          if (element.matches("h1,h2,h3,h4")) {
            from = { y: dir * 120, rotationX: dir * 75, skewY: 7, opacity: 0, transformPerspective: 900, transformOrigin: up ? "50% 0%" : "50% 100%" };
            to = { y: dir * -110, rotationX: dir * -60, skewY: -5, opacity: 0, transformPerspective: 900, transformOrigin: up ? "50% 100%" : "50% 0%" };
          } else if (element.matches(VISUAL_TARGETS)) {
            from = { scale: .55, rotation: dir * 10, opacity: 0, y: dir * 60 };
            to = { scale: .6, rotation: dir * -10, opacity: 0, y: dir * -60 };
          } else if (element.matches(".project-tags,.about-tags,.hero-tags,.project-card-top,.intro-meta,.contact-top,.contact-bottom,.panel-index,.art-index")) {
            from = { x: 140, opacity: 0, scale: .94 };
            to = { x: -160, opacity: 0, scale: .96 };
          } else if (element.matches("a,button")) {
            from = { scale: .5, y: dir * 40, opacity: 0 };
            to = { scale: .6, y: dir * -40, opacity: 0 };
          } else {
            from = { y: dir * 70, x: 40, opacity: 0, skewX: -4 };
            to = { y: dir * -55, x: -60, opacity: 0, skewX: 4 };
          }

          const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { ...span, trigger: element } });
          tl.fromTo(element, { ...from, immediateRender: false }, { y: 0, x: 0, rotationX: 0, rotation: 0, skewX: 0, skewY: 0, scale: 1, opacity: 1, duration: .26, ease: "power3.out" })
            .to(element, { duration: .46 })
            .to(element, { ...to, duration: .28, ease: "power2.in" });
        });

        // Transiciones cinematográficas de paneles desactivadas: provocaban la pantalla negra.

      }, viewport);

      const navigate = (event) => {
        const anchor = event.target.closest('a[href^="#"]');
        if (!anchor) return;
        const id = anchor.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        const panel = target.classList.contains("horizontal-panel") ? target : target.closest(".horizontal-panel");
        if (!panel) return;
        event.preventDefault();
        const maxX = Math.max(1, track.scrollWidth - window.innerWidth);
        const progress = Math.min(1, Math.max(0, panel.offsetLeft / maxX));
        const trigger = ScrollTrigger.getAll().find(item => item.trigger === viewport);
        if (trigger) {
          const top = trigger.start + progress * (trigger.end - trigger.start);
          if (window.__lenis) window.__lenis.scrollTo(top, { duration: 2, easing: (t) => 1 - Math.pow(1 - t, 4) });
          else window.scrollTo({ top, behavior: "smooth" });
        }
      };
      document.addEventListener("click", navigate);
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const timer = window.setTimeout(refresh, 250);
      return () => {
        document.removeEventListener("click", navigate);
        window.removeEventListener("load", refresh);
        window.clearTimeout(timer);
        stopLusion?.();
        context?.revert();
        stopSmooth?.();
        document.querySelector(".navigation")?.classList.remove("on-light");
        document.documentElement.classList.remove("app-ready");
      };
    } else if (!reduce && !desktop) {
      context = gsap.context(() => {
        const motionTargets = MOTION_TARGETS;
        const targets = gsap.utils.toArray(motionTargets).filter((element) => {
          if (element.closest(".navigation")) return false;
          return !element.parentElement?.closest(motionTargets);
        });

        targets.forEach((element, index) => {
          const bounds = element.getBoundingClientRect();
          const fromAbove = bounds.top + bounds.height / 2 < window.innerHeight * .5 || index % 2 === 0;
          const isVisual = element.matches(VISUAL_TARGETS);

          gsap.fromTo(element, {
            y: fromAbove ? -64 : 64,
            immediateRender: false,
            opacity: 0,
            scale: isVisual ? .95 : .99
          }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: isVisual ? 1.05 : .9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 91%",
              toggleActions: "play reverse play reverse"
            }
          });
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const timer = window.setTimeout(refresh, 250);
      return () => {
        window.removeEventListener("load", refresh);
        window.clearTimeout(timer);
        context?.revert();
        document.documentElement.classList.remove("app-ready");
      };
    }

    return () => {
      context?.revert();
      document.documentElement.classList.remove("app-ready");
    };
  }, [loadingDone]);

  return <>
    <a className="skip-link" href="#about">Saltar al contenido</a>
    {!loadingDone && <div className={`intro-loader alder-loader${loadingExit ? " is-exiting" : ""}`} role="dialog" aria-modal="true" aria-label="Introducción del portafolio">
      <div className="alder-loader-stage" aria-hidden="true">
        <div className="alder-loader-columns">
          {[0, 1, 2, 3].map((column) => (
            <div className="alder-loader-column" key={column}>
              {introTools.slice(column * 5, column * 5 + 5).map((tool, row) => {
                const index = column * 5 + row;
                return <IntroToolTile tool={tool} index={index} column={column} key={tool.id}/>;
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="alder-loader-lockup">
        <div className="alder-lockup-copy alder-lockup-copy--base" aria-hidden="true">
          <strong>GAQV</strong><span>DIGITAL EXPERIENCE · PORTFOLIO 2026</span>
        </div>
        <div className="alder-lockup-copy alder-lockup-copy--fill" aria-hidden="true">
          <strong>GAQV</strong><span>DIGITAL EXPERIENCE · PORTFOLIO 2026</span>
        </div>
        <span className="alder-loader-accessible">Gabriel Alejandro Quispe Vasquez · Portafolio 2026</span>
      </div>
      <button className="loader-skip alder-loader-skip" type="button" onClick={() => { setLoadingExit(true); setLoadingDone(true); }}>SALTAR INTRO <span aria-hidden="true">↗</span></button>
    </div>}
    <main className="site-shell" id="top">
    <ScrollProgress/>
    <Navigation language={language} labels={labels} onLanguageChange={() => setLanguage((v) => v === "es" ? "en" : "es")}/>
    <div className="horizontal-viewport">
      <div className="horizontal-track">
        <section className="horizontal-panel hero-panel" aria-label="Inicio">
          <HeroScene/>
        </section>

        <section className="horizontal-panel systems-transition" aria-label="Ingeniería, sistemas y automatización">
          <div className="systems-reveal" aria-hidden="true"><span className="systems-reveal-half systems-reveal-half--left"></span><span className="systems-reveal-half systems-reveal-half--right"></span><span className="systems-reveal-seam"></span></div>
          <div className="systems-transition-backdrop" aria-hidden="true">
            <div className="systems-orbit systems-orbit--one"></div>
            <div className="systems-orbit systems-orbit--two"></div>
            <div className="systems-grid"></div>
          </div>
          <div className="systems-transition-copy">
            <span className="systems-kicker">01 / SYSTEMS IN MOTION · GAQV</span>
            <h2>IDEAS INTO<br/><em>WORKING SYSTEMS.</em></h2>
            <p>Conectar procesos. Automatizar tareas. Dar sentido a los datos.</p>
            <div className="systems-terminal" aria-hidden="true">
              <div className="systems-terminal-top"><span></span><span></span><span></span><b>workflow.py</b></div>
              <div className="systems-terminal-code">
                <span><i>01</i><b>input</b> <em>→</em> SAP / TMS</span>
                <span><i>02</i><b>process</b> <em>→</em> Python automation</span>
                <span><i>03</i><b>transform</b> <em>→</em> structured data</span>
                <span><i>04</i><b>output</b> <em>→</em> decisions<span className="systems-cursor">_</span></span>
              </div>
            </div>
          </div>
          <div className="systems-architecture" aria-hidden="true">
            <div className="systems-architecture-label">LIVE SYSTEM MAP <span>● CONNECTED</span></div>
            <svg className="systems-map" viewBox="0 0 760 520" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="sysFlow" x1="80" y1="260" x2="680" y2="260" gradientUnits="userSpaceOnUse"><stop stopColor="#72F4E5" stopOpacity=".12"/><stop offset=".52" stopColor="#72F4E5"/><stop offset="1" stopColor="#C9F36A" stopOpacity=".7"/></linearGradient>
                <filter id="sysGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <path className="systems-wire systems-wire-main" d="M115 260H645" stroke="url(#sysFlow)" strokeWidth="2"/>
              <path className="systems-wire" d="M255 260V112H380V74M380 112H525V168M380 260V402H525V352M525 260V168M525 260H645" stroke="#72F4E5" strokeOpacity=".34" strokeWidth="1.5" strokeDasharray="5 9"/>
              <path className="systems-wire" d="M115 260V402H235V352M255 260V168H115" stroke="#72F4E5" strokeOpacity=".24" strokeWidth="1.5" strokeDasharray="4 8"/>
              <g className="systems-node systems-node--sap" transform="translate(48 214)"><rect width="134" height="92" rx="8" fill="#101E25" stroke="#72F4E5" strokeOpacity=".7"/><text x="18" y="31" fill="#72F4E5" fontSize="10" letterSpacing="2">01 / SOURCE</text><text x="18" y="59" fill="#F3F5EF" fontSize="22" fontWeight="600">SAP</text><text x="18" y="77" fill="#9BAEAA" fontSize="9">OPERATIONS DATA</text></g>
              <g className="systems-node systems-node--tms" transform="translate(188 214)"><rect width="134" height="92" rx="8" fill="#101E25" stroke="#72F4E5" strokeOpacity=".7"/><text x="18" y="31" fill="#72F4E5" fontSize="10" letterSpacing="2">02 / ROUTING</text><text x="18" y="59" fill="#F3F5EF" fontSize="22" fontWeight="600">TMS</text><text x="18" y="77" fill="#9BAEAA" fontSize="9">FLOW CONTROL</text></g>
              <g className="systems-node systems-node--python" transform="translate(368 214)"><rect width="150" height="92" rx="8" fill="#14251F" stroke="#C9F36A" strokeOpacity=".8"/><text x="18" y="31" fill="#C9F36A" fontSize="10" letterSpacing="2">03 / ENGINE</text><text x="18" y="59" fill="#F3F5EF" fontSize="22" fontWeight="600">PYTHON</text><text x="18" y="77" fill="#B3C2A9" fontSize="9">AUTOMATION</text></g>
              <g className="systems-node systems-node--data" transform="translate(568 214)"><rect width="144" height="92" rx="8" fill="#101E25" stroke="#72F4E5" strokeOpacity=".7"/><text x="18" y="31" fill="#72F4E5" fontSize="10" letterSpacing="2">04 / OUTPUT</text><text x="18" y="59" fill="#F3F5EF" fontSize="22" fontWeight="600">INSIGHTS</text><text x="18" y="77" fill="#9BAEAA" fontSize="9">DATA / DECISIONS</text></g>
              <g className="systems-satellite" transform="translate(318 32)"><rect width="124" height="48" rx="6" fill="#101E25" stroke="#72F4E5" strokeOpacity=".45"/><text x="15" y="20" fill="#9BAEAA" fontSize="8" letterSpacing="1.5">INTEGRATION</text><text x="15" y="36" fill="#F3F5EF" fontSize="12">API / CONNECT</text></g>
              <g className="systems-satellite" transform="translate(470 376)"><rect width="124" height="48" rx="6" fill="#101E25" stroke="#72F4E5" strokeOpacity=".45"/><text x="15" y="20" fill="#9BAEAA" fontSize="8" letterSpacing="1.5">ANALYTICS</text><text x="15" y="36" fill="#F3F5EF" fontSize="12">SQL / POWER BI</text></g>
              <g className="systems-satellite" transform="translate(172 376)"><rect width="124" height="48" rx="6" fill="#101E25" stroke="#72F4E5" strokeOpacity=".45"/><text x="15" y="20" fill="#9BAEAA" fontSize="8" letterSpacing="1.5">INTERACTION</text><text x="15" y="36" fill="#F3F5EF" fontSize="12">WEB / 3D</text></g>
              <circle className="systems-pulse" cx="115" cy="260" r="5" fill="#C9F36A" filter="url(#sysGlow)"/><circle className="systems-pulse systems-pulse--two" cx="115" cy="260" r="3" fill="#72F4E5"/>
              <circle cx="255" cy="260" r="4" fill="#72F4E5"/><circle cx="443" cy="260" r="4" fill="#C9F36A"/><circle cx="645" cy="260" r="4" fill="#72F4E5"/>
            </svg>
            <div className="systems-architecture-foot"><span>INPUT → PROCESS → OUTPUT</span><span>SYS.MAP / 001</span></div>
          </div>
          <span className="systems-transition-index">ENGINEERING · AUTOMATION · DATA</span>
        </section>

        <section className="horizontal-panel intro-band" id="about">
          <div className="ghost-word on-light" aria-hidden="true" data-from="30" data-to="-30">ABOUT</div>
          <VisualPanel type="about" className="about-visual"/>
          <div className="intro-meta reveal"><span>01 / A LITTLE ABOUT ME</span><span>LIMA, PERÚ · 2026</span></div>
          <div className="intro-layout">
            <h2 className="reveal">{labels.intro} <em>{labels.accent}</em></h2>
            <div className="intro-aside reveal">
              <span className="tiny-cross">✳</span>
              <p>Soy estudiante de Ingeniería de Sistemas en UPN y Planner TMS. Me muevo entre operaciones, automatización, desarrollo y creatividad digital.</p>
              <p>Me interesa entender problemas complejos y convertirlos en experiencias, sistemas y soluciones que tengan sentido.</p>
              <div className="about-tags"><span>OPERATIONS</span><span>AUTOMATION</span><span>DEVELOPMENT</span><span>DIGITAL CREATIVITY</span></div>
              <div className="portfolio-stats">
                <div><strong>{projects.length.toString().padStart(2,"0")}</strong><span>{language === "es" ? "Proyectos" : "Projects"}</span></div>
                <div><strong>{capabilities.length.toString().padStart(2,"0")}</strong><span>{language === "es" ? "Áreas" : "Focus areas"}</span></div>
                <div><strong>{new Set(projects.flatMap((p)=>p.tags)).size.toString().padStart(2,"0")}</strong><span>{language === "es" ? "Tecnologías" : "Technologies"}</span></div>
              </div>
              <div className="journey-block" aria-label="Formación y experiencia">
                <span className="journey-label">FORMACIÓN & EXPERIENCIA</span>
                <article className="journey-item"><i aria-hidden="true"/><div><strong>Ingeniería de Sistemas</strong><span>Universidad Privada del Norte · En formación</span></div></article>
                <article className="journey-item"><i aria-hidden="true"/><div><strong>Operaciones y tecnología</strong><span>Planner TMS · Procesos, coordinación y mejora operativa</span></div></article>
              </div>
              <a href="#work" className="text-link">CONOCE LO QUE CONSTRUYO <span>↘</span></a>
            </div>
          </div>
          <span className="panel-index">01 — 04</span>
        </section>

        <section className="horizontal-panel work-section" id="work">
          <div className="ghost-word on-dark" aria-hidden="true" data-from="4" data-to="-40">SELECTED WORK</div>
          <div className="section-heading reveal">
            <div><span className="section-kicker">02 / SELECTED WORK</span><h2 className="mask-title">{labels.work}<br/><em>{labels.workAccent}</em></h2></div>
            <p>Una selección de proyectos donde la ingeniería, el diseño y la curiosidad se convierten en algo tangible.</p>
          </div>
          <div className="project-filters" role="group" aria-label={language === "es" ? "Filtrar proyectos" : "Filter projects"}>
            {[["ALL",labels.all],["AUTOMATION",labels.automation],["3D",labels.threeD],["WEB",labels.web],["DATA",labels.data]].map(([key,label])=><button key={key} type="button" className={projectFilter===key?"is-active":""} aria-pressed={projectFilter===key} onClick={()=>setProjectFilter(key)}>{label}</button>)}
          </div>
          <WorksWheel key={projectFilter} items={filteredProjects} onSelect={setActiveProject} label={language === "es" ? "Obras '26" : "Selected work"} />
          <div className="work-footnote"><span>FOUR EXPERIMENTS. ONE CURIOSITY.</span><span>KEEP MOVING →</span></div>
          <span className="panel-index">02 — 04</span>
        </section>

        <section className="horizontal-panel capabilities-section" id="capabilities">
          <div className="ghost-word on-light" aria-hidden="true" data-from="30" data-to="-30">CRAFT</div>
          <div className="capabilities-heading reveal"><span className="section-kicker">03 / WHAT I DO</span><h2 className="mask-title">Different tools.<br/><em>One mindset.</em></h2><VisualPanel type="capabilities" className="capabilities-visual"/></div>
          {capabilities.map((item,index)=><article className="capability-row" key={item.id}>
            <div className="capability-number">{item.id}</div>
            <div className="capability-copy"><span>{item.title}</span><h3>{item.headline}</h3><p>{item.copy}</p><small>{item.stack}</small></div>
            <div className={`capability-graphic capability-graphic-${index+1}`} aria-hidden="true">
              <CapabilityGraphic index={index}/>
            </div>
          </article>)}
          <div className="skills-overview">
            <div><span className="skills-kicker">TOOLKIT / 001</span><h3>{labels.toolkit}<br/><em>{labels.toolkitAccent}</em></h3><p>Herramientas aplicadas en proyectos, automatizaciones y experiencias digitales.</p></div>
            <div className="skills-groups">
              <div><span>DESARROLLO</span><p><b>Python</b><b>JavaScript</b><b>React</b><b>Three.js</b><b>HTML</b><b>CSS</b><b>C# · en formación</b></p></div>
              <div><span>DATOS & OPERACIONES</span><p><b>SQL</b><b>Power BI</b><b>Excel</b><b>SAP S/4HANA</b><b>UNIGIS TMS</b></p></div>
              <div><span>FLUJO DE TRABAJO</span><p><b>Git</b><b>GitHub</b><b>Automatización</b><b>UI / UX</b></p></div>
            </div>
          </div>
          <section className="learning-notes">
            <div><span className="skills-kicker">FIELD NOTES / 003</span><h3>{labels.journal}</h3><p>{labels.journalIntro}</p></div>
            <div className="learning-note-grid">
              <article><span>01 / AUTOMATION</span><h4>{language === "es" ? "Automatizar antes de complicar" : "Automate before overcomplicating"}</h4><p>{language === "es" ? "Detectar tareas repetitivas y convertirlas en flujos más claros con Python y sistemas." : "Spot repetitive tasks and turn them into clearer workflows with Python and systems."}</p></article>
              <article><span>02 / INTERACTION</span><h4>{language === "es" ? "Diseñar una experiencia 3D útil" : "Designing a useful 3D experience"}</h4><p>{language === "es" ? "Pensar una experiencia interactiva desde su objetivo de aprendizaje." : "Design an interactive experience around its learning goal."}</p></article>
              <article><span>03 / DATA</span><h4>{language === "es" ? "De registros a decisiones" : "From records to decisions"}</h4><p>{language === "es" ? "Ordenar datos, modelarlos y convertirlos en indicadores comprensibles." : "Organize data, model it and turn it into understandable indicators."}</p></article>
            </div>
          </section>
          <span className="panel-index">03 — 04</span>
        </section>

        <footer className="horizontal-panel contact-section" id="contact">
          <div className="ghost-word on-light" aria-hidden="true" data-from="34" data-to="-20">HELLO</div>
          <VisualPanel type="contact" className="contact-visual"/>
          <div className="contact-top"><span>04 / OPEN FOR WHAT'S NEXT</span><span>LET'S MAKE SOMETHING MATTER.</span></div>
          <h2 className="reveal">Have an idea?<br/><em>Let's build it.</em></h2>
          <p className="contact-lead reveal">Cuéntame qué estás imaginando y lo convertimos en algo que funcione.</p>
          <section className="github-showcase" aria-labelledby="github-showcase-title">
            <div className="github-showcase-heading">
              <span>GITHUB / LIVE REPOSITORIES</span>
              <h3 id="github-showcase-title">{language === "es" ? "También puedes explorar lo que estoy construyendo." : "Explore what I am building."}</h3>
            </div>
            {githubStatus === "loading" && <p className="github-state" aria-live="polite">{language === "es" ? "Consultando proyectos públicos…" : "Loading public projects…"}</p>}
            {githubStatus === "unavailable" && <p className="github-state">{language === "es" ? "No se pudieron cargar los repositorios ahora mismo." : "Repositories could not be loaded right now."}</p>}
            {githubRepos.length > 0 && <div className="github-repo-grid">
              {githubRepos.map((repo) => <a className="github-repo-card" href={repo.html_url} target="_blank" rel="noopener noreferrer" key={repo.id}>
                <span className="github-repo-top"><b>{repo.language || "PROJECT"}</b><span>↗</span></span>
                <strong>{repo.name.replace(/[-_]/g, " ")}</strong>
                <p>{repo.description || (language === "es" ? "Repositorio público de desarrollo." : "Public development repository.")}</p>
                <span className="github-repo-meta">★ {repo.stargazers_count} <i>·</i> {language === "es" ? "Actualizado" : "Updated"} {new Date(repo.updated_at).toLocaleDateString(language === "es" ? "es-PE" : "en-US", { day: "2-digit", month: "short", year: "numeric" })}</span>
              </a>)}
            </div>}
            <a className="github-all-link" href="https://github.com/Alejandro-QV?tab=repositories" target="_blank" rel="noopener noreferrer">{language === "es" ? "VER TODOS LOS REPOSITORIOS" : "VIEW ALL REPOSITORIES"} ↗</a>
          </section>
          <div className="contact-bottom">
            <a className="contact-main-link" href="https://github.com/Alejandro-QV" target="_blank" rel="noopener noreferrer" aria-label="Abrir perfil de GitHub de Alejandro">EXPLORE MY GITHUB <span>↗</span></a>
            <div><a href="https://github.com/Alejandro-QV/Portafolio" target="_blank" rel="noopener noreferrer">PORTFOLIO REPOSITORY ↗</a><span>DESIGNED & BUILT BY ALEJANDRO QV · 2026</span></div>
          </div>
          <span className="panel-index">04 — 04</span>
        </footer>
      </div>
    </div>
  </main>
    <ProjectModal project={activeProject} onClose={() => setActiveProject(null)}/>
  </>;
}
