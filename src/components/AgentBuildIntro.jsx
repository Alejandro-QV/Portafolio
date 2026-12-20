import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import "../styles/agent-build-intro.css";

// CONFIGURACIÓN: cambia aquí los tiempos, colores, semilla y reparto de módulos.
const DURACION_TOTAL = 5.2;
const NUM_AGENTES = 5;
const SEMILLA = 241219;
const COLORES = ["#38bdf8", "#f8fafc", "#a78bfa", "#2dd4bf", "#ff8066"];
const AGENTES = [
  { name: "Layout", modules: ["nav"] },
  { name: "Copy", modules: ["hero"] },
  { name: "Estilos", modules: ["about"] },
  { name: "Datos", modules: ["services"] },
  { name: "Motion", modules: ["chart"] },
];
const MODULOS = [
  { id: "nav", label: "Navigation", dimension: "Navigation", className: "agent-final-nav" },
  { id: "hero", label: "Hero", dimension: "Hero", className: "agent-final-hero" },
  { id: "about", label: "About", dimension: "About", className: "agent-final-about" },
  { id: "services", label: "Services", dimension: "Services", className: "agent-final-services" },
  { id: "chart", label: "Data", dimension: "Chart", className: "agent-final-chart" },
];

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function rectRelativeTo(element, parent) {
  const rect = element.getBoundingClientRect();
  const base = parent.getBoundingClientRect();
  return { x: rect.left - base.left, y: rect.top - base.top, width: rect.width, height: rect.height };
}

// Crea los ghosts fuera del layout final. El diseño real ya está montado en CSS Grid,
// pero permanece invisible mientras los agentes trabajan sobre sus copias visuales.
function createGhosts(root, mobile) {
  const canvas = root.querySelector(".agent-intro__canvas");
  const layout = root.querySelector(".agent-layout");
  const random = seededRandom(SEMILLA);
  const ghostLayer = root.querySelector(".agent-ghost-layer");
  const modules = MODULOS.filter((module) => !(mobile && module.id === "chart"));
  const targets = {};

  modules.forEach((module, index) => {
    const real = layout.querySelector('[data-module="' + module.id + '"]');
    const target = rectRelativeTo(real, canvas);
    targets[module.id] = { ...target, element: real };
    const startWidth = Math.max(110, target.width * (0.48 + random() * 0.30));
    const startHeight = Math.max(66, target.height * (0.52 + random() * 0.34));
    const maxX = Math.max(0, canvas.clientWidth - startWidth);
    const maxY = Math.max(0, canvas.clientHeight - startHeight);
    let x = random() * maxX;
    let y = random() * maxY;
    // Evita que un ghost tape por completo el punto de llegada de otro.
    if (Math.abs(x - target.x) < 55 && Math.abs(y - target.y) < 55) {
      x = Math.max(0, Math.min(maxX, x + (index % 2 ? 110 : -110)));
      y = Math.max(0, Math.min(maxY, y + (index % 2 ? -70 : 70)));
    }
    const rotation = -6 + random() * 12;
    const ghost = document.createElement("div");
    ghost.className = "agent-ghost";
    ghost.dataset.ghost = module.id;
    ghost.innerHTML = `
      <span class="agent-ghost__label">${module.dimension} · ${Math.round(startWidth)}×${Math.round(startHeight)}</span>
      <span class="agent-ghost__corner agent-ghost__corner--tl"></span>
      <span class="agent-ghost__corner agent-ghost__corner--tm"></span>
      <span class="agent-ghost__corner agent-ghost__corner--tr"></span>
      <span class="agent-ghost__corner agent-ghost__corner--ml"></span>
      <span class="agent-ghost__corner agent-ghost__corner--mr"></span>
      <span class="agent-ghost__corner agent-ghost__corner--bl"></span>
      <span class="agent-ghost__corner agent-ghost__corner--bm"></span>
      <span class="agent-ghost__corner agent-ghost__corner--br"></span>
      <span class="agent-ghost__wire"></span>`;
    ghostLayer.appendChild(ghost);
    gsap.set(ghost, { x, y, width: startWidth, height: startHeight, rotation, autoAlpha: 1 });
    gsap.set(real, { autoAlpha: 0 });
    targets[module.id] = { ...target, element: real, ghost, start: { x, y, width: startWidth, height: startHeight, rotation } };
  });
  return targets;
}

