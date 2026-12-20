import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import "../styles/agent-build-intro.css";

gsap.registerPlugin(SplitText);

const COLORS = ["#38bdf8", "#f8fafc", "#a78bfa", "#2dd4bf", "#ff8066", "#fbbf24"];
const AGENTS = [
  { name: "TITLE", target: "title" },
  { name: "LAYOUT", target: "nav" },
  { name: "IDENTITY", target: "hero" },
  { name: "COPY", target: "about" },
  { name: "SYSTEMS", target: "skills" },
  { name: "DETAILS", target: "footer" },
];

function relativeRect(element, parent) {
  const rect = element.getBoundingClientRect();
  const base = parent.getBoundingClientRect();
  return {
    x: rect.left - base.left,
    y: rect.top - base.top,
    width: rect.width,
    height: rect.height,
  };
}

function createCursors(root, mobile) {
  const layer = root.querySelector(".agent-agent-layer");
  const agents = mobile ? AGENTS.filter((agent) => agent.target !== "skills" && agent.target !== "footer") : AGENTS;
  const count = root.querySelector(".agent-active-count");
  if (count) count.textContent = agents.length + " ACTIVE";

  return agents.map((agent, index) => {
    const cursor = document.createElement("div");
    cursor.className = "agent-cursor";
    cursor.style.setProperty("--agent-color", COLORS[index]);
    cursor.innerHTML = `
      <svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 1 21 17 12 18 8 28Z" fill="currentColor" stroke="#071018" stroke-width="1.2"/></svg>
      <span class="agent-cursor__tag">${agent.name}</span>`;
    layer.appendChild(cursor);
    gsap.set(cursor, { x: 0, y: 0, autoAlpha: 0 });
    return { ...agent, element: cursor, color: COLORS[index] };
  });
}

function createSelection(root, target, color) {
  const canvas = root.querySelector(".agent-intro__canvas");
  const element = root.querySelector('[data-text="' + target + '"]');
  const rect = relativeRect(element, canvas);
  const pad = target === "nav" ? 7 : 10;
  const selection = document.createElement("div");
  selection.className = "agent-selection";
  selection.style.setProperty("--selection-color", color);
  root.querySelector(".agent-selection-layer").appendChild(selection);

  return {
    element,
    selection,
    x: rect.x - pad,
    y: rect.y - pad,
    width: rect.width + pad * 2,
    height: rect.height + pad * 2,
  };
}

