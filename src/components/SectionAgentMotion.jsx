import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const TARGETS = {
  "hero-panel": [".hero-content", ".hero-index", ".hero-hud"],
  "systems-transition": [".systems-transition-copy", ".systems-architecture", ".systems-transition-index"],
  "intro-band": [".intro-meta", ".intro-layout h2", ".intro-aside", ".about-visual"],
  "work-section": [".section-heading", ".project-filters", ".works-wheel", ".work-footnote"],
  "capabilities-section": [".capabilities-heading", ".capability-row", ".skills-overview", ".learning-notes"],
  "contact-section": [".contact-top", ".contact-section h2", ".contact-lead", ".github-showcase", ".contact-bottom"],
};

const AGENT_NAMES = ["LAYOUT", "CONTENT"];
const ACTIVE_EVENT = "portfolio:active-panel";

function makeCursor(layer, name) {
  const cursor = document.createElement("div");
  cursor.className = "page-agent-cursor";
  const pointer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  pointer.setAttribute("viewBox", "0 0 24 30");
  pointer.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M2 1 21 17 12 18 8 28Z");
  path.setAttribute("fill", "currentColor");
  path.setAttribute("stroke", "#071018");
  path.setAttribute("stroke-width", "1.2");
  pointer.appendChild(path);
  const tag = document.createElement("span");
  tag.className = "page-agent-cursor__tag";
  tag.textContent = name;
  cursor.append(pointer, tag);
  layer.appendChild(cursor);
  gsap.set(cursor, { x: 0, y: 0, autoAlpha: 0 });
  return cursor;
}

function measure(target, layer) {
  const rect = target.getBoundingClientRect();
  const base = layer.getBoundingClientRect();
  return {
    x: rect.left - base.left - 5,
    y: rect.top - base.top - 5,
    width: rect.width + 10,
    height: rect.height + 10,
  };
}

