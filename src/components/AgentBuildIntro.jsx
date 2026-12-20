import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import "../styles/agent-build-intro.css";

gsap.registerPlugin(Flip);

// AJUSTES RÁPIDOS: colores, textos y duración total.
const CONFIG = {
  total: 9,
  wireframeEnd: 4,
  accent: "#ff4d2e",
  cyan: "#38bdf8",
  agents: [
    { name: "Layout", color: "#38bdf8", target: 0 },
    { name: "Copy", color: "#ffffff", target: 1 },
    { name: "Estilos", color: "#7dd3fc", target: 2 },
    { name: "Datos", color: "#a5f3fc", target: 3 },
    { name: "Motion", color: "#ff8b73", target: 4 },
  ],
};

const MODULES = [
  { id: "nav", label: "Navigation", className: "agent-module--nav" },
  { id: "hero", label: "Heading", className: "agent-module--hero" },
  { id: "copy", label: "Paragraph", className: "agent-module--copy" },
  { id: "cards", label: "Cards", className: "agent-module--cards" },
  { id: "chart", label: "Chart", className: "agent-module--chart" },
];

function createWireframe(root, timeline) {
  const modules = [...root.querySelectorAll(".agent-module")];
  gsap.set(modules, { autoAlpha: 1 });
  modules.forEach((module, index) => {
    const path = module.querySelector(".agent-outline");
    const length = path?.getTotalLength?.() || 900;
    if (path) {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      timeline.to(path, {
        strokeDashoffset: 0,
        duration: 0.82 + index * 0.08,
        ease: "power2.inOut",
      }, index * 0.12);
    }
    timeline.fromTo(module, { scale: 0.985, opacity: 0 }, {
      scale: 1, opacity: 1, duration: 0.55, ease: "power3.out",
    }, index * 0.1);
  });
  timeline.to(root.querySelectorAll(".agent-module__fill"), {
    opacity: 1, duration: 0.45, stagger: 0.09,
  }, 0.65);
}

function createAgents(root, timeline) {
  const agents = [...root.querySelectorAll(".agent-cursor")];
  const targets = [...root.querySelectorAll(".agent-module")];
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const activeAgents = mobile ? agents.slice(0, 3) : agents;

  activeAgents.forEach((cursor, index) => {
    const target = targets[CONFIG.agents[index].target];
    const mobileTargets = [
      [-window.innerWidth * 0.02, -window.innerHeight * 0.34],
      [-window.innerWidth * 0.22, -window.innerHeight * 0.10],
      [window.innerWidth * 0.24, -window.innerHeight * 0.06],
    ];
    const desktopTargets = [
      [0, -window.innerHeight * 0.34],
      [-window.innerWidth * 0.22, -window.innerHeight * 0.10],
      [window.innerWidth * 0.24, -window.innerHeight * 0.08],
      [-window.innerWidth * 0.20, window.innerHeight * 0.22],
      [window.innerWidth * 0.24, window.innerHeight * 0.20],
    ];
    const [endX, endY] = (mobile ? mobileTargets : desktopTargets)[index];
    const curve = {
      p0: { x: 0, y: 0 },
      p1: { x: endX * 0.22 + (index - 2) * 34, y: endY * 0.08 - 46 },
      p2: { x: endX * 0.78 - (index - 2) * 22, y: endY * 0.88 + 38 },
      p3: { x: endX, y: endY },
    };
    const progress = { value: 0 };
    const pointOnCurve = (t) => {
      const u = 1 - t;
      const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      return {
        x: a * curve.p0.x + b * curve.p1.x + c * curve.p2.x + d * curve.p3.x,
        y: a * curve.p0.y + b * curve.p1.y + c * curve.p2.y + d * curve.p3.y,
      };
    };
    const start = 0.55 + index * 0.28;
    timeline.set(cursor, { autoAlpha: 1, x: 0, y: 0 }, start);
    timeline.to(progress, {
      value: 1, duration: 0.95 + (index % 2) * 0.18, ease: "power3.inOut",
      onUpdate: () => gsap.set(cursor, pointOnCurve(progress.value)),
    }, start);
    timeline.to(cursor, { scale: 0.88, duration: 0.1, ease: "power2.out" }, start + 0.92);
    timeline.to(cursor, { scale: 1, duration: 0.16, ease: "back.out(2.5)" }, start + 1.02);
    const ring = target.querySelector(".agent-click-ring");
    timeline.fromTo(ring, { scale: 0.25, opacity: 0.85 }, {
      scale: 2.4, opacity: 0, duration: 0.55, ease: "power2.out",
    }, start + 0.96);
    timeline.to(target, { scale: 1.012, duration: 0.13, yoyo: true, repeat: 1 }, start + 0.96);
  });
}

