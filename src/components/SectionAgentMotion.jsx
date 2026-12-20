import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import "../styles/page-agent-motion.css";

gsap.registerPlugin(SplitText);

const TARGETS = {
  "hero-panel": [
    [".hero-content h1", true], [".hero-content h2", true], [".hero-content > p", true],
    [".hero-tags span", true], [".scroll-cue", true], [".hero-index", true],
    [".hero-hud-left strong", true], [".hero-hud-right strong", true],
    [".hero-hud-left small", true], [".hero-hud-right small", true],
  ],
  "systems-transition": [
    [".systems-transition-copy h2", true], [".systems-transition-copy > p", true],
    [".systems-terminal-code span", true], [".systems-architecture-label span", true],
    [".systems-architecture-foot span", true], [".systems-transition-index", true],
    [".systems-architecture", false],
  ],
  "intro-band": [
    [".intro-meta span", true], [".intro-layout h2", true],
    [".intro-aside > p", true], [".about-tags span", true],
    [".portfolio-stats > div", true], [".journey-label", true],
    [".journey-item strong", true], [".journey-item span", true],
    [".about-visual", false],
  ],
  "work-section": [
    [".section-heading h2", true], [".section-heading > p", true],
    [".project-filters button", true], [".works-wheel", false],
    [".work-footnote span", true],
  ],
  "capabilities-section": [
    [".capabilities-heading h2", true], [".capability-copy", true],
    [".skills-overview h3", true], [".skills-overview > div > p", true],
    [".skills-groups > div > span", true], [".skills-groups > div p", true],
    [".learning-notes h3", true], [".learning-notes > div > p", true],
    [".learning-note-grid article", true], [".capability-graphic", false],
    [".capabilities-visual", false],
  ],
  "contact-section": [
    [".contact-top", true], [".contact-section h2", true],
    [".contact-lead", true], [".github-showcase", false],
    [".contact-bottom", true],
  ],
};

const AGENT_NAMES = ["NORTH", "EAST", "SOUTH", "WEST"];
const ACTIVE_EVENT = "portfolio:active-panel";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_QUERY = "(max-width: 800px)";

function makeCursor(layer, name, index) {
  const cursor = document.createElement("div");
  cursor.className = "page-agent-cursor";
  cursor.dataset.agent = name;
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
  cursor.style.setProperty("--agent-index", index);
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
    width: Math.max(8, rect.width + 10),
    height: Math.max(8, rect.height + 10),
  };
}

function getTargets(panel, definitions) {
  const seen = new Set();
  return definitions.flatMap(([selector, text]) =>
    [...panel.querySelectorAll(selector)]
      .filter((element) => {
        if (seen.has(element) || element.closest(".page-agent-layer")) return false;
        seen.add(element);
        const rect = element.getBoundingClientRect();
        return rect.width > 1 && rect.height > 1;
      })
      .map((element) => ({ element, text }))
  );
}