export function SectionAgentMotion() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const panel = host?.closest(".horizontal-panel");
    if (!host || !panel) return undefined;

    const panelClass = Object.keys(TARGETS).find((name) => panel.classList.contains(name));
    const selectors = TARGETS[panelClass] || [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !selectors.length) return undefined;

    let timeline = null;
    let completed = false;
    let running = false;
    let cursors = [];
    let textSplits = [];

    const clearOverlay = () => {
      timeline?.kill();
      timeline = null;
      cursors.forEach((cursor) => cursor.remove());
      cursors = [];
      textSplits.forEach((split) => split.revert());
      textSplits = [];
      host.querySelectorAll(".page-agent-selection").forEach((selection) => selection.remove());
      running = false;
    };

    const play = () => {
      // Do not run behind the fixed intro overlay. App adds .app-ready when it closes.
      if (!document.documentElement.classList.contains("app-ready")) return;
      if (completed || running || !panel.isConnected) return;
      const candidates = selectors
        .flatMap((selector) => [...panel.querySelectorAll(selector)])
        .filter((element, index, all) =>
          element !== host &&
          element.getBoundingClientRect().width > 0 &&
          element.getBoundingClientRect().height > 0 &&
          all.indexOf(element) === index
        );
      // Evita dividir simultáneamente un contenedor y sus propios descendientes.
      const targets = candidates
        // Conserva el contenedor de contenido y descarta candidatos internos duplicados.
        .filter((element) => !candidates.some((other) => other !== element && other.contains(element)))
        .slice(0, 5);
      if (!targets.length) return;

      clearOverlay();
      running = true;
      cursors = AGENT_NAMES.map((name) => makeCursor(host, name));
      // Separa temporalmente los caracteres sin perder la estructura original del contenido.
      // Se mantienen visibles hasta que el agente llega a cada bloque y termina su selección.
      const splitByTarget = new Map();
      targets.forEach((target) => {
        // Los targets de esta secuencia son bloques de contenido. Divide también
        // sus textos internos, no solo una lista incompleta de clases concretas.
        const visualOnly = target.matches("img,picture,video,svg,canvas");
        if (visualOnly || !target.textContent?.trim()) return;
        try {
          const split = new SplitText(target, {
            type: "chars",
            charsClass: "page-agent-char",
            reduceWhiteSpace: false,
          });
          if (split.chars.length) {
            gsap.set(split.chars, { autoAlpha: 0 });
            splitByTarget.set(target, split);
            textSplits.push(split);
          }
        } catch (error) {
          console.warn("[SectionAgentMotion] No se pudo dividir el texto del bloque:", error);
        }
      });

      const centerX = host.clientWidth / 2;
      const centerY = host.clientHeight / 2;
      const orbit = { angle: 0 };
      timeline = gsap.timeline({
        onComplete: () => {
          completed = true;
          clearOverlay();
        },
      });

      cursors.forEach((cursor, index) => {
        gsap.set(cursor, { x: centerX - 2, y: centerY - 1, autoAlpha: 1 });
      });

      timeline.to(orbit, {
        angle: Math.PI * 2,
        duration: 1.5,
        ease: "none",
        onUpdate: () => cursors.forEach((cursor, index) => {
          const angle = orbit.angle + index * Math.PI;
          gsap.set(cursor, {
            x: centerX + Math.cos(angle) * 7 - 2,
            y: centerY + Math.sin(angle) * 7 - 1,
          });
        }),
      });

      targets.forEach((target, index) => {
        const cursor = cursors[index % cursors.length];
        const box = measure(target, host);
        const selection = document.createElement("div");
        selection.className = "page-agent-selection";
        host.appendChild(selection);
        const tag = cursor.querySelector(".page-agent-cursor__tag");
        const label = target.matches("h1,h2,h3") ? "TYPE" : target.matches("a,button") ? "INTERACTION" : "LAYOUT";
        const startX = box.x;
        const startY = box.y;
        const endX = box.x + box.width;
        const endY = box.y + box.height;
        const drag = { progress: 0 };

        const textSplit = splitByTarget.get(target);
        timeline.to(cursor, {
          x: startX - 2,
          y: startY - 1,
          duration: 0.9,
          ease: "power2.inOut",
        });
        timeline.add(() => {
          tag.textContent = AGENT_NAMES[index % AGENT_NAMES.length] + " · " + label;
          gsap.set(selection, { x: startX, y: startY, width: 0, height: 0, autoAlpha: 1 });
        });
        timeline.to(drag, {
          progress: 1,
          duration: 1.25,
          ease: "none",
          onUpdate: () => {
            const x = gsap.utils.interpolate(startX, endX, drag.progress);
            const y = gsap.utils.interpolate(startY, endY, drag.progress);
            gsap.set(selection, { width: Math.max(1, x - startX), height: Math.max(1, y - startY) });
            gsap.set(cursor, { x: x - 2, y: y - 1 });
          },
        });
        // La zona queda marcada en celeste y parpadea mientras se procesa el bloque.
        timeline.add(() => selection.classList.add("is-loading"));
        if (textSplit) {
          timeline.to(textSplit.chars, {
            autoAlpha: 1,
            duration: 0.025,
            stagger: { each: 0.035, from: "start" },
            ease: "none",
          });
        } else {
          timeline.to({}, { duration: 0.48 });
        }
        timeline.add(() => selection.classList.remove("is-loading"));
        timeline.to(selection, { autoAlpha: 0, duration: 0.28 });
      });

      timeline.to(cursors, { autoAlpha: 0, duration: 0.18 }, "-=0.08");
    };

    // Desktop uses the active horizontal panel; mobile uses vertical visibility.
    const mobile = window.matchMedia("(max-width: 800px)").matches;
    let panelVisible = false;
    const onActivePanel = (event) => {
      const activePanel = event.detail?.panel;
      if (activePanel === panel) play();
      else if (running) clearOverlay();
    };
    window.addEventListener(ACTIVE_EVENT, onActivePanel);

    // Do not lose activation if the intro and App effects finish in different cycles.
    const readyObserver = new MutationObserver(() => {
      if (!document.documentElement.classList.contains("app-ready")) {
        if (running) clearOverlay();
        completed = false;
        return;
      }
      if (mobile ? panelVisible : panel.classList.contains("is-agent-active")) play();
    });
    readyObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // Respaldo para el panel inicial en escritorio.
    if (!mobile) {
      requestAnimationFrame(() => {
        if (!panel.isConnected || completed) return;
        const rect = panel.getBoundingClientRect();
        const viewportCenter = window.innerWidth / 2;
        if (rect.left <= viewportCenter && rect.right >= viewportCenter) play();
      });
    }

    // En móvil recordamos la visibilidad aunque la intro siga activa.
    let observer;
    if (mobile) {
      observer = new IntersectionObserver(([entry]) => {
        panelVisible = entry.isIntersecting;
        if (panelVisible) play();
        else if (running) clearOverlay();
      }, { threshold: 0.28 });
      observer.observe(panel);
    }

    return () => {
      window.removeEventListener(ACTIVE_EVENT, onActivePanel);
      readyObserver.disconnect();
      observer?.disconnect();
      clearOverlay();
    };
  }, []);

  return <div className="page-agent-layer" ref={hostRef} aria-hidden="true" />;
}