function revealFinalDesign(root, timeline) {
  const modules = [...root.querySelectorAll(".agent-module")];
  timeline.addLabel("transform", CONFIG.wireframeEnd);

  timeline.call(() => {
    const state = Flip.getState(modules);
    root.classList.add("is-designing");
    Flip.from(state, {
      duration: 0.85,
      ease: "power3.inOut",
      absolute: false,
      scale: true,
      nested: true,
      prune: true,
      onComplete: () => root.classList.add("design-ready"),
    });
  }, null, "transform");

  timeline.to(root.querySelectorAll(".agent-final-content"), {
    autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.7,
    stagger: 0.09, ease: "power3.out",
  }, "transform+=0.48");
  timeline.to(root.querySelectorAll(".agent-chart-bar"), {
    scaleY: 1, duration: 0.65, stagger: 0.07, transformOrigin: "bottom",
    ease: "power3.out",
  }, "transform+=0.62");
  timeline.to(root.querySelectorAll(".agent-cursor"), {
    x: (index) => index % 2 ? "38vw" : "-38vw",
    y: (index) => index % 2 ? "-32vh" : "34vh",
    autoAlpha: 0, duration: 0.72, stagger: 0.06, ease: "power3.in",
  }, "transform+=1.65");
  timeline.to(root, {
    autoAlpha: 0, duration: 0.55, ease: "power2.in",
    onComplete: () => root.dispatchEvent(new CustomEvent("agent-intro-complete")),
  }, CONFIG.total - 0.58);
}

function runTimeline(root, progressRef) {
  const timeline = gsap.timeline({
    defaults: { ease: "power3.inOut" },
    onUpdate: () => {
      if (progressRef.current) {
        progressRef.current.textContent = Math.min(100, Math.round(timeline.progress() * 100)) + "%";
      }
    },
  });
  createWireframe(root, timeline);
  createAgents(root, timeline);
  revealFinalDesign(root, timeline);
  return timeline;
}