function buildTimeline(root, progressRef, onComplete) {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const canvas = root.querySelector(".agent-intro__canvas");
  const agents = createCursors(root, mobile);
  const centerX = canvas.clientWidth / 2;
  const centerY = canvas.clientHeight / 2;
  const master = gsap.timeline({
    onUpdate: () => {
      if (progressRef.current) progressRef.current.textContent = Math.round(master.progress() * 100) + "%";
      const fill = root.querySelector(".agent-status-track i");
      if (fill) gsap.set(fill, { scaleX: master.progress() });
    },
    onComplete: () => {
      const status = root.querySelector(".agent-intro__status b");
      if (status) status.textContent = "PORTADA ACTIVA";
      // Notifica al componente padre: sin esto la portada nunca habilita la salida por scroll.
      onComplete?.();
    },
  });

  agents.forEach((agent) => {
    gsap.set(agent.element, { x: centerX - 2, y: centerY - 1, autoAlpha: 1 });
  });

  // Todos nacen juntos y orbitan alrededor del mismo punto central.
  const orbit = { angle: 0 };
  master.to(orbit, {
    angle: Math.PI * 2,
    duration: 0.9,
    ease: "none",
    onUpdate: () => {
      agents.forEach((agent, index) => {
        const angle = orbit.angle + (Math.PI * 2 * index) / agents.length;
        const radius = 8 + index * 2.5;
        gsap.set(agent.element, {
          x: centerX + Math.cos(angle) * radius - 2,
          y: centerY + Math.sin(angle) * radius - 1,
        });
      });
    },
  });

  // Cada zona de contenido se divide en caracteres, no solo el párrafo de presentación.
  const textSplits = new Map();
  agents.forEach((agent) => {
    const targetElement = root.querySelector('[data-text="' + agent.target + '"]');
    const split = new SplitText(targetElement, {
      type: "chars",
      charsClass: "agent-intro-char",
      reduceWhiteSpace: false,
    });
    textSplits.set(agent.target, split);
    gsap.set(split.chars, { autoAlpha: 0 });
  });

  // También se animan los textos de interfaz que no pertenecen a un módulo.
  const utilityText = root.querySelectorAll(
    ".agent-intro__eyebrow, .agent-intro__status, .agent-replay, .agent-skip"
  );
  const utilitySplits = Array.from(utilityText, (element) => new SplitText(element, {
    type: "chars",
    charsClass: "agent-intro-char",
    reduceWhiteSpace: false,
  }));
  const utilityChars = utilitySplits.flatMap((split) => split.chars);
  gsap.set(utilityChars, { autoAlpha: 0 });

  agents.forEach((agent, index) => {
    const target = createSelection(root, agent.target, agent.color);
    const cursor = agent.element;
    const textSplit = textSplits.get(agent.target);
    const label = cursor.querySelector(".agent-cursor__tag");
    const startX = target.x;
    const startY = target.y;
    const endX = target.x + target.width;
    const endY = target.y + target.height;
    const startAt = 0.96;
    const tl = gsap.timeline();

    // Viaje recto desde el centro orbital hasta el punto de inicio del arrastre.
    tl.to(cursor, {
      x: startX - 2,
      y: startY - 1,
      duration: 0.48,
      ease: "power2.inOut",
    });

    // Clic y arrastre como una selección de Windows: un único rectángulo limpio.
    tl.add(() => {
      label.textContent = agent.name + " · SELECT";
      target.selection.classList.add("is-active");
      gsap.set(target.selection, { x: startX, y: startY, width: 0, height: 0, autoAlpha: 1 });
    });
    const drag = { progress: 0 };
    tl.to(drag, {
      progress: 1,
      duration: 0.46,
      ease: "none",
      onUpdate: () => {
        const p = drag.progress;
        const x = gsap.utils.interpolate(startX, endX, p);
        const y = gsap.utils.interpolate(startY, endY, p);
        gsap.set(target.selection, {
          x: startX,
          y: startY,
          width: Math.max(1, x - startX),
          height: Math.max(1, y - startY),
        });
        gsap.set(cursor, { x: x - 2, y: y - 1 });
      },
    });

    tl.add(() => {
      label.textContent = agent.name + " · DONE";
      target.selection.classList.remove("is-active");
      target.selection.classList.add("is-complete");
      gsap.to(target.selection, { autoAlpha: 0, duration: 0.2, delay: 0.12 });
      gsap.fromTo(target.element,
        { autoAlpha: 0, y: 10, filter: "blur(4px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.22,
          ease: "power2.out",
        });
    });
    // Segunda acción visible: el mismo cursor vuelve al inicio del texto y
    // acompaña la escritura carácter por carácter, sin saltos casi instantáneos.
    if (textSplit?.chars?.length) {
      label.textContent = agent.name + " · WRITING";
      textSplit.chars.forEach((char, charIndex) => {
        const charRect = relativeRect(char, canvas);
        const charX = charRect.x + Math.max(1, charRect.width * 0.55);
        const charY = charRect.y + charRect.height * 0.55;
        const moveDuration = 0.055;
        tl.to(cursor, {
          x: charX,
          y: charY,
          duration: moveDuration,
          ease: "none",
        }, charIndex === 0 ? "+=0.18" : ">");
        tl.to(char, {
          autoAlpha: 1,
          duration: 0.012,
          ease: "none",
        }, "<");
      });
    }
    tl.add(() => { label.textContent = agent.name + " · DONE"; });
    tl.to(cursor, { autoAlpha: 0, duration: 0.2 }, "+=0.18");
    master.add(tl, 0.96);
  });

  if (utilityChars.length) {
    master.to(utilityChars, {
      autoAlpha: 1,
      duration: 0.018,
      stagger: { each: 0.025, from: "start" },
      ease: "none",
    }, 0.9);
  }

  // La portada queda lista para desaparecer cuando el usuario inicia el scroll.
  return master;
}