// Crea los cursores con una etiqueta persistente y un estado de acción.
function createAgents(root, mobile) {
  const layer = root.querySelector(".agent-agent-layer");
  const modules = AGENTES.slice(0, mobile ? 3 : NUM_AGENTES);
  const count = root.querySelector(".agent-active-count");
  const cursorsPerModule = 4;
  const total = modules.length * cursorsPerModule;
  if (count) count.textContent = total + " ACTIVE";
  return modules.map((agent, moduleIndex) => {
    const team = Array.from({ length: cursorsPerModule }, (_, memberIndex) => {
      const cursor = document.createElement("div");
      cursor.className = "agent-cursor";
      cursor.style.setProperty("--agent-color", COLORES[moduleIndex]);
      cursor.innerHTML = `
        <svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 1 21 17 12 18 8 28Z" fill="currentColor" stroke="#071018" stroke-width="1.2"/></svg>
        <span class="agent-cursor__tag">${agent.name} · 0${memberIndex + 1}</span>`;
      layer.appendChild(cursor);
      gsap.set(cursor, { autoAlpha: 0 });
      return { element: cursor, memberIndex };
    });
    return { ...agent, element: team[0].element, team, color: COLORES[moduleIndex], index: moduleIndex };
  });
}

// Dibuja guías de alineación respecto a los slots finales.
// En móvil se desactivan para evitar ruido visual en un viewport estrecho.
function showGuides(root, ghostRect, targets, enabled) {
  const svg = root.querySelector(".agent-guides");
  if (!enabled) { svg.innerHTML = ""; return; }
  const canvas = root.querySelector(".agent-intro__canvas");
  const others = Object.values(targets).filter((target) => target.ghost && target.ghost.dataset.ghost !== ghostRect.id);
  const lines = [];
  const xEdges = [ghostRect.x, ghostRect.x + ghostRect.width, ghostRect.x + ghostRect.width / 2];
  const yEdges = [ghostRect.y, ghostRect.y + ghostRect.height, ghostRect.y + ghostRect.height / 2];
  others.forEach((target) => {
    const tx = [target.x, target.x + target.width, target.x + target.width / 2];
    const ty = [target.y, target.y + target.height, target.y + target.height / 2];
    xEdges.forEach((x, i) => tx.forEach((otherX, j) => {
      const delta = Math.abs(x - otherX);
      if (delta < 6) {
        const y1 = Math.min(ghostRect.y, target.y) - 18;
        const y2 = Math.max(ghostRect.y + ghostRect.height, target.y + target.height) + 18;
        lines.push(`<line x1="${otherX}" y1="${y1}" x2="${otherX}" y2="${y2}" class="${i === 2 || j === 2 ? "guide-cyan" : "guide-magenta"}"/>`);
      }
    }));
    yEdges.forEach((y, i) => ty.forEach((otherY, j) => {
      const delta = Math.abs(y - otherY);
      if (delta < 6) {
        const x1 = Math.min(ghostRect.x, target.x) - 18;
        const x2 = Math.max(ghostRect.x + ghostRect.width, target.x + target.width) + 18;
        lines.push(`<line x1="${x1}" y1="${otherY}" x2="${x2}" y2="${otherY}" class="${i === 2 || j === 2 ? "guide-cyan" : "guide-magenta"}"/>`);
      }
    }));
  });
  svg.setAttribute("viewBox", `0 0 ${canvas.clientWidth} ${canvas.clientHeight}`);
  svg.innerHTML = lines.join("");
  gsap.killTweensOf(svg);
  gsap.fromTo(svg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08, overwrite: true });
  gsap.to(svg, { autoAlpha: 0, duration: 0.18, delay: 0.4, overwrite: true });
}