export function AgentBuildIntro({ onComplete }) {
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const replayRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => onComplete?.();
    root.addEventListener("agent-intro-complete", finish);

    if (reduced) {
      onComplete?.();
      return () => root.removeEventListener("agent-intro-complete", finish);
    }

    const play = () => {
      timelineRef.current?.kill();
      root.classList.remove("is-designing", "design-ready");
      gsap.set(root, { clearProps: "all", autoAlpha: 1 });
      gsap.set(root.querySelectorAll(".agent-module"), { clearProps: "all", autoAlpha: 0 });
      gsap.set(root.querySelectorAll(".agent-final-content"), { autoAlpha: 0, y: 16, filter: "blur(8px)" });
      gsap.set(root.querySelectorAll(".agent-chart-bar"), { scaleY: 0 });
      gsap.set(root.querySelectorAll(".agent-cursor"), { autoAlpha: 0, x: 0, y: 0, scale: 1 });
      if (progressRef.current) progressRef.current.textContent = "00%";
      timelineRef.current = runTimeline(root, progressRef);
    };

    play();
    replayRef.current = play;
    return () => {
      timelineRef.current?.kill();
      gsap.killTweensOf(root.querySelectorAll("*"));
      root.removeEventListener("agent-intro-complete", finish);
    };
  }, [onComplete]);

  return (
    <div className="agent-intro" ref={rootRef} aria-label="Agentes construyendo el portafolio">
      <div className="agent-intro__ambient" />
      <div className="agent-intro__canvas">
        <div className="agent-intro__eyebrow">GAQV / CREATIVE SYSTEMS <span>LIVE BUILD SESSION</span></div>
        <div className="agent-modules">
          {MODULES.map((module) => (
            <section className={`agent-module ${module.className}`} key={module.id}>
              <svg className="agent-module__svg" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
                <rect className="agent-outline" x="1" y="1" width="998" height="498" rx="5" />
              </svg>
              <div className="agent-module__fill" />
              <span className="agent-module__tag">{module.label}</span>
              <span className="agent-module__handle agent-module__handle--tl" />
              <span className="agent-module__handle agent-module__handle--tr" />
              <span className="agent-module__handle agent-module__handle--bl" />
              <span className="agent-module__handle agent-module__handle--br" />
              <span className="agent-click-ring" />
              <div className="agent-module__content">
                {module.id === "nav" && <div className="agent-final-content agent-nav-final"><b>GAQV<span>.</span></b><span>SOBRE MÍ</span><span>PROYECTOS</span><span>ESPECIALIDADES</span><span>CONTACTO</span><button>LET'S TALK ↗</button></div>}
                {module.id === "hero" && <div className="agent-final-content agent-hero-final"><small>INGENIERÍA DE SISTEMAS / PLANNER TMS / 2026</small><h1>GABRIEL ALEJANDRO<br/><em>QUISPE VASQUEZ.</em></h1><p>AUTOMATIZACIÓN · DESARROLLO · CREATIVIDAD DIGITAL</p></div>}
                {module.id === "copy" && <div className="agent-final-content agent-copy-final"><span>01 / ABOUT THE APPROACH</span><p>La tecnología como lenguaje. Sistemas, automatización y experiencias digitales construidas con intención.</p></div>}
                {module.id === "cards" && <div className="agent-final-content agent-cards-final">{["AUTOMATION","DIGITAL CRAFT","DATA SYSTEMS"].map((name,i)=><article key={name}><small>0{i+1}</small><b>{name}</b><span>{["Python / SAP / TMS","React / Three.js","SQL / Power BI"][i]}</span></article>)}</div>}
                {module.id === "chart" && <div className="agent-final-content agent-chart-final"><div><small>PROCESS / SYSTEMS</small><b>BUILD PROGRESS</b></div><div className="agent-chart-bars">{[38,68,52,86,74,100,63,91].map((height,i)=><i className="agent-chart-bar" style={{"--bar-height":height+"%"}} key={i}/>)}</div><span>INPUT → PROCESS → OUTPUT</span></div>}
              </div>
            </section>
          ))}
        </div>
        {CONFIG.agents.map((agent, index) => <div className={`agent-cursor agent-cursor--${index + 1}`} key={agent.name} style={{"--agent-color":agent.color}}><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 1 21 17 12 18 8 28Z" fill="currentColor" stroke="#071018" strokeWidth="1.2"/></svg><span>{agent.name}</span></div>)}
        <div className="agent-intro__status"><span className="agent-live-dot"/> AGENTS: <b>{window.matchMedia("(max-width: 700px)").matches ? 3 : 5} ACTIVE</b><span className="agent-status-track"><i/></span><strong ref={progressRef}>00%</strong></div>
        <button className="agent-replay" type="button" onClick={() => replayRef.current?.()}>↻ REPLAY</button>
        <button className="agent-skip" type="button" onClick={onComplete}>SKIP INTRO ↗</button>
      </div>
    </div>
  );
}