function revealContent(root) {
  root.querySelectorAll("[data-text]").forEach((element) => {
    gsap.set(element, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
  });
  gsap.set(root.querySelectorAll(".agent-intro-char"), { autoAlpha: 1 });
}

export function AgentBuildIntro({ onComplete }) {
  const rootRef = useRef(null);
  const timelineRef = useRef(null);
  const progressRef = useRef(null);
  const replayRef = useRef(null);
  const completeRef = useRef(onComplete);
  const readyRef = useRef(false);
  const finishedRef = useRef(false);
  const scrollRequestedRef = useRef(false);
  const pendingScrollRef = useRef(180);
  completeRef.current = onComplete;

  const finish = useCallback(() => {
    if (finishedRef.current || !readyRef.current) return;
    finishedRef.current = true;
    const root = rootRef.current;
    if (!root) {
      completeRef.current?.();
      return;
    }
    const timeline = timelineRef.current;
    if (timeline) timeline.progress(1).pause();
    revealContent(root);
    gsap.to(root, {
      autoAlpha: 0,
      duration: 0.48,
      ease: "power2.inOut",
      onComplete: () => {
        completeRef.current?.();
        requestAnimationFrame(() => requestAnimationFrame(() => {
          window.scrollBy({ top: pendingScrollRef.current, behavior: "smooth" });
        }));
      },
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      revealContent(root);
      if (progressRef.current) progressRef.current.textContent = "100%";
      const status = root.querySelector(".agent-intro__status b");
      if (status) status.textContent = "PORTADA ACTIVA";
      const fill = root.querySelector(".agent-status-track i");
      if (fill) gsap.set(fill, { scaleX: 1 });
      readyRef.current = true;
    }

    const play = () => {
      timelineRef.current?.kill();
      readyRef.current = false;
      finishedRef.current = false;
      root.querySelector(".agent-agent-layer").innerHTML = "";
      root.querySelector(".agent-selection-layer").innerHTML = "";
      root.style.opacity = "1";
      root.querySelectorAll("[data-text]").forEach((element) => {
        gsap.set(element, { autoAlpha: 0, y: 10, filter: "blur(4px)" });
      });
      if (progressRef.current) progressRef.current.textContent = "0%";
      timelineRef.current = buildTimeline(root, progressRef, () => {
        readyRef.current = true;
        const status = root.querySelector(".agent-intro__status b");
        if (status) status.textContent = "SCROLL TO EXPLORE";
        // Si el usuario ya intentó bajar durante la cinemática, ejecutar la transición al terminar.
        if (scrollRequestedRef.current) finish();
      });
    };

    if (!reducedMotion) {
      play();
      replayRef.current = play;
    }
    let touchStartY = 0;
    const onWheel = (event) => {
      if (event.deltaY <= 0) return;
      pendingScrollRef.current = Math.max(180, Math.min(700, event.deltaY * 2));
      scrollRequestedRef.current = true;
      if (readyRef.current) finish();
    };
    const onTouchStart = (event) => { touchStartY = event.touches[0]?.clientY ?? 0; };
    const onTouchEnd = (event) => {
      const delta = touchStartY - (event.changedTouches[0]?.clientY ?? touchStartY);
      if (delta > 24) {
        pendingScrollRef.current = Math.max(180, Math.min(700, delta * 2));
        scrollRequestedRef.current = true;
        if (readyRef.current) finish();
      }
    };
    const onKeyDown = (event) => {
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        pendingScrollRef.current = event.key === "PageDown" ? window.innerHeight * .75 : 220;
        scrollRequestedRef.current = true;
        if (readyRef.current) finish();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      timelineRef.current?.kill();
      gsap.killTweensOf(root.querySelectorAll("*"));
      document.body.style.overflow = previousOverflow;
    };
  }, [finish]);

  return (
    <div className="agent-intro" ref={rootRef} aria-label="Cursores organizan el contenido del portafolio">
      <div className="agent-intro__ambient" />
      <div className="agent-intro__canvas">
        <div className="agent-intro__eyebrow">GAQV / LIVE LAYOUT SESSION <span>CONTENT ARRANGEMENT</span></div>
        <div className="agent-back-title" data-text="title" aria-hidden="true">PORTAFOLIO</div>

        <div className="agent-layout">
          <div className="agent-copy-nav" data-text="nav">
            <b>GAQV<span>.</span></b>
            <nav><span>SOBRE MÍ</span><span>PROYECTOS</span><span>ESPECIALIDADES</span><span>CONTACTO</span></nav>
            <span className="agent-nav-cta">HABLEMOS ↗</span>
          </div>

          <div className="agent-copy-hero" data-text="hero">
            <small>INGENIERÍA DE SISTEMAS / PLANNER TMS / 2026</small>
            <h1>GABRIEL ALEJANDRO<br/><em>QUISPE VASQUEZ.</em></h1>
            <p>AUTOMATIZACIÓN · DESARROLLO · CREATIVIDAD DIGITAL</p>
          </div>

          <div className="agent-copy-about" data-text="about">
            <small>01 / SOBRE MI ENFOQUE</small>
            <p>La tecnología como lenguaje. Sistemas, automatización y experiencias digitales construidas con intención.</p>
          </div>

          <div className="agent-copy-skills" data-text="skills">
            <span>02 / ÁREAS DE TRABAJO</span>
            <p><b>AUTOMATION</b><i>Python / SAP / TMS</i></p>
            <p><b>DIGITAL CRAFT</b><i>React / Three.js</i></p>
            <p><b>DATA SYSTEMS</b><i>SQL / Power BI</i></p>
          </div>

          <div className="agent-copy-footer" data-text="footer">
            <span>OPERATIONS</span><span>AUTOMATION</span><span>DEVELOPMENT</span><span>DIGITAL CREATIVITY</span>
          </div>
        </div>

        <div className="agent-selection-layer" />
        <div className="agent-agent-layer" />
        <div className="agent-intro__status"><span className="agent-live-dot"/><b>AGENTS: <span className="agent-active-count">5 ACTIVE</span></b><span className="agent-status-track"><i/></span><strong ref={progressRef}>0%</strong></div>
        <button className="agent-replay" type="button" onClick={() => replayRef.current?.()}>↻ REPLAY</button>
      </div>
    </div>
  );
}
