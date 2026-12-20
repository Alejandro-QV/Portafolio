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

const CORNERS = ["NORTH", "EAST", "SOUTH", "WEST"];
const ACTIVE_EVENT = "portfolio:active-panel";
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
  path.setAttribute("stroke", "#14100B");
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

    let timeline = null;
    let completed = false;
    let running = false;
    let cursors = [];
    let splits = [];
    let selections = [];
    let particles = [];
    let visualTargets = [];
    let raf = 0;
    let observer = null;
    let prehidden = [];

    const unhide = () => {
      prehidden.forEach((element) => gsap.set(element, { clearProps: "opacity,visibility" }));
      prehidden = [];
    };

    // Durante la transición 3D la sección que llega oculta sus bloques: los cursores los construirán
    // cuando el movimiento termine (con la geometría ya final).
    const prehide = () => {
      // Cada entrada empieza desde un lienzo vacío, incluso si esta sección
      // ya completó una animación en una visita anterior.
      unhide();
      prehidden = [];
      getTargets(panel, definitions).forEach(({ element }) => {
        gsap.set(element, { autoAlpha: 0 });
        prehidden.push(element);
      });
    };

    const clearOverlay = ({ reset = false } = {}) => {
      unhide();
      timeline?.kill();
      timeline = null;
      splits.forEach((split) => split.revert());
      splits = [];
      cursors.forEach((cursor) => cursor.remove());
      cursors = [];
      selections.forEach((selection) => selection.remove());
      selections = [];
      particles.forEach((particle) => particle.remove());
      particles = [];
      if (reset) {
        visualTargets.forEach((element) => {
          gsap.set(element, { clearProps: "opacity,visibility,filter" });
        });
      }
      visualTargets = [];
      running = false;
      if (reset) completed = false;
    };

    const play = () => {
      if (running || !panel.isConnected) return;
      // La animación se puede reproducir en cada entrada; nunca se reutiliza
      // el estado visual completado de una visita anterior.
      completed = false;
      unhide();
      const targets = getTargets(panel, definitions);
      if (!targets.length) return;

      clearOverlay();
      running = true;
      const hostRect = host.getBoundingClientRect();
      const centerX = window.innerWidth / 2 - hostRect.left;
      const centerY = window.innerHeight / 2 - hostRect.top;
      const jobs = targets.map((target) => {
        const rect = target.element.getBoundingClientRect();
        const box = {
          x: rect.left - hostRect.left - 2,
          y: rect.top - hostRect.top - 2,
          width: Math.max(5, rect.width + 4),
          height: Math.max(5, rect.height + 4),
        };
        const selection = document.createElement("div");
        selection.className = "page-agent-selection";
        host.appendChild(selection);
        selections.push(selection);

        let visualParticles = [];
        if (!target.text) {
          visualTargets.push(target.element);
          gsap.set(target.element, { autoAlpha: 0 });
          const particleCount = Math.min(16, Math.max(8, Math.round((box.width * box.height) / 22000)));
          visualParticles = Array.from({ length: particleCount }, (_, particleIndex) => {
            const particle = document.createElement("i");
            particle.className = "page-agent-particle";
            particle.style.setProperty("--particle-size", (1.5 + (particleIndex % 2)) + "px");
            host.appendChild(particle);
            particles.push(particle);
            const destinationX = box.x + Math.random() * box.width;
            const destinationY = box.y + Math.random() * box.height;
            const angle = (Math.PI * 2 * particleIndex) / particleCount + Math.random() * 0.35;
            const distance = 18 + Math.random() * 42;
            gsap.set(particle, {
              x: destinationX,
              y: destinationY,
              autoAlpha: 0,
              scale: 0.25,
            });
            return {
              element: particle,
              fromX: destinationX + Math.cos(angle) * distance,
              fromY: destinationY + Math.sin(angle) * distance,
              toX: destinationX,
              toY: destinationY,
            };
          });
        }

        const agents = CORNERS.map((name, index) => {
          const cursor = makeCursor(host, name, index);
          cursors.push(cursor);
          gsap.set(cursor, { x: centerX - 2, y: centerY - 1, autoAlpha: 1 });
          const tag = cursor.querySelector(".page-agent-cursor__tag");
          tag.textContent = name.slice(0, 1);
          return cursor;
        });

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

        return { box, selection, agents, split, visualParticles, visualElement: target.text ? null : target.element };
      });

      timeline = gsap.timeline({
        onComplete: () => {
          completed = true;
          clearOverlay();
        },
      });

      // Recupera la órbita inicial: todos los grupos nacen juntos y giran alrededor del mismo centro.
      const orbit = { angle: 0 };
      timeline.to(orbit, {
        angle: Math.PI * 2,
        duration: 1.15,
        ease: "none",
        onUpdate: () => jobs.forEach(({ agents }, jobIndex) => {
          agents.forEach((cursor, agentIndex) => {
            const angle = orbit.angle + (Math.PI * 2 * agentIndex) / agents.length;
            const radius = 5 + jobIndex * 0.8;
            gsap.set(cursor, {
              x: centerX + Math.cos(angle) * radius - 2,
              y: centerY + Math.sin(angle) * radius - 1,
            });
          });
        }),
      });

      // Cada objetivo tiene cuatro cursores. Todos los rectángulos se construyen en paralelo.
      jobs.forEach(({ box, selection, agents }) => {
        const points = [
          { x: box.x, y: box.y },
          { x: box.x + box.width, y: box.y },
          { x: box.x + box.width, y: box.y + box.height },
          { x: box.x, y: box.y + box.height },
        ];

        agents.forEach((cursor, index) => {
          timeline.to(cursor, {
            x: points[index].x - 2,
            y: points[index].y - 1,
            duration: 1.05,
            ease: "power2.inOut",
          }, 1.15);
        });

        timeline.fromTo(selection,
          { x: box.x, y: box.y, width: 0, height: 0, autoAlpha: 1 },
          { width: box.width, height: box.height, duration: 1.05, ease: "power2.inOut" },
          1.15
        );
      });

      // La carga visual, la escritura y la aparición de gráficos con partículas empiezan juntas.
      timeline.add(() => selections.forEach((selection) => selection.classList.add("is-loading")), 2.2);
      jobs.filter(({ visualElement }) => visualElement).forEach(({ visualElement, visualParticles }) => {
        timeline.fromTo(visualElement,
          { autoAlpha: 0, filter: "blur(8px)" },
          { autoAlpha: 1, filter: "blur(0px)", duration: 0.82, ease: "power2.out" },
          2.24
        );
        visualParticles.forEach(({ element, fromX, fromY, toX, toY }) => {
          timeline.fromTo(element,
            { x: fromX, y: fromY, autoAlpha: 0, scale: 0.25 },
            { x: toX, y: toY, autoAlpha: 0.9, scale: 1, duration: 0.42, ease: "power2.out" },
            2.22
          );
          timeline.to(element, {
            autoAlpha: 0,
            scale: 0.1,
            duration: 0.36,
            ease: "power1.in",
          }, 2.66);
        });
      });
      const textJobs = jobs.filter(({ split }) => split?.chars?.length);
      if (textJobs.length) {
        textJobs.forEach(({ split }) => {
          timeline.to(split.chars, {
            autoAlpha: 1,
            duration: 0.025,
            stagger: { each: 0.025, from: "start" },
            ease: "none",
          }, 2.2);
        });
      } else {
        timeline.to({}, { duration: 0.42 }, 2.2);
      }
      timeline.add(() => selections.forEach((selection) => selection.classList.remove("is-loading")));
      timeline.to([...selections, ...cursors], { autoAlpha: 0, duration: 0.28 });
    };

    const updateVisibility = () => {
      if (!panel.isConnected) return;
      // Modo pila: todas las secciones miden lo mismo y se solapan; manda el panel activo, no la geometría.
      if (document.documentElement.classList.contains("stack-mode")) {
        if (panel.classList.contains("is-agent-active")) {
          play();
        } else {
          clearOverlay({ reset: true });
          prehide();
        }
        return;
      }
      const rect = panel.getBoundingClientRect();
      const inViewport = rect.bottom > 0 && rect.top < window.innerHeight &&
        rect.left < window.innerWidth * 0.62 && rect.right > window.innerWidth * 0.38;
      if (inViewport) {
        play();
      } else {
        clearOverlay({ reset: true });
        prehide();
      }
    };

    const onPrepare = (event) => {
      if (event.detail?.panel === panel) prehide();
    };
    const onActivePanel = (event) => {
      if (event.detail?.panel === panel) {
        play();
      } else {
        clearOverlay({ reset: true });
        prehide();
      }
    };
    const onViewportChange = () => {
      clearOverlay({ reset: true });
      updateVisibility();
    };

    // Ocultar antes del primer pintado visible evita que el contenido aparezca
    // terminado mientras los cursores todavía no han comenzado.
    prehide();

    window.addEventListener(ACTIVE_EVENT, onActivePanel);
    window.addEventListener("portfolio:prepare-panel", onPrepare);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });

    observer = new IntersectionObserver(updateVisibility, {
      threshold: 0,
      rootMargin: "-4% -4% -4% -4%",
    });
    observer.observe(panel);
    raf = requestAnimationFrame(updateVisibility);
    updateVisibility();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(ACTIVE_EVENT, onActivePanel);
      window.removeEventListener("portfolio:prepare-panel", onPrepare);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", onViewportChange);
      observer?.disconnect();
      clearOverlay({ reset: true });
    };
  }, []);

  return <div className="page-agent-layer" ref={hostRef} aria-hidden="true" />;
}