export function SectionAgentMotion() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const panel = host?.closest(".horizontal-panel");
    if (!host || !panel) return undefined;

    const panelClass = Object.keys(TARGETS).find((name) => panel.classList.contains(name));
    const definitions = TARGETS[panelClass] || [];
    if (!definitions.length) return undefined;

    const reducedMotion = window.matchMedia(REDUCED_QUERY);
    if (reducedMotion.matches) return undefined;

    let timeline = null;
    let completed = false;
    let running = false;
    let cursors = [];
    let splits = [];
    let selections = [];
    let panelVisible = false;
    let raf = 0;

    const clearOverlay = ({ reset = false } = {}) => {
      timeline?.kill();
      timeline = null;
      splits.forEach((split) => split.revert());
      splits = [];
      cursors.forEach((cursor) => cursor.remove());
      cursors = [];
      selections.forEach((selection) => selection.remove());
      selections = [];
      running = false;
      if (reset) completed = false;
    };

    const play = () => {
      if (reducedMotion.matches) return;
      if (completed || running || !panel.isConnected) return;

      const targets = getTargets(panel, definitions);
      if (!targets.length) return;

      clearOverlay();
      running = true;
      cursors = AGENT_NAMES.map((name, index) => makeCursor(host, name, index));

      const hostRect = host.getBoundingClientRect();
      // El punto inicial es el centro REAL del viewport, convertido a coordenadas del panel.
      const centerX = window.innerWidth / 2 - hostRect.left;
      const centerY = window.innerHeight / 2 - hostRect.top;
      const orbit = { angle: 0 };
      timeline = gsap.timeline({
        onComplete: () => {
          completed = true;
          clearOverlay();
        },
      });

      // Los cuatro cursores nacen juntos; después se separan en una órbita común.
      cursors.forEach((cursor) => gsap.set(cursor, { x: centerX - 2, y: centerY - 1, autoAlpha: 1 }));
      timeline.to(orbit, {
        angle: Math.PI * 2,
        duration: 1.15,
        ease: "none",
        onUpdate: () => cursors.forEach((cursor, index) => {
          const angle = orbit.angle + (Math.PI * 2 * index) / cursors.length;
          const radius = 10 + index * 2;
          gsap.set(cursor, {
            x: centerX + Math.cos(angle) * radius - 2,
            y: centerY + Math.sin(angle) * radius - 1,
          });
        }),
      });

      // Los cuatro agentes trabajan en paralelo sobre grupos de cuatro objetivos.
      for (let offset = 0; offset < targets.length; offset += cursors.length) {
        const batch = targets.slice(offset, offset + cursors.length);
        const work = batch.map((target, index) => {
          const cursor = cursors[index];
          const box = measure(target.element, host);
          const selection = document.createElement("div");
          selection.className = "page-agent-selection";
          host.appendChild(selection);
          selections.push(selection);

          let split = null;
          if (target.text && target.element.textContent?.trim()) {
            try {
              split = new SplitText(target.element, {
                type: "chars",
                charsClass: "page-agent-char",
                reduceWhiteSpace: false,
              });
              if (split.chars.length) {
                gsap.set(split.chars, { autoAlpha: 0 });
                splits.push(split);
              } else {
                split.revert();
                split = null;
              }
            } catch (error) {
              console.warn("[SectionAgentMotion] Text split skipped:", error);
            }
          }

          return { cursor, selection, box, split, target };
        });

        work.forEach(({ cursor, box, selection, target, split }, index) => {
          const startX = box.x;
          const startY = box.y;
          const endX = box.x + box.width;
          const endY = box.y + box.height;
          const drag = { progress: 0 };
          const tag = cursor.querySelector(".page-agent-cursor__tag");
          const label = target.text ? "CONTENT" : "VISUAL";

          timeline.to(cursor, {
            x: startX - 2,
            y: startY - 1,
            duration: 0.72,
            ease: "power2.inOut",
          }, index === 0 ? undefined : "<");

          timeline.add(() => {
            tag.textContent = AGENT_NAMES[index] + " · " + label;
            gsap.set(selection, { x: startX, y: startY, width: 0, height: 0, autoAlpha: 1 });
          }, "<");

          timeline.to(drag, {
            progress: 1,
            duration: 0.88,
            ease: "none",
            onUpdate: () => {
              const x = gsap.utils.interpolate(startX, endX, drag.progress);
              const y = gsap.utils.interpolate(startY, endY, drag.progress);
              gsap.set(selection, {
                width: Math.max(1, x - startX),
                height: Math.max(1, y - startY),
              });
              gsap.set(cursor, { x: x - 2, y: y - 1 });
            },
          }, "<");

          timeline.add(() => selection.classList.add("is-loading"));
          if (split?.chars?.length) {
            timeline.to(split.chars, {
              autoAlpha: 1,
              duration: 0.018,
              stagger: { each: 0.025, from: "start" },
              ease: "none",
            });
          } else {
            timeline.to({}, { duration: 0.38 });
          }
          timeline.add(() => selection.classList.remove("is-loading"));
          timeline.to(selection, { autoAlpha: 0, duration: 0.24 });
        });
      }

      timeline.to(cursors, { autoAlpha: 0, duration: 0.2 }, "-=0.05");
    };

    const onActivePanel = (event) => {
      if (event.detail?.panel === panel) {
        play();
      } else {
        clearOverlay({ reset: true });
      }
    };
    window.addEventListener(ACTIVE_EVENT, onActivePanel);

    const onReadyChange = () => {
      if (!document.documentElement.classList.contains("app-ready")) {
        clearOverlay({ reset: true });
        return;
      }
      if (isMobile.matches ? panelVisible : panel.classList.contains("is-agent-active")) play();
    };
    const readyObserver = new MutationObserver(onReadyChange);
    readyObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const isMobile = window.matchMedia(MOBILE_QUERY);
    let observer = null;

    const updateVisibility = () => {
      if (!panel.isConnected) return;
      const rect = panel.getBoundingClientRect();
      // Detecta la sección por su posición real, sin depender solo de ScrollTrigger.
      const inViewport = rect.bottom > 0 && rect.top < window.innerHeight &&
        rect.left < window.innerWidth * 0.62 && rect.right > window.innerWidth * 0.38;
      panelVisible = inViewport;
      const appReady = document.documentElement.classList.contains("app-ready");
      if (panelVisible && appReady) play();
      else if (!panelVisible || !appReady) clearOverlay({ reset: true });
    };

    const observePanel = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(() => updateVisibility(), {
        threshold: 0,
        rootMargin: "-4% -4% -4% -4%"
      });
      observer.observe(panel);
      updateVisibility();
    };

    const onViewportChange = () => {
      clearOverlay({ reset: true });
      observePanel();
      updateVisibility();
    };
    const onReducedMotionChange = () => {
      if (reducedMotion.matches) clearOverlay({ reset: true });
      else updateVisibility();
    };
    isMobile.addEventListener?.("change", onViewportChange);
    reducedMotion.addEventListener?.("change", onReducedMotionChange);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });

    // Recupera el panel inicial y evita depender de que un evento se haya emitido antes del montaje.
    raf = requestAnimationFrame(() => updateVisibility());
    observePanel();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(ACTIVE_EVENT, onActivePanel);
      readyObserver.disconnect();
      observer?.disconnect();
      isMobile.removeEventListener?.("change", onViewportChange);
      reducedMotion.removeEventListener?.("change", onReducedMotionChange);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", onViewportChange);
      clearOverlay({ reset: true });
    };
  }, []);

  return <div className="page-agent-layer" ref={hostRef} aria-hidden="true" />;
}
