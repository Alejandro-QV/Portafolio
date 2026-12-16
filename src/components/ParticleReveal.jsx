import { useEffect, useRef } from "react";

function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function createWordMask(width, height) {
  const mask = document.createElement("canvas");
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const scale = Math.min(width / 1180, height / 560);
  const fontSize = Math.max(104, 218 * scale);
  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `500 ${fontSize}px "Space Grotesk", Arial, sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("GAQV", width / 2, height / 2);
  return ctx.getImageData(0, 0, width, height).data;
}

export function ParticleReveal({ startDelay = 0, reducedMotion = false, tools = [] }) {
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!canvas || !fallback) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      fallback.classList.add("is-visible");
      return undefined;
    }

    const staticMode = reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let timer = 0;
    let startedAt = 0;
    let started = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let logoParticles = [];
    let pointer = null;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(280, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mask = createWordMask(width, height);
      if (!mask) {
        fallback.classList.add("is-visible");
        return;
      }
      const random = seeded(0x6a09e667);
      const step = width < 600 ? 3 : 3;
      const next = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = mask[(Math.floor(y) * width + Math.floor(x)) * 4 + 3];
          if (alpha < 36) continue;
          next.push({
            x, y,
            sx: random() * width,
            sy: random() * height,
            radius: 0.78 + random() * 0.32,
            alpha: 0.78 + random() * 0.22,
            hue: random()
          });
        }
      }
      particles = next;
      logoParticles = [];
      const rx = width * (width < 600 ? 0.43 : 0.46);
      const ry = height * (width < 600 ? 0.35 : 0.38);
      tools.forEach((tool) => {
        const image = new Image(); image.crossOrigin = 'anonymous';
        image.onload = () => {
          if (!canvas.isConnected) return;
          const stamp = document.createElement('canvas'); stamp.width = 64; stamp.height = 64;
          const sc = stamp.getContext('2d', { willReadFrequently: true }); if (!sc) return;
          const ratio = Math.min(54 / image.width, 54 / image.height);
          const w = image.width * ratio, h = image.height * ratio;
          sc.drawImage(image, (64-w)/2, (64-h)/2, w, h);
          let data; try { data = sc.getImageData(0,0,64,64).data; } catch { return; }
          const toolIndex = tools.findIndex((entry) => entry.id === tool.id);
          if (toolIndex < 0) return;
          const angle = toolIndex / tools.length * Math.PI * 2 - Math.PI / 2;
          const cx = width/2 + Math.cos(angle)*rx, cy = height/2 + Math.sin(angle)*ry;
          for (let py=0; py<64; py+=4) for (let px=0; px<64; px+=4) {
            const k=(py*64+px)*4, alpha=data[k+3]/255; if(alpha<.25) continue;
            logoParticles.push({ toolId: tool.id, lx:(px-32)*(width<600?.82:1.05), ly:(py-32)*(width<600?.82:1.05), cx,cy, sx:random()*width, sy:random()*height, r:.72+random()*.38, a:alpha, color:'rgb('+data[k]+','+data[k+1]+','+data[k+2]+')', start:1450+index*8 });
          }
        };
        image.src = tool.logo;
      });
    };

    const render = (now) => {
      if (!started) return;
      const elapsed = now - startedAt;
      const progress = Math.min(1, Math.max(0, elapsed / 1900));
      const eased = 1 - Math.pow(1 - progress, 3);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        const x = p.sx + (p.x - p.sx) * eased;
        const y = p.sy + (p.y - p.sy) * eased;
        let px = x;
        let py = y;

        if (pointer) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0.001 && distance < 56) {
            const force = Math.pow(1 - distance / 56, 2) * pointer.strength;
            px += dx / distance * force;
            py += dy / distance * force;
          }
        }

        const tint = p.hue < .52 ? "114,244,229" : "201,243,106";
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `rgb(${tint})`;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const p of logoParticles) {
        const lp = Math.min(1, Math.max(0, (elapsed - p.start) / 1900));
        const travel = 1 - Math.pow(1-lp, 3);
        const tx = p.cx + p.lx;
        const ty = p.cy + p.ly;
        const x = p.sx + (tx-p.sx)*travel;
        const y = p.sy + (ty-p.sy)*travel;
        const collisionFade = lp < .76 ? 1 : Math.max(0, 1 - (lp-.76)/.24);
        ctx.globalAlpha = p.a * collisionFade;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(x,y,p.r,0,Math.PI*2); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      if (elapsed < 3500 || progress < 1 || pointer) {
        if (pointer) {
          pointer.strength *= .91;
          if (pointer.strength < .5) pointer = null;
        }
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const begin = () => {
      if (started) return;
      started = true;
      startedAt = performance.now();
      canvas.classList.add("is-active");
      if (staticMode) {
        for (const p of particles) { p.sx = p.x; p.sy = p.y; }
        render(startedAt + 1900);
      } else {
        raf = requestAnimationFrame(render);
      }
    };

    const onPointer = (event) => {
      if (!started || staticMode) return;
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        strength: event.pointerType === "touch" ? 24 : 18
      };
      if (!raf) raf = requestAnimationFrame(render);
    };

    build();
    const observer = new ResizeObserver(() => {
      if (started) return;
      build();
    });
    observer.observe(canvas);
    if (staticMode) {
      canvas.style.display = "none";
      fallback.classList.add("is-visible");
    } else {
      fallback.classList.remove("is-visible");
      timer = window.setTimeout(begin, Math.max(0, startDelay));
    }
    canvas.addEventListener("pointermove", onPointer, { passive: true });
    canvas.addEventListener("pointerdown", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerdown", onPointer);
    };
  }, [startDelay, reducedMotion, tools]);

  return <div className="particle-reveal" aria-hidden="true">
    <canvas ref={canvasRef} className="particle-reveal-canvas" />
    <div ref={fallbackRef} className="particle-reveal-fallback"><strong>GAQV</strong></div>
  </div>;
}
