import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { HeroScene } from "./scenes/HeroScene.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { VisualPanel, ProjectVisual } from "./components/VisualSystems.jsx";
import { CapabilityGraphic } from "./components/CapabilityGraphics.jsx";
import { createSmoothScroll, initLusion } from "./animations/lusion.js";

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
  const [loadingProgress, setLoadingProgress] = useState(0);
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
    document.body.style.overflow = "hidden";
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 250 : 850;
    let frame;
    let exitTimer;
    let finishTimer;
    let progress = 0;
    let previousFrame = 0;

    const tick = (now) => {
      if (!previousFrame) previousFrame = now;
      const elapsed = Math.min(now - previousFrame, 32);
      previousFrame = now;

      progress = Math.min(100, progress + (elapsed / duration) * 100);
      setLoadingProgress(progress);

      if (progress < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setLoadingProgress(100);
        exitTimer = window.setTimeout(() => setLoadingExit(true), 200);
        finishTimer = window.setTimeout(() => setLoadingDone(true), 1320);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!loadingDone) return;
    document.body.style.overflow = "";
    window.__lenis?.start();
    const shell = document.querySelector(".site-shell");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const contentItems = gsap.utils.toArray(".hero-content > *");
    const hudItems = gsap.utils.toArray(".hero-index, .hero-hud");

    if (reduce) {
      shell?.classList.add("intro-sequence-active");
      gsap.set([...contentItems, ...hudItems], { clearProps: "all" });
      return;
    }

    gsap.set(contentItems, {
      y: (index) => index % 2 === 0 ? -54 : 54,
      opacity: 0,
      filter: "blur(9px)",
      scale: (index) => index === 1 ? .97 : 1
    });
    gsap.set(hudItems, {
      y: (index) => index % 2 === 0 ? 28 : -28,
      opacity: 0,
      filter: "blur(7px)"
    });

    shell?.classList.add("intro-sequence-active");

    // Letras del nombre entrando una a una (se revierte al terminar para dejar el DOM original).
    let split;
    try { split = new SplitText(".hero-name span", { type: "chars", charsClass: "hero-char" }); } catch { split = null; }

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        gsap.set([...contentItems, ...hudItems], { clearProps: "transform,filter,opacity" });
        split?.revert();
      }
    });

    contentItems.forEach((element, index) => {
      timeline.to(element, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        duration: index === 1 ? .82 : .62
      }, index === 0 ? 0 : "-=.34");
    });

    hudItems.forEach((element, index) => {
      timeline.to(element, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: .48
      }, "-=.28");
    });

    if (split?.chars?.length) {
      timeline.from(split.chars, { yPercent: 70, rotationX: -80, opacity: 0, transformOrigin: "50% 100%", ease: "expo.out", duration: 1.05, stagger: { each: .026, from: "start" } }, .25);
    }
    timeline.from(".hero-tags span", { y: 18, opacity: 0, scale: .88, duration: .6, ease: "back.out(2)", stagger: .07 }, "-=.7");

    return () => {
      timeline.kill();
      split?.revert();
      shell?.classList.remove("intro-sequence-active");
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
    document.documentElement.classList.add("app-ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 801px)").matches;
    const viewport = document.querySelector(".horizontal-viewport");
    const track = document.querySelector(".horizontal-track");
    let context;
    let stopSmooth, stopLusion;

    if (!reduce && desktop && viewport && track) {
      stopSmooth = createSmoothScroll();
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

        stopLusion = initLusion(horizontalTween);

        const motionTargets = MOTION_TARGETS;
        const targets = gsap.utils.toArray(motionTargets).filter((element) => {
          if (element.closest(".navigation") || element.matches(".mask-title")) return false;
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
            gsap.fromTo(element, { y: dir * 90, opacity: 0, scale: .92, rotation: dir * 2.5 }, { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.2, ease: "power4.out", clearProps: "transform", scrollTrigger: { trigger: element, containerAnimation: horizontalTween, start: "left 88%", toggleActions: "play reverse play reverse", invalidateOnRefresh: true } });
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
          tl.fromTo(element, from, { y: 0, x: 0, rotationX: 0, rotation: 0, skewX: 0, skewY: 0, scale: 1, opacity: 1, duration: .26, ease: "power3.out" })
            .to(element, { duration: .46 })
            .to(element, { ...to, duration: .28, ease: "power2.in" });
        });

        gsap.utils.toArray(".horizontal-panel").forEach((panel, index, panels) => {
          if (index === 0) return;

          const effect = "diagonal";
          panel.dataset.transition = effect;

          if (effect === "diagonal") {
            // Técnica Moto Scroll: la posición del scroll selecciona un fotograma.
            // Aquí los fotogramas se dibujan en canvas para conservar la identidad visual del portafolio.
            const canvas = document.createElement("canvas");
            canvas.className = "transition-frame-sequence";
            canvas.setAttribute("aria-hidden", "true");
            panel.appendChild(canvas);

            const ctx = canvas.getContext("2d", { alpha: true });
            const FRAME_COUNT = 151;
            let frameWidth = 0;
            let frameHeight = 0;
            let currentFrame = -1;
            let lastProgress = 0;

            const drawFrame = (frame = 0) => {
              if (!ctx || !frameWidth || !frameHeight || frame === currentFrame) return;
              currentFrame = frame;
              const progress = frame / (FRAME_COUNT - 1);
              const intensity = Math.sin(progress * Math.PI);
              const cx = frameWidth * 0.5;
              const cy = frameHeight * 0.5;
              const unit = Math.min(frameWidth, frameHeight);
              ctx.clearRect(0, 0, frameWidth, frameHeight);
              if (intensity < 0.012) return;

              ctx.save();
              ctx.globalCompositeOperation = "lighter";

              const glow = ctx.createRadialGradient(cx, cy, unit * 0.015, cx, cy, unit * (0.68 + progress * 0.16));
              glow.addColorStop(0, `rgba(114,244,229,${0.15 * intensity})`);
              glow.addColorStop(0.34, `rgba(75,156,255,${0.10 * intensity})`);
              glow.addColorStop(0.72, `rgba(157,131,255,${0.055 * intensity})`);
              glow.addColorStop(1, "rgba(5,10,19,0)");
              ctx.fillStyle = glow;
              ctx.fillRect(0, 0, frameWidth, frameHeight);

              // Anillos y arcos: cada scroll position equivale a un frame de la secuencia.
              for (let i = 0; i < 7; i++) {
                const radius = unit * (0.08 + progress * 0.48 + i * 0.047);
                const start = progress * Math.PI * 2 + i * 0.72;
                const sweep = Math.PI * (0.52 + (i % 3) * 0.18);
                ctx.beginPath();
                ctx.arc(cx, cy, radius, start, start + sweep);
                ctx.strokeStyle = i % 3 === 0
                  ? `rgba(114,244,229,${0.56 * intensity})`
                  : i % 3 === 1
                    ? `rgba(75,156,255,${0.43 * intensity})`
                    : `rgba(157,131,255,${0.38 * intensity})`;
                ctx.lineWidth = i % 2 ? 1.1 : 1.8;
                ctx.stroke();
              }

              // Partículas deterministas para que el mismo frame siempre sea idéntico.
              for (let i = 0; i < 84; i++) {
                const angle = i * 2.399963 + progress * (i % 2 ? 2.8 : -2.1);
                const orbit = unit * (0.12 + ((i * 37) % 100) / 100 * (0.2 + progress * 0.42));
                const x = cx + Math.cos(angle) * orbit;
                const y = cy + Math.sin(angle) * orbit * 0.62;
                const size = 0.7 + (i % 4) * 0.42;
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = i % 4 === 0
                  ? `rgba(210,245,255,${0.78 * intensity})`
                  : `rgba(114,244,229,${0.48 * intensity})`;
                ctx.fill();
              }

              ctx.restore();
            };

            const resizeCanvas = () => {
              const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
              frameWidth = panel.clientWidth;
              frameHeight = panel.clientHeight;
              canvas.width = Math.max(1, Math.round(frameWidth * dpr));
              canvas.height = Math.max(1, Math.round(frameHeight * dpr));
              ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
              currentFrame = -1;
              drawFrame(Math.min(FRAME_COUNT - 1, Math.floor(lastProgress * (FRAME_COUNT - 1))));
            };

            resizeCanvas();
            gsap.fromTo(canvas, { opacity: 1 }, {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "left center",
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  lastProgress = self.progress;
                  const frame = Math.min(FRAME_COUNT - 1, Math.floor(lastProgress * (FRAME_COUNT - 1)));
                  drawFrame(frame);
                },
                onRefresh: resizeCanvas
              }
            });
          }

            // Se conserva la transición diagonal original y se combina con los fotogramas.
            const layer = document.createElement("div");
            layer.className = "transition-diagonal";
            layer.setAttribute("aria-hidden", "true");
            layer.innerHTML = '<i class="transition-diagonal-edge"></i><i class="transition-diagonal-glow"></i>';
            panel.appendChild(layer);

            gsap.fromTo(layer, {
              xPercent: -105,
              skewX: -14,
              opacity: 1
            }, {
              xPercent: 105,
              skewX: -14,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "left center",
                scrub: true,
                invalidateOnRefresh: true
              }
            });
            gsap.fromTo(panel, {
              clipPath: "inset(0 0 0 10%)"
            }, {
              clipPath: "inset(0 0 0 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "left center",
                scrub: true,
                invalidateOnRefresh: true
              }
            });

          if (effect === "shatter") {
            const layer = document.createElement("div");
            layer.className = "transition-shards";
            layer.setAttribute("aria-hidden", "true");
            const columns = 8;
            const rows = 5;
            const shards = [];

            for (let y = 0; y < rows; y++) {
              for (let x = 0; x < columns; x++) {
                const shard = document.createElement("i");
                shard.style.setProperty("--shard-x", `${x * 100 / columns}%`);
                shard.style.setProperty("--shard-y", `${y * 100 / rows}%`);
                shard.style.setProperty("--shard-w", `${100 / columns + .25}%`);
                shard.style.setProperty("--shard-h", `${100 / rows + .25}%`);
                shard.style.setProperty("--shard-tone", (x + y) % 4 === 0 ? "rgba(114,244,229,.22)" : (x + y) % 3 === 0 ? "rgba(157,131,255,.17)" : "rgba(210,235,255,.10)");
                layer.appendChild(shard);
                shards.push(shard);
              }
            }

            panel.appendChild(layer);
            const scatter = shards.map((_, i) => ({
              x: ((i * 37) % 2 ? 1 : -1) * (70 + (i * 29) % 220),
              y: ((i * 19) % 2 ? 1 : -1) * (50 + (i * 17) % 170),
              rotation: ((i * 13) % 2 ? 1 : -1) * (25 + (i * 11) % 100)
            }));

            gsap.fromTo(shards, {
              x: (i) => scatter[i].x,
              y: (i) => scatter[i].y,
              rotation: (i) => scatter[i].rotation,
              rotationY: (i) => scatter[i].rotation * 1.3,
              scale: .18,
              opacity: .95
            }, {
              x: 0, y: 0, rotation: 0, rotationY: 0, scale: 1, opacity: 0,
              rotationY: (i) => scatter[i].rotation * 1.3,
              stagger: { amount: .5, grid: [rows, columns], from: "center" },
              ease: "expo.out",
              duration: 1,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 96%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true
              }
            });

            gsap.fromTo(shards, {
              x: 0, y: 0, rotation: 0, scale: 1, opacity: 0
            }, {
              x: (i) => scatter[i].x * .82,
              y: (i) => scatter[i].y * .82,
              rotation: (i) => scatter[i].rotation,
              scale: .16,
              opacity: .95,
              stagger: { amount: .42, grid: [rows, columns], from: "edges" },
              ease: "power3.in",
              duration: .85,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "right 62%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true
              }
            });
          }

          if (effect === "glitch") {
            const layer = document.createElement("div");
            layer.className = "transition-glitch";
            layer.setAttribute("aria-hidden", "true");
            const bands = [];

            for (let i = 0; i < 9; i++) {
              const band = document.createElement("i");
              band.style.top = `${i * 11.2}%`;
              band.style.height = `${5 + (i % 3) * 2}%`;
              band.style.setProperty("--band-shift", `${(i % 2 ? 1 : -1) * (45 + i * 17)}px`);
              bands.push(band);
              layer.appendChild(band);
            }

            panel.appendChild(layer);
            gsap.fromTo(bands, {
              x: (i) => (i % 2 ? 1 : -1) * (180 + i * 22),
              opacity: .9
            }, {
              x: 0, opacity: 0,
              stagger: .03,
              ease: "steps(7)",
              duration: .7,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 96%",
                toggleActions: "play none none reverse"
              }
            });
            gsap.fromTo(panel, {
              skewX: 2,
              x: 24
            }, {
              skewX: 0,
              x: 0,
              ease: "steps(5)",
              duration: .6,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 96%",
                toggleActions: "play none none reverse"
              }
            });
          }

          if (effect === "portal") {
            const ring = document.createElement("div");
            ring.className = "transition-ring";
            ring.setAttribute("aria-hidden", "true");
            panel.appendChild(ring);
            gsap.fromTo(ring, { scale: .02, opacity: .95 }, {
              scale: 22, opacity: 0, ease: "power2.out", duration: 1,
              scrollTrigger: { trigger: panel, containerAnimation: horizontalTween, start: "left 96%", toggleActions: "play none none reverse", invalidateOnRefresh: true }
            });
            gsap.fromTo(panel, {
              clipPath: "circle(0% at 52% 50%)",
              opacity: .35,
              scale: .94
            }, {
              clipPath: "circle(155% at 52% 50%)",
              opacity: 1,
              scale: 1,
              ease: "power2.out",
              duration: 1,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 96%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true
              }
            });

            gsap.to(panel, {
              clipPath: "circle(0% at 48% 50%)",
              opacity: .35,
              scale: .94,
              ease: "power2.in",
              duration: .85,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "right 62%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true
              }
            });
          }

          if (index < panels.length - 1 && effect === "shatter") {
            gsap.fromTo(panel, {
              rotationY: -5,
              rotationZ: -.45,
              scale: .98,
              transformOrigin: "right center",
              z: -55
            }, {
              rotationY: -10,
              rotationZ: -1,
              scale: .94,
              z: -130,
              opacity: .7,
              ease: "power2.inOut",
              duration: .8,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "right 65%",
                toggleActions: "play none none reverse"
              }
            });
          }
        });

        gsap.utils.toArray(".horizontal-panel").forEach((panel) => {
          if (panel.dataset.transition === "portal") return;
          const edge = document.createElement("div");
          edge.className = "panel-fold-light";
          edge.setAttribute("aria-hidden", "true");
          panel.appendChild(edge);
          gsap.fromTo(edge, { opacity: 0, scaleX: .1 }, {
            opacity: .72, scaleX: 1, duration: .65, ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontalTween,
              start: "left 92%",
              toggleActions: "play none none reverse"
            }
          });
        });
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
    {!loadingDone && <div className={`intro-loader${loadingExit ? " is-exiting" : ""}`} aria-label="Cargando experiencia" aria-live="polite">
      <div className="loader-topline"><span>GAQV / DIGITAL EXPERIENCE</span><span>PORTFOLIO · 2026</span></div>
      <div className="loader-field" aria-hidden="true">
        <i className="loader-beam loader-beam-a" />
        <i className="loader-beam loader-beam-b" />
        <i className="loader-node loader-node-a" />
        <i className="loader-node loader-node-b" />
        <i className="loader-node loader-node-c" />
      </div>
      <div className="loader-center">
        <div className="loader-orbit loader-orbit-a" />
        <div className="loader-orbit loader-orbit-b" />
        <span className="loader-kicker">PREPARANDO EL UNIVERSO</span>
        <div className="loader-number"><span>{String(Math.floor(loadingProgress)).padStart(2, "0")}</span><i>%</i></div>
        <div className="loader-track"><span style={{ width: `${loadingProgress}%` }} /></div>
        <div className="loader-status">{loadingProgress < 32 ? "INICIALIZANDO SISTEMAS" : loadingProgress < 68 ? "CONECTANDO IDEAS" : loadingProgress < 100 ? "CONSTRUYENDO EXPERIENCIA" : "EXPERIENCIA LISTA"}</div>
        <button className="loader-skip" type="button" onClick={() => { setLoadingExit(true); setLoadingDone(true); }}>SALTAR INTRO ↗</button>
      </div>
      <div className="loader-bottomline"><span>CODE · DATA · EXPERIENCE</span><span>DESIGNED TO EXPLORE</span></div>
    </div>}
    <main className="site-shell" id="top">
    <ScrollProgress/>
    <Navigation language={language} labels={labels} onLanguageChange={() => setLanguage((v) => v === "es" ? "en" : "es")}/>
    <div className="horizontal-viewport">
      <div className="horizontal-track">
        <section className="horizontal-panel hero-panel" aria-label="Inicio">
          <HeroScene/>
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
          <div className="project-grid">{filteredProjects.map(project=><ProjectCard key={project.number} project={project} onOpen={setActiveProject}/>)}</div>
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
