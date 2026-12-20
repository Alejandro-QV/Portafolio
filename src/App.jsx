import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { AgentBuildIntro } from "./components/AgentBuildIntro.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { SectionDots } from "./components/SectionDots.jsx";
import { VisualPanel, ProjectVisual } from "./components/VisualSystems.jsx";
import { CapabilityGraphic } from "./components/CapabilityGraphics.jsx";
import { WorksWheel } from "./components/WorksWheel.jsx";
import { SectionAgentMotion } from "./components/SectionAgentMotion.jsx";

// Modo "pila": cada sección ocupa una pantalla y un gesto de scroll lleva a la siguiente con transición 3D.
// Se activa en pantallas medianas/grandes (con "reducir movimiento" la transición es un simple fundido);
// en pantallas pequeñas hay flujo vertical normal.
const STACK_QUERY = "(min-width: 900px) and (min-height: 560px)";
const LIGHT_PANELS = ".intro-band,.capabilities-section,.toolkit-section,.contact-section";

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

  // Si la portada fallara (WebGL, fuentes, etc.) el sitio nunca queda bloqueado.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoadingDone(true), 15000);
    return () => window.clearTimeout(timer);
  }, []);

  // ---------------------------------------------------------------------------
  // Controlador de secciones (modo pila).
  // Un gesto (rueda, trackpad, deslizar, teclado, menú o puntos) = una sección completa,
  // con su transición 3D. El scroll nativo del documento queda desactivado en este modo,
  // así que nada puede "atascarse": todo pasa por goTo().
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!loadingDone) return;
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.body.style.overflow = "";

    const root = document.documentElement;
    const track = document.querySelector(".horizontal-track");
    if (!track) return;
    const panels = [...track.children].filter((el) => el.matches(".horizontal-panel"));
    const last = panels.length - 1;
    const nav = () => document.querySelector(".navigation");
    const emit = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));
    const modalOpen = () => !!document.querySelector(".project-modal-backdrop");
    root.classList.add("app-ready");

    let index = 0;          // sección actual (persiste si cambia el tamaño de la ventana)
    let animating = false;
    let tl = null;

    // Marca el panel activo (agentes con cursores, color del menú).
    let active = null;
    const setTone = (panel) => nav()?.classList.toggle("on-light", !!panel?.matches(LIGHT_PANELS));
    const activate = (panel) => {
      if (panel === active) return;
      active?.classList.remove("is-agent-active");
      active = panel;
      active?.classList.add("is-agent-active");
      setTone(panel);
      emit("portfolio:active-panel", { panel });
    };

    // Garantía anti-cortes: si el contenido de una pantalla excede su alto, se reduce solo lo necesario.
    const fit = () => {
      panels.forEach((panel) => {
        const inner = panel.querySelector(":scope > .panel-fit");
        if (!inner) return;
        inner.style.zoom = "";
        if (!root.classList.contains("stack-mode")) return;
        inner.style.justifyContent = "flex-start";
        const needed = inner.scrollHeight, available = inner.clientHeight;
        inner.style.justifyContent = "";
        if (needed > available + 1) inner.style.zoom = Math.max(.45, (available / needed) * .97).toFixed(3);
      });
    };

    const mm = gsap.matchMedia();

    mm.add(STACK_QUERY, () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.classList.add("stack-mode");
      root.classList.toggle("stack-reduced", reduced);
      const fitOf = (panel) => panel.querySelector(":scope > .panel-fit");
      const kidsOf = (panel) => [...(fitOf(panel)?.children || [])];

      // Estado de reposo: solo la sección actual es visible, sin transformaciones residuales.
      const settle = (i) => {
        panels.forEach((panel, k) => {
          panel.classList.remove("is-entering", "is-leaving", "from-bottom", "from-top");
          panel.classList.toggle("is-hidden", k !== i);
          panel.classList.toggle("is-current", k === i);
          gsap.set(panel, { clearProps: "transform,opacity,--dim" });
          panel.style.zIndex = k === i ? "2" : "0";
          const inner = fitOf(panel);
          if (inner) gsap.set(inner, { clearProps: "opacity" });
          const kids = kidsOf(panel), ghosts = panel.querySelectorAll(":scope > .ghost-word");
          if (kids.length) gsap.set(kids, { clearProps: "transform" });
          if (ghosts.length) gsap.set(ghosts, { clearProps: "transform" });
        });
      };

      const goTo = (target) => {
        const to = Math.max(0, Math.min(last, target));
        if (animating || to === index) return false;
        const from = index, dir = to > from ? 1 : -1;
        const out = panels[from], inn = panels[to];
        animating = true;
        index = to;

        // Se detiene la animación de cursores de la sección que se va y se oculta lo de la que llega
        // (los cursores la construirán al terminar el movimiento, con la geometría ya final).
        activate(null);
        emit("portfolio:prepare-panel", { panel: inn });
        emit("portfolio:section", { index: to, from });

        panels.forEach((p) => { if (p !== out && p !== inn) p.classList.add("is-hidden"); });
        inn.classList.remove("is-hidden");
        out.classList.remove("is-current");
        out.classList.add("is-leaving");
        inn.classList.add("is-entering", dir > 0 ? "from-bottom" : "from-top");
        gsap.set(out, { zIndex: 2 });
        gsap.set(inn, { zIndex: 3 });

        const innFit = fitOf(inn);
        const kids = kidsOf(inn);
        const ghosts = inn.querySelectorAll(":scope > .ghost-word");
        const finish = () => {
          animating = false;
          tl = null;
          settle(to);
          emit("portfolio:progress", { progress: to / last });
          activate(inn);
        };

        if (reduced) {
          tl = gsap.timeline({ onComplete: finish, defaults: { ease: "power1.out" } });
          tl.fromTo(inn, { opacity: 0 }, { opacity: 1, duration: .4 }, 0)
            .add(() => setTone(inn), .2);
          return true;
        }

        const D = 1.25;
        tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: finish,
          onUpdate: () => emit("portfolio:progress", { progress: (from + (to - from) * tl.progress()) / last })
        });
        // Sale: se hunde en profundidad, se inclina y se oscurece.
        tl.fromTo(out,
          { yPercent: 0, z: 0, scale: 1, rotateX: 0, "--dim": 0, transformOrigin: "50% 50%" },
          { yPercent: -dir * 16, z: -320, scale: .9, rotateX: dir * 7, "--dim": .72, duration: D }, 0);
        // Entra: llega por el borde, inclinada hacia atrás, y se endereza al asentarse.
        tl.fromTo(inn,
          { yPercent: dir * 100, z: 0, scale: 1, rotateX: -dir * 14, transformOrigin: dir > 0 ? "50% 0%" : "50% 100%" },
          { yPercent: 0, rotateX: 0, duration: D, ease: "power4.inOut" }, 0);
        // Contenido: cada bloque sube con perspectiva propia, escalonado.
        if (innFit) tl.fromTo(innFit, { opacity: 0 }, { opacity: 1, duration: .55, ease: "power2.out" }, D * .38);
        if (kids.length) {
          tl.fromTo(kids,
            { y: dir * 70, z: -140, rotateX: -dir * 16, transformPerspective: 1100, transformOrigin: "50% 100%" },
            { y: 0, z: 0, rotateX: 0, duration: .95, stagger: .085, ease: "expo.out" }, D * .34);
        }
        if (ghosts.length) tl.fromTo(ghosts, { x: dir * 120 }, { x: 0, duration: D * 1.1, ease: "power3.out" }, 0);
        tl.add(() => setTone(inn), D * .5);
        return true;
      };

      settle(index);
      activate(panels[index]);
      emit("portfolio:section", { index, from: index });
      emit("portfolio:progress", { progress: index / last });

      // ----- Entradas de usuario -----
      let lastT = 0, lastAbs = 0;
      const onWheel = (event) => {
        if (event.ctrlKey || event.defaultPrevented) return;                    // zoom del navegador / gesto ya atendido
        if (modalOpen() || event.target.closest?.("[data-lenis-prevent]")) return;
        event.preventDefault();                                                  // el documento nunca se desplaza en este modo
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
        const dy = (Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX) * unit;
        const now = performance.now(), gap = now - lastT, abs = Math.abs(dy);
        lastT = now;
        if (animating) { lastAbs = abs; return; }
        // La inercia del trackpad prolonga la rueda ~1 s: solo cuenta un gesto nuevo
        // (pausa previa) o una sacudida más fuerte que la cola anterior.
        const fresh = gap > 110 || abs > lastAbs * 1.35 + 6;
        lastAbs = abs;
        if (abs < 4 || !fresh) return;
        goTo(index + (dy > 0 ? 1 : -1));
      };
      let touchY = null, touchX = null;
      const onTouchStart = (event) => { touchY = event.touches[0].clientY; touchX = event.touches[0].clientX; };
      const onTouchMove = (event) => { if (!modalOpen() && !event.target.closest?.("[data-lenis-prevent]")) event.preventDefault(); };
      const onTouchEnd = (event) => {
        if (touchY === null || modalOpen()) return;
        const dy = touchY - event.changedTouches[0].clientY, dx = touchX - event.changedTouches[0].clientX;
        touchY = touchX = null;
        if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)) goTo(index + (dy > 0 ? 1 : -1));
      };
      const onKey = (event) => {
        if (modalOpen() || event.altKey || event.ctrlKey || event.metaKey) return;
        const el = event.target;
        if (el.closest?.("input,textarea,select,[contenteditable=true]")) return;
        const key = event.key;
        const interactive = !!el.closest?.("button,a[href],[role=region][tabindex]");
        let to = null;
        if (key === "ArrowDown" || key === "PageDown" || (key === " " && !event.shiftKey && !interactive)) to = index + 1;
        else if (key === "ArrowUp" || key === "PageUp" || (key === " " && event.shiftKey && !interactive)) to = index - 1;
        else if (key === "Home") to = 0;
        else if (key === "End") to = last;
        if (to === null) return;
        event.preventDefault();
        goTo(to);
      };
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd, { passive: true });
      window.addEventListener("keydown", onKey);

      // Menú y puntos laterales
      const onGoto = (event) => goTo(event.detail.index);
      window.addEventListener("portfolio:goto", onGoto);
      const onAnchor = (event) => {
        const anchor = event.target.closest?.('a[href^="#"]');
        if (!anchor) return;
        const id = anchor.getAttribute("href").slice(1);
        const panel = id === "top" ? panels[0] : document.getElementById(id)?.closest(".horizontal-panel");
        if (!panel) return;
        event.preventDefault();
        goTo(panels.indexOf(panel));
      };
      document.addEventListener("click", onAnchor);

      // Medidas: al cargar fuentes, al cambiar el tamaño y cuando llega contenido nuevo (GitHub, idioma, filtros).
      fit();
      let frame = 0, resizeTimer = 0;
      const refit = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };
      const mutations = new MutationObserver(refit);
      panels.forEach((panel) => { const inner = fitOf(panel); if (inner) mutations.observe(inner, { childList: true, subtree: true, characterData: true }); });
      const onResize = () => { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(fit, 120); };
      window.addEventListener("resize", onResize);
      document.fonts?.ready.then(fit);
      const lateFit = window.setTimeout(fit, 400);

      return () => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("portfolio:goto", onGoto);
        document.removeEventListener("click", onAnchor);
        window.removeEventListener("resize", onResize);
        window.clearTimeout(resizeTimer); window.clearTimeout(lateFit);
        mutations.disconnect();
        cancelAnimationFrame(frame);
        tl?.kill(); tl = null; animating = false;
        root.classList.remove("stack-mode", "stack-reduced");
        panels.forEach((panel) => {
          panel.classList.remove("is-hidden", "is-current", "is-entering", "is-leaving", "from-bottom", "from-top");
          gsap.set(panel, { clearProps: "all" });
          const inner = fitOf(panel);
          if (inner) { inner.style.zoom = ""; gsap.set(inner, { clearProps: "opacity,transform" }); }
          const kids = kidsOf(panel);
          if (kids.length) gsap.set(kids, { clearProps: "transform" });
        });
      };
    });

    // Flujo vertical normal (pantallas pequeñas): scroll nativo, sin recortes ni fijaciones.
    mm.add(`not all and ${STACK_QUERY}`, () => {
      root.classList.add("flow-mode");
      const onScroll = () => {
        const probe = window.innerHeight * .35;
        activate(panels.find((panel) => { const r = panel.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; }) || panels[0]);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => { window.removeEventListener("scroll", onScroll); root.classList.remove("flow-mode"); };
    });

    return () => {
      mm.revert();
      active?.classList.remove("is-agent-active");
      nav()?.classList.remove("on-light");
      root.classList.remove("app-ready", "stack-mode", "flow-mode", "stack-reduced");
    };
  }, [loadingDone]);

  return <>
    <a className="skip-link" href="#about">Saltar al contenido</a>
    <main className="site-shell" id="top">
    <ScrollProgress/>
    <SectionDots/>
    <Navigation language={language} labels={labels} onLanguageChange={() => setLanguage((v) => v === "es" ? "en" : "es")}/>
    <div className="stack-scroller">
    <div className="horizontal-viewport">
      <div className="horizontal-track">
        <section className="horizontal-panel agent-intro-panel" aria-label="Portada del portafolio">
          <AgentBuildIntro onComplete={() => setLoadingDone(true)} />
        </section>
        <section className="horizontal-panel systems-transition" aria-label="Ingeniería, sistemas y automatización">
          <SectionAgentMotion/>
          <div className="systems-transition-backdrop" aria-hidden="true">
            <div className="systems-orbit systems-orbit--one"></div>
            <div className="systems-orbit systems-orbit--two"></div>
            <div className="systems-grid"></div>
          </div>
          <div className="panel-fit systems-fit">
          <div className="systems-transition-copy">
            <span className="systems-kicker">00 / SYSTEMS IN MOTION · GAQV</span>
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
                <linearGradient id="sysFlow" x1="80" y1="260" x2="680" y2="260" gradientUnits="userSpaceOnUse"><stop stopColor="#F4AE72" stopOpacity=".12"/><stop offset=".52" stopColor="#F4AE72"/><stop offset="1" stopColor="#F3806A" stopOpacity=".7"/></linearGradient>
                <filter id="sysGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <path className="systems-wire systems-wire-main" d="M115 260H645" stroke="url(#sysFlow)" strokeWidth="2"/>
              <path className="systems-wire" d="M255 260V112H380V74M380 112H525V168M380 260V402H525V352M525 260V168M525 260H645" stroke="#F4AE72" strokeOpacity=".34" strokeWidth="1.5" strokeDasharray="5 9"/>
              <path className="systems-wire" d="M115 260V402H235V352M255 260V168H115" stroke="#F4AE72" strokeOpacity=".24" strokeWidth="1.5" strokeDasharray="4 8"/>
              <g className="systems-node systems-node--sap" transform="translate(48 214)"><rect width="134" height="92" rx="8" fill="#221B13" stroke="#F4AE72" strokeOpacity=".7"/><text x="18" y="31" fill="#F4AE72" fontSize="10" letterSpacing="2">01 / SOURCE</text><text x="18" y="59" fill="#F9F3EB" fontSize="22" fontWeight="600">SAP</text><text x="18" y="77" fill="#B1A498" fontSize="9">OPERATIONS DATA</text></g>
              <g className="systems-node systems-node--tms" transform="translate(188 214)"><rect width="134" height="92" rx="8" fill="#221B13" stroke="#F4AE72" strokeOpacity=".7"/><text x="18" y="31" fill="#F4AE72" fontSize="10" letterSpacing="2">02 / ROUTING</text><text x="18" y="59" fill="#F9F3EB" fontSize="22" fontWeight="600">TMS</text><text x="18" y="77" fill="#B1A498" fontSize="9">FLOW CONTROL</text></g>
              <g className="systems-node systems-node--python" transform="translate(368 214)"><rect width="150" height="92" rx="8" fill="#251B14" stroke="#F3806A" strokeOpacity=".8"/><text x="18" y="31" fill="#F3806A" fontSize="10" letterSpacing="2">03 / ENGINE</text><text x="18" y="59" fill="#F9F3EB" fontSize="22" fontWeight="600">PYTHON</text><text x="18" y="77" fill="#C0B5AB" fontSize="9">AUTOMATION</text></g>
              <g className="systems-node systems-node--data" transform="translate(568 214)"><rect width="144" height="92" rx="8" fill="#221B13" stroke="#F4AE72" strokeOpacity=".7"/><text x="18" y="31" fill="#F4AE72" fontSize="10" letterSpacing="2">04 / OUTPUT</text><text x="18" y="59" fill="#F9F3EB" fontSize="22" fontWeight="600">INSIGHTS</text><text x="18" y="77" fill="#B1A498" fontSize="9">DATA / DECISIONS</text></g>
              <g className="systems-satellite" transform="translate(318 32)"><rect width="124" height="48" rx="6" fill="#221B13" stroke="#F4AE72" strokeOpacity=".45"/><text x="15" y="20" fill="#B1A498" fontSize="8" letterSpacing="1.5">INTEGRATION</text><text x="15" y="36" fill="#F9F3EB" fontSize="12">API / CONNECT</text></g>
              <g className="systems-satellite" transform="translate(470 376)"><rect width="124" height="48" rx="6" fill="#221B13" stroke="#F4AE72" strokeOpacity=".45"/><text x="15" y="20" fill="#B1A498" fontSize="8" letterSpacing="1.5">ANALYTICS</text><text x="15" y="36" fill="#F9F3EB" fontSize="12">SQL / POWER BI</text></g>
              <g className="systems-satellite" transform="translate(172 376)"><rect width="124" height="48" rx="6" fill="#221B13" stroke="#F4AE72" strokeOpacity=".45"/><text x="15" y="20" fill="#B1A498" fontSize="8" letterSpacing="1.5">INTERACTION</text><text x="15" y="36" fill="#F9F3EB" fontSize="12">WEB / 3D</text></g>
              <circle className="systems-pulse" cx="115" cy="260" r="5" fill="#F3806A" filter="url(#sysGlow)"/><circle className="systems-pulse systems-pulse--two" cx="115" cy="260" r="3" fill="#F4AE72"/>
              <circle cx="255" cy="260" r="4" fill="#F4AE72"/><circle cx="443" cy="260" r="4" fill="#F3806A"/><circle cx="645" cy="260" r="4" fill="#F4AE72"/>
            </svg>
            <div className="systems-architecture-foot"><span>INPUT → PROCESS → OUTPUT</span><span>SYS.MAP / 001</span></div>
          </div>
          <span className="systems-transition-index">ENGINEERING · AUTOMATION · DATA</span>
          </div>
        </section>

        <section className="horizontal-panel intro-band" id="about">
          <SectionAgentMotion/>
          <div className="ghost-word on-light" aria-hidden="true" data-from="30" data-to="-30">ABOUT</div>
          <VisualPanel type="about" className="about-visual"/>
          <div className="panel-fit about-fit">
            <div className="intro-meta reveal"><span>01 / A LITTLE ABOUT ME</span><span>LIMA, PERÚ · 2026</span></div>
            <div className="intro-layout">
              <h2 className="reveal">{labels.intro} <em>{labels.accent}</em></h2>
              <div className="intro-aside reveal">
                <p>Soy estudiante de Ingeniería de Sistemas en UPN y Planner TMS. Me muevo entre operaciones, automatización, desarrollo y creatividad digital.</p>
                <p>Me interesa entender problemas complejos y convertirlos en experiencias, sistemas y soluciones que tengan sentido.</p>
                <div className="about-tags"><span>OPERATIONS</span><span>AUTOMATION</span><span>DEVELOPMENT</span><span>DIGITAL CREATIVITY</span></div>
                <a href="#work" className="text-link">CONOCE LO QUE CONSTRUYO <span>↘</span></a>
              </div>
            </div>
            <div className="intro-foot">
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
            </div>
          </div>
          <span className="panel-index">01 — 05</span>
        </section>

        <section className="horizontal-panel work-section" id="work">
          <SectionAgentMotion/>
          <div className="ghost-word on-dark" aria-hidden="true" data-from="4" data-to="-40">SELECTED WORK</div>
          <div className="panel-fit work-fit">
          <div className="section-heading reveal">
            <div><span className="section-kicker">02 / SELECTED WORK</span><h2 className="mask-title agent-controlled">{labels.work}<br/><em>{labels.workAccent}</em></h2></div>
            <p>Una selección de proyectos donde la ingeniería, el diseño y la curiosidad se convierten en algo tangible.</p>
          </div>
          <div className="project-filters" role="group" aria-label={language === "es" ? "Filtrar proyectos" : "Filter projects"}>
            {[["ALL",labels.all],["AUTOMATION",labels.automation],["3D",labels.threeD],["WEB",labels.web],["DATA",labels.data]].map(([key,label])=><button key={key} type="button" className={projectFilter===key?"is-active":""} aria-pressed={projectFilter===key} onClick={()=>setProjectFilter(key)}>{label}</button>)}
          </div>
          <WorksWheel key={projectFilter} items={filteredProjects} onSelect={setActiveProject} label={language === "es" ? "Obras '26" : "Selected work"} />
          <div className="work-footnote"><span>EIGHT EXPERIMENTS. ONE CURIOSITY.</span><span>KEEP MOVING →</span></div>
          </div>
          <span className="panel-index">02 — 05</span>
        </section>

        <section className="horizontal-panel capabilities-section" id="capabilities">
          <SectionAgentMotion/>
          <div className="ghost-word on-light" aria-hidden="true" data-from="30" data-to="-30">CRAFT</div>
          <div className="panel-fit capabilities-fit">
          <div className="capabilities-heading reveal"><span className="section-kicker">03 / WHAT I DO</span><h2 className="mask-title agent-controlled">Different tools.<br/><em>One mindset.</em></h2><VisualPanel type="capabilities" className="capabilities-visual"/></div>
          <div className="capability-grid">
          {capabilities.map((item,index)=><article className="capability-row" key={item.id}>
            <div className="capability-number">{item.id}</div>
            <div className="capability-copy"><span>{item.title}</span><h3>{item.headline}</h3><p>{item.copy}</p><small>{item.stack}</small></div>
            <div className={`capability-graphic capability-graphic-${index+1}`} aria-hidden="true">
              <CapabilityGraphic index={index}/>
            </div>
          </article>)}
          </div>
          </div>
          <span className="panel-index">03 — 05</span>
        </section>

        <section className="horizontal-panel toolkit-section" id="toolkit" aria-label="Herramientas y notas de aprendizaje">
          <SectionAgentMotion/>
          <div className="ghost-word on-light" aria-hidden="true" data-from="30" data-to="-30">TOOLKIT</div>
          <div className="panel-fit toolkit-fit">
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
          </div>
          <span className="panel-index">04 — 05</span>
        </section>

        <footer className="horizontal-panel contact-section" id="contact">
          <SectionAgentMotion/>
          <div className="ghost-word on-light" aria-hidden="true" data-from="34" data-to="-20">HELLO</div>
          <VisualPanel type="contact" className="contact-visual"/>
          <div className="panel-fit contact-fit">
          <div className="contact-top"><span>05 / OPEN FOR WHAT'S NEXT</span><span>LET'S MAKE SOMETHING MATTER.</span></div>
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
          </div>
          <span className="panel-index">05 — 05</span>
        </footer>
      </div>
          </div>
    </div>
  </main>
    <ProjectModal project={activeProject} onClose={() => setActiveProject(null)}/>
  </>;
}