// Timeline de un módulo: aproximar, agarrar, arrastrar, redimensionar, snap y soltar.
// El cursor se calcula en onUpdate a partir del ghost, nunca tiene un tween de viaje separado.
function buildModuleSequence(root, master, agent, target, startAt, duration, mobile) {
  const ghost = target.ghost;
  const cursor = agent.element;
  const label = cursor.querySelector(".agent-cursor__tag");
  const canvas = root.querySelector(".agent-intro__canvas");
  const start = target.start;
  const end = { x: target.x, y: target.y, width: target.width, height: target.height, rotation: 0 };
  const grab = { x: Math.min(start.width * 0.22, 42), y: Math.min(start.height * 0.25, 30) };
  const dragState = { progress: 0, resize: 0 };
  const tl = gsap.timeline();
  const phase = (name) => tl.addLabel(name);
  // Cada cursor se ancla a una esquina del ghost. Las coordenadas siempre
  // son relativas al canvas y se recalculan con el tamaño/posición actuales.
  const updateTeamCursors = (x, y, width, height, action) => {
    const inset = 3;
    const points = [
      [x + inset, y + inset],
      [x + width - inset, y + inset],
      [x + inset, y + height - inset],
      [x + width - inset, y + height - inset],
    ];
    agent.team.forEach((member, index) => {
      const [pointX, pointY] = points[index];
      gsap.set(member.element, {
        x: pointX - 2,
        y: pointY - 1,
        autoAlpha: 1,
      });
      const memberLabel = member.element.querySelector(".agent-cursor__tag");
      if (memberLabel) {
        memberLabel.textContent = action
          ? agent.name + " · " + ["01", "02", "03", "04"][index] + " " + action
          : agent.name + " · 0" + (index + 1);
      }
    });
  };
  const updateDrag = () => {
    const p = dragState.progress;
    const x = gsap.utils.interpolate(start.x, end.x, p);
    const y = gsap.utils.interpolate(start.y, end.y, p);
    const inertia = Math.sin(p * Math.PI * 2) * (1 - p) * (agent.index % 2 ? -1.8 : 1.8);
    const w = gsap.utils.interpolate(start.width, end.width, p);
    const h = gsap.utils.interpolate(start.height, end.height, p);
    gsap.set(ghost, { x, y, width: w, height: h, rotation: gsap.utils.interpolate(start.rotation, inertia, p) });
    updateTeamCursors(x, y, w, h, "moviendo…");
    ghost.querySelector(".agent-ghost__label").textContent = `${target.dimension} · ${Math.round(w)}×${Math.round(h)}`;
    ghost.style.setProperty("--drag-shadow", 12 + p * 22 + "px");
    if (!mobile) showGuides(root, { id: target.id, x, y, width: w, height: h }, targetsFromRoot, true);
  };
  const targetsFromRoot = root.__agentTargets || {};
  const resizeStart = { x: end.x + start.width, y: end.y + start.height };
  const resizeEnd = { x: end.x + end.width, y: end.y + end.height };

  phase("approach");
  const approachX = start.x + grab.x;
  const approachY = start.y + grab.y;
  const spawnX = agent.index % 2 ? canvas.clientWidth - 34 : 24;
  const spawnY = 38 + (agent.index % 3) * 42;
  const approach = { t: 0 };
  const approachPoints = [
    [start.x + 3, start.y + 3],
    [start.x + start.width - 3, start.y + 3],
    [start.x + 3, start.y + start.height - 3],
    [start.x + start.width - 3, start.y + start.height - 3],
  ];
  const approachOrigins = [
    [spawnX, spawnY],
    [canvas.clientWidth - spawnX - 18, spawnY + 54],
    [spawnX + 26, canvas.clientHeight - 70],
    [canvas.clientWidth - spawnX - 18, canvas.clientHeight - 112],
  ];
  agent.team.forEach((member, index) => {
    const [originX, originY] = approachOrigins[index];
    gsap.set(member.element, { autoAlpha: 1, x: originX, y: originY });
  });
  tl.to(approach, {
    t: 1, duration: duration * 0.18, ease: "power3.inOut",
    onUpdate: () => {
      const t = approach.t, u = 1 - t;
      agent.team.forEach((member, index) => {
        const [originX, originY] = approachOrigins[index];
        const [destX, destY] = approachPoints[index];
        const bend = index % 2 ? -38 : 38;
        const controlX = (originX + destX) / 2 + bend;
        const controlY = Math.min(originY, destY) - 44;
        const x = u * u * originX + 2 * u * t * controlX + t * t * destX - 2;
        const y = u * u * originY + 2 * u * t * controlY + t * t * destY - 1;
        gsap.set(member.element, { x, y, autoAlpha: 1 });
        const memberLabel = member.element.querySelector(".agent-cursor__tag");
        if (memberLabel) memberLabel.textContent = agent.name + " · 0" + (index + 1) + " acercándose";
      });
    },
  });
  phase("grab");
  tl.add(() => {
    ghost.classList.add("is-grabbed");
    label.textContent = "moviendo…";
  });
  tl.to(agent.team.map((member) => member.element), { scale: 0.9, duration: 0.1, ease: "power2.out" });
  phase("drag");
  tl.to(dragState, {
    progress: 1, duration: duration * 0.43, ease: "power3.inOut",
    onUpdate: updateDrag,
  });
  phase("resize");
  tl.add(() => { label.textContent = "redimensionando…"; });
  const resizeProgress = { value: 0 };
  tl.to(resizeProgress, {
    value: 1, duration: duration * 0.22, ease: "power2.inOut",
    onUpdate: () => {
      const p = resizeProgress.value;
      const w = gsap.utils.interpolate(end.width * 0.88, end.width, p);
      const h = gsap.utils.interpolate(end.height * 0.90, end.height, p);
      gsap.set(ghost, { width: w, height: h, rotation: gsap.utils.interpolate(1.4, 0, p) });
      const x = end.x, y = end.y;
      updateTeamCursors(x, y, w, h, "redimensionando…");
      ghost.querySelector(".agent-ghost__label").textContent = `${target.dimension} · ${Math.round(w)}×${Math.round(h)}`;
      if (!mobile) showGuides(root, { id: target.id, x, y, width: w, height: h }, targetsFromRoot, true);
    },
  });
  phase("snap");
  tl.add(() => { label.textContent = "alineando…"; });
  tl.to(ghost, {
    x: end.x, y: end.y, width: end.width, height: end.height, rotation: 0,
    duration: duration * 0.12, ease: "elastic.out(1, 0.7)",
    onUpdate: () => updateTeamCursors(end.x, end.y, end.width, end.height, "alineando…"),
  });
  // Error humano deliberado: Layout deja la navegación 3 px baja, lo detecta y la corrige.
  if (target.id === "nav" && !mobile) {
    phase("misalignment");
    tl.add(() => { label.textContent = "ajuste fino…"; });
    tl.to(ghost, { y: end.y + 3, duration: 0.12, ease: "power2.out" })
      .to(ghost, { y: end.y, duration: 0.2, ease: "elastic.out(1, 0.7)" });
  }
  phase("release");
  tl.add(() => {
    ghost.classList.remove("is-grabbed");
    ghost.classList.add("is-snapped");
    if (!mobile) showGuides(root, { id: target.id, ...end }, targetsFromRoot, true);
    gsap.to(ghost, { autoAlpha: 0, duration: 0.28, ease: "power2.out" });
    gsap.to(target.element, { autoAlpha: 1, duration: 0.34, ease: "power2.out" });
    gsap.fromTo(target.element.querySelector(".agent-final-content"),
      { autoAlpha: 0, y: 12, filter: "blur(5px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.48, ease: "power3.out", delay: 0.04 });
    label.textContent = agent.name;
  });
  tl.to(agent.team.map((member) => member.element), { scale: 1.08, duration: 0.12, ease: "back.out(3)" })
    .to(agent.team.map((member) => member.element), { scale: 1, autoAlpha: 0, duration: 0.24, ease: "power2.in" });
  master.add(tl, startAt);
  return tl;
}

function buildAgentTimeline(root, progressRef) {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const master = gsap.timeline({
    onUpdate: () => {
      if (progressRef.current) progressRef.current.textContent = Math.round(master.progress() * 100) + "%";
      const fill = root.querySelector(".agent-status-track i");
      if (fill) gsap.set(fill, { scaleX: master.progress() });
    },
  });
  const targets = createGhosts(root, mobile);
  root.__agentTargets = targets;
  const agents = createAgents(root, mobile);
  const offsets = [0, 0.22, 0.55, 0.88, 1.18];
  const durations = [2.55, 2.85, 2.35, 2.75, 2.45];
  agents.forEach((agent, index) => {
    const moduleId = agent.modules[0];
    const target = targets[moduleId];
    if (!target) return;
    target.id = moduleId;
    buildModuleSequence(root, master, agent, target, offsets[index], durations[index], mobile);
  });

  master.addLabel("agents-finished", DURACION_TOTAL - 0.2);
  master.to(root, {
    autoAlpha: 0, duration: 0.2, ease: "power1.out",
    onComplete: () => root.dispatchEvent(new CustomEvent("agent-intro-complete")),
  }, DURACION_TOTAL - 0.2);
  return master;
}

function revealContent(root) {
  root.querySelectorAll(".agent-final-module").forEach((module) => {
    gsap.set(module, { autoAlpha: 1 });
    const content = module.querySelector(".agent-final-content");
    if (content) {
      content.classList.add("is-revealed");
      gsap.set(content, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "transform" });
    }
  });
}

export function AgentBuildIntro({ onComplete }) {
  const rootRef = useRef(null);
  const timelineRef = useRef(null);
  const progressRef = useRef(null);
  const replayRef = useRef(null);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  const finish = useCallback(() => {
    const root = rootRef.current;
    if (root) {
      timelineRef.current?.progress(1).pause();
      revealContent(root);
    }
    completeRef.current?.();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { finish(); return; }
    const play = () => {
      timelineRef.current?.kill();
      root.querySelector(".agent-ghost-layer").innerHTML = "";
      root.querySelector(".agent-agent-layer").innerHTML = "";
      root.querySelector(".agent-guides").innerHTML = "";
      root.style.opacity = "1";
      root.querySelectorAll(".agent-final-module").forEach((module) => gsap.set(module, { autoAlpha: 0 }));
      root.querySelectorAll(".agent-final-content").forEach((content) => gsap.set(content, { autoAlpha: 0, y: 12, filter: "blur(5px)" }));
      if (progressRef.current) progressRef.current.textContent = "0%";
      timelineRef.current = buildAgentTimeline(root, progressRef);
    };
    play();
    replayRef.current = play;
    return () => {
      timelineRef.current?.kill();
      gsap.killTweensOf(root.querySelectorAll("*"));
      delete root.__agentTargets;
    };
  }, [finish]);

  return (
    <div className="agent-intro" ref={rootRef} aria-label="Veinte cursores colaboran para construir los módulos del portafolio">
      <div className="agent-intro__ambient" />
      <div className="agent-intro__canvas">
        <div className="agent-intro__eyebrow">GAQV / LIVE LAYOUT SESSION <span>COLLABORATIVE DESIGN</span></div>
        <div className="agent-layout">
          <section className="agent-final-module agent-final-nav" data-module="nav">
            <div className="agent-final-content"><b>GAQV<span>.</span></b><nav><span>SOBRE MÍ</span><span>PROYECTOS</span><span>ESPECIALIDADES</span><span>CONTACTO</span></nav><button>HABLEMOS ↗</button></div>
          </section>
          <section className="agent-final-module agent-final-hero" data-module="hero">
            <div className="agent-final-content"><small>INGENIERÍA DE SISTEMAS / PLANNER TMS / 2026</small><h1>GABRIEL ALEJANDRO<br/><em>QUISPE VASQUEZ.</em></h1><p>AUTOMATIZACIÓN · DESARROLLO · CREATIVIDAD DIGITAL</p></div>
          </section>
          <section className="agent-final-module agent-final-about" data-module="about">
            <div className="agent-final-content"><small>01 / SOBRE MI ENFOQUE</small><p>La tecnología como lenguaje. Sistemas, automatización y experiencias digitales construidas con intención.</p></div>
          </section>
          <section className="agent-final-module agent-final-services" data-module="services">
            <div className="agent-final-content">{["AUTOMATION","DIGITAL CRAFT","DATA SYSTEMS"].map((name,index)=><article key={name}><small>0{index+1}</small><b>{name}</b><span>{["Python / SAP / TMS","React / Three.js","SQL / Power BI"][index]}</span></article>)}</div>
          </section>
          <section className="agent-final-module agent-final-chart" data-module="chart">
            <div className="agent-final-content"><small>PROCESS / SYSTEMS</small><b>OPERATIONAL SIGNALS</b><div className="agent-final-bars">{[38,68,52,86,74,100,63,91].map((height,index)=><i key={index} style={{"--bar-height":height+"%"}}/>)}</div><span>INPUT → PROCESS → OUTPUT</span></div>
          </section>
        </div>
        <div className="agent-ghost-layer" />
        <svg className="agent-guides" aria-hidden="true" />
        <div className="agent-agent-layer" />
        <div className="agent-intro__status"><span className="agent-live-dot"/><b>AGENTS: <span className="agent-active-count">5 ACTIVE</span></b><span className="agent-status-track"><i/></span><strong ref={progressRef}>0%</strong></div>
        <button className="agent-replay" type="button" onClick={() => replayRef.current?.()}>↻ REPLAY</button>
        <button className="agent-skip" type="button" onClick={finish}>SKIP INTRO ↗</button>
      </div>
    </div>
  );
}
