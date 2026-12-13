import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

/**
 * Capa de animación "estilo Lusion": scroll con inercia (Lenis), cursor propio,
 * botones magnéticos, palabras gigantes con parallax, titulares con máscara,
 * cortina en las tarjetas de proyecto e inclinación según la velocidad del scroll.
 * Todo se apaga con prefers-reduced-motion y en móvil (App.jsx solo la llama en escritorio).
 */

export function createSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9
  });
  lenis.stop(); // se activa cuando termina el loader
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;
  return () => {
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
    delete window.__lenis;
  };
}

export function initLusion(horizontalTween) {
  const cleanups = [];
  const link = { trigger: null, containerAnimation: horizontalTween };

  // 0. Viaje 3D entre paneles: cada página entra "abriéndose" desde el fondo y sale plegándose hacia atrás.
  const panels = gsap.utils.toArray(".horizontal-panel");
  panels.forEach((panel, i) => {
    if (i > 0) {
      gsap.fromTo(panel, { rotationY: 48, z: -380, scale: .9, opacity: .45, transformOrigin: "0% 50%" }, {
        rotationY: 0, z: 0, scale: 1, opacity: 1, ease: "power2.out", immediateRender: true,
        scrollTrigger: { ...link, trigger: panel, start: "left 100%", end: "left 30%", scrub: .6, invalidateOnRefresh: true }
      });
    }
    if (i < panels.length - 1) {
      gsap.fromTo(panel, { rotationY: 0, z: 0, scale: 1 }, {
        rotationY: -44, z: -420, scale: .9, opacity: .4, transformOrigin: "100% 50%", ease: "power2.in", immediateRender: false,
        scrollTrigger: { ...link, trigger: panel, start: "right 68%", end: "right 0%", scrub: .6, invalidateOnRefresh: true }
      });
    }
  });

  // Capas con profundidad dentro de cada panel (se mueven a distinta velocidad).
  const layer = (selector, from, to, prop = "xPercent") => gsap.utils.toArray(selector).forEach((el, n) => {
    const flip = n % 2 ? -1 : 1;
    gsap.fromTo(el, { [prop]: from * flip }, { [prop]: to * flip, ease: "none",
      scrollTrigger: { ...link, trigger: el.closest(".horizontal-panel"), start: "left right", end: "right left", scrub: true } });
  });
  layer(".section-heading", 12, -12);
  layer(".capabilities-heading", 10, -10);
  layer(".intro-aside", 26, -26);
  layer(".contact-lead", 30, -30);
  layer(".work-section .project-card", 9, -9, "yPercent");
  layer(".capability-row", 6, -6);

  // Líneas de velocidad: aparecen al acelerar el scroll (sensación de viaje/warp).
  const warp = document.createElement("div");
  warp.className = "lx-warp";
  warp.setAttribute("aria-hidden", "true");
  for (let k = 0; k < 14; k++) {
    const line = document.createElement("i");
    line.style.top = `${4 + k * 7 + (k * 37) % 5}%`;
    line.style.height = `${1 + (k % 3)}px`;
    line.style.width = `${28 + (k * 13) % 40}vw`;
    line.style.right = `${-(k * 17) % 30}vw`;
    warp.appendChild(line);
  }
  document.body.appendChild(warp);
  const lenisW = window.__lenis;
  const warpTick = () => {
    const v = lenisW ? Math.min(1, Math.abs(lenisW.velocity) / 55) : 0;
    warp.style.opacity = v < .03 ? 0 : (v * .9).toFixed(3);
    warp.style.setProperty("--warp", (.5 + v * 1.6).toFixed(3));
  };
  gsap.ticker.add(warpTick);
  cleanups.push(() => { gsap.ticker.remove(warpTick); warp.remove(); });

  // 1. Palabras gigantes de fondo: se deslizan a otra velocidad que el panel (profundidad).
  gsap.utils.toArray(".ghost-word").forEach((word) => {
    const panel = word.closest(".horizontal-panel");
    gsap.fromTo(word, { xPercent: Number(word.dataset.from ?? 14) }, {
      xPercent: Number(word.dataset.to ?? -26), ease: "none",
      scrollTrigger: { ...link, trigger: panel, start: "left right", end: "right left", scrub: true }
    });
  });

  // 2. Titulares con máscara: cada línea sube desde debajo de una "ranura".
  gsap.utils.toArray(".mask-title").forEach((title) => {
    let split;
    try { split = new SplitText(title, { type: "lines", linesClass: "lx-line" }); } catch { return; }
    split.lines.forEach((line) => {
      const mask = document.createElement("span");
      mask.className = "lx-mask";
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
    });
    gsap.from(split.lines, {
      yPercent: 120, rotation: 4, transformOrigin: "0% 100%", duration: 1.5, ease: "expo.out", stagger: 0.14,
      scrollTrigger: { ...link, trigger: title, start: "left 88%", toggleActions: "play none none reverse" }
    });
    gsap.to(split.lines, {
      yPercent: -120, rotation: -3, transformOrigin: "0% 0%", ease: "power2.in", stagger: 0.08, immediateRender: false,
      scrollTrigger: { ...link, trigger: title, start: "right 30%", end: "right 4%", scrub: true }
    });
  });

  // 3. Tarjetas de proyecto: cortina que se abre + zoom-out de la ilustración.
  gsap.utils.toArray(".project-art-trigger").forEach((art) => {
    const trigger = { ...link, trigger: art, start: "left 92%", toggleActions: "play none none reverse" };
    gsap.fromTo(art, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: trigger });
    const svg = art.querySelector(".project-visual-svg");
    if (svg) gsap.fromTo(svg, { scale: 1.45 }, { scale: 1, duration: 2, ease: "expo.out", scrollTrigger: trigger });
  });

  // 4. El contenido se inclina según la velocidad del scroll (inercia visible).
  const lenis = window.__lenis;
  if (lenis) {
    const els = gsap.utils.toArray(".project-grid,.intro-layout,.capability-row,.ghost-word");
    const setters = els.map((el) => gsap.quickSetter(el, "skewX", "deg"));
    let current = 0;
    const tick = () => {
      const target = gsap.utils.clamp(-7, 7, -lenis.velocity * 0.22);
      const next = current + (target - current) * 0.12;
      const value = Math.abs(next) < 0.01 ? 0 : next;
      if (value === current) return;
      current = value;
      setters.forEach((set) => set(current));
    };
    gsap.ticker.add(tick);
    cleanups.push(() => { gsap.ticker.remove(tick); els.forEach((el) => gsap.set(el, { skewX: 0 })); });
  }

  // 5. Botones magnéticos.
  [[".navigation-links a", 0.35], [".brand", 0.4], [".contact-main-link", 0.3, "span"], [".text-link", 0.4, "span"]].forEach(([selector, strength, inner]) => {
    gsap.utils.toArray(selector).forEach((host) => {
      const el = inner ? host.querySelector(inner) : host;
      if (!el) return;
      const qx = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1,.45)" });
      const qy = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1,.45)" });
      const move = (e) => {
        const r = host.getBoundingClientRect();
        qx((e.clientX - (r.left + r.width / 2)) * strength);
        qy((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => { qx(0); qy(0); };
      host.addEventListener("mousemove", move);
      host.addEventListener("mouseleave", leave);
      cleanups.push(() => { host.removeEventListener("mousemove", move); host.removeEventListener("mouseleave", leave); gsap.set(el, { x: 0, y: 0 }); });
    });
  });

  // 6. Cursor propio: punto + anillo que crece sobre enlaces y muestra "VER" sobre los proyectos.
  if (window.matchMedia("(pointer:fine)").matches) {
    const root = document.createElement("div");
    root.className = "lx-cursor";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = '<i class="lx-ring"><b class="lx-label">VER</b></i><i class="lx-dot"></i>';
    document.body.appendChild(root);
    document.documentElement.classList.add("lx-cursor-on");
    const ring = root.querySelector(".lx-ring"), dot = root.querySelector(".lx-dot");
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });
    const rx = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3" });
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" }), dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    let shown = false, last = null;
    const move = (e) => {
      if (!shown) { shown = true; gsap.set([ring, dot], { x: e.clientX, y: e.clientY }); root.classList.add("is-visible"); }
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
      if (e.target === last) return;
      last = e.target;
      const t = e.target instanceof Element ? e.target : null;
      root.classList.toggle("is-art", !!t?.closest(".project-art-trigger"));
      root.classList.toggle("is-link", !!t?.closest("a,button"));
      root.classList.toggle("on-light", !!t?.closest(".intro-band,.capabilities-section,.contact-section"));
    };
    const down = () => root.classList.add("is-down"), up = () => root.classList.remove("is-down");
    const out = (e) => { if (!e.relatedTarget) { shown = false; root.classList.remove("is-visible"); } };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseout", out);
    cleanups.push(() => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseout", out);
      document.documentElement.classList.remove("lx-cursor-on");
      root.remove();
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
