import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 aPosition;
attribute vec3 aColor;
attribute float aSize;
attribute float aSeed;
uniform vec2 uResolution;
uniform float uDpr;
varying vec3 vColor;
varying float vSeed;
void main() {
  vec2 clip = vec2((aPosition.x / uResolution.x) * 2.0 - 1.0, 1.0 - (aPosition.y / uResolution.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = aSize * uDpr;
  vColor = aColor;
  vSeed = aSeed;
}
`;

const FRAGMENT = `
precision mediump float;
varying vec3 vColor;
varying float vSeed;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float diamond = abs(p.x) * (1.08 + 0.18 * sin(vSeed * 31.0)) + abs(p.y) * (0.94 + 0.16 * cos(vSeed * 19.0));
  float edge = 0.5 - smoothstep(0.29, 0.49, diamond);
  if (edge < 0.04) discard;
  float glow = 0.82 + 0.18 * sin(vSeed * 47.0);
  gl_FragColor = vec4(vColor * glow, edge);
}
`;

function shader(gl, type, source) {
  const item = gl.createShader(type);
  gl.shaderSource(item, source);
  gl.compileShader(item);
  if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(item);
    gl.deleteShader(item);
    throw new Error(message || "Particle shader compilation failed");
  }
  return item;
}

function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function makeArtwork(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const scale = Math.min(width / 1180, height / 560);
  const centerX = width / 2;
  const top = height * 0.22;
  const mainSize = Math.max(92, 206 * scale);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${mainSize}px "Space Grotesk", Arial, sans-serif`;
  ctx.shadowColor = "rgba(114,244,229,.36)";
  ctx.shadowBlur = 24 * scale;
  const mainGradient = ctx.createLinearGradient(centerX - mainSize * 1.4, top, centerX + mainSize * 1.4, top + mainSize);
  mainGradient.addColorStop(0, "#f3f7f4");
  mainGradient.addColorStop(.48, "#72f4e5");
  mainGradient.addColorStop(1, "#c9f36a");
  ctx.fillStyle = mainGradient;
  ctx.fillText("GAQV", centerX, top);
  ctx.shadowBlur = 0;

  const lineSize = Math.max(17, 30 * scale);
  ctx.font = `600 ${lineSize}px "DM Mono", "Courier New", monospace`;
  ctx.letterSpacing = `${Math.max(2, 5 * scale)}px`;
  ctx.fillStyle = "#eef4f0";
  ctx.fillText("GABRIEL ALEJANDRO", centerX, top + mainSize * .92);
  ctx.fillStyle = "#72f4e5";
  ctx.fillText("QUISPE VASQUEZ", centerX, top + mainSize * .92 + lineSize * 1.8);

  return canvas;
}

function sampleArtwork(art, step = 3) {
  const ctx = art.getContext("2d", { willReadFrequently: true });
  const pixels = ctx.getImageData(0, 0, art.width, art.height).data;
  const positions = [];
  const colors = [];
  const sizes = [];
  const seeds = [];
  const random = seeded(0x6a09e667);
  for (let y = 0; y < art.height; y += step) {
    for (let x = 0; x < art.width; x += step) {
      const i = (y * art.width + x) * 4;
      const alpha = pixels[i + 3];
      if (alpha < 56) continue;
      positions.push(x, y);
      colors.push(pixels[i] / 255, pixels[i + 1] / 255, pixels[i + 2] / 255);
      sizes.push(1.15 + random() * 1.2);
      seeds.push(random());
    }
  }
  return { positions, colors, sizes, seeds };
}

function makeProgram(gl) {
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "Particle program link failed");
  return program;
}

export function ParticleReveal({ startDelay = 6550, reducedMotion = false }) {
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!canvas || !fallback) return undefined;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const staticMode = reducedMotion || media.matches;
    let gl;
    let program;
    let animationFrame = 0;
    let started = false;
    let disposed = false;
    let points = null;
    let buffers = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let startedAt = 0;
    let impulseUntil = 0;
    const pointerSamples = [];

    const showFallback = () => {
      canvas.style.opacity = "0";
      fallback.classList.add("is-visible");
    };

    const setup = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(bounds.width));
      height = Math.max(280, Math.round(bounds.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      try {
        gl = canvas.getContext("webgl", { alpha: true, antialias: true, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: "low-power" });
        if (!gl) throw new Error("WebGL unavailable");
        program = makeProgram(gl);
        const artwork = makeArtwork(width, height);
        if (!artwork) throw new Error("Canvas 2D unavailable");
        points = sampleArtwork(artwork, width < 600 ? 3.5 : 3);
        const count = points.positions.length / 2;
        const random = seeded(0xbb67ae85);
        const startPositions = new Float32Array(points.positions.length);
        for (let i = 0; i < count; i++) {
          const angle = random() * Math.PI * 2;
          const radius = 6 + random() * 155;
          startPositions[i * 2] = Math.cos(angle) * radius;
          startPositions[i * 2 + 1] = Math.sin(angle) * radius;
        }
        const dynamicPositions = new Float32Array(points.positions.length);
        buffers = {
          position: gl.createBuffer(),
          color: gl.createBuffer(),
          size: gl.createBuffer(),
          seed: gl.createBuffer(),
          base: new Float32Array(points.positions),
          offset: startPositions,
          dynamic: dynamicPositions
        };
        const upload = (buffer, data, usage = gl.STATIC_DRAW) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(gl.ARRAY_BUFFER, data, usage);
        };
        upload(buffers.position, dynamicPositions, gl.DYNAMIC_DRAW);
        upload(buffers.color, new Float32Array(points.colors));
        upload(buffers.size, new Float32Array(points.sizes));
        upload(buffers.seed, new Float32Array(points.seeds));
        gl.useProgram(program);
        const attributes = [
          ["aPosition", buffers.position, 2],
          ["aColor", buffers.color, 3],
          ["aSize", buffers.size, 1],
          ["aSeed", buffers.seed, 1]
        ];
        attributes.forEach(([name, buffer, size]) => {
          const location = gl.getAttribLocation(program, name);
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
        });
        gl.uniform2f(gl.getUniformLocation(program, "uResolution"), width, height);
        gl.uniform1f(gl.getUniformLocation(program, "uDpr"), dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        canvas.style.opacity = "1";
        fallback.classList.remove("is-visible");
      } catch {
        showFallback();
      }
    };

    const draw = (now) => {
      if (disposed || !gl || !points || !buffers) return;
      const elapsed = now - startedAt;
      const progress = Math.min(1, Math.max(0, elapsed / 1650));
      const contraction = Math.pow(1 - progress, 2);
      const count = buffers.base.length / 2;
      const activeSamples = pointerSamples.filter((sample) => now - sample.time < 720);
      pointerSamples.splice(0, pointerSamples.length, ...activeSamples);

      for (let i = 0; i < count; i++) {
        const baseX = buffers.base[i * 2];
        const baseY = buffers.base[i * 2 + 1];
        let x = baseX + buffers.offset[i * 2] * contraction;
        let y = baseY + buffers.offset[i * 2 + 1] * contraction;
        for (let j = 0; j < pointerSamples.length; j++) {
          const sample = pointerSamples[j];
          const dx = x - sample.x;
          const dy = y - sample.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= sample.radius || distance < .001) continue;
          const age = Math.max(0, now - sample.time);
          const decay = 1 - age / 720;
          const falloff = Math.pow(1 - distance / sample.radius, 2);
          const force = falloff * decay * 30;
          const inv = 1 / distance;
          x += dx * inv * force - dy * inv * force * .13;
          y += dy * inv * force + dx * inv * force * .13;
        }
        buffers.dynamic[i * 2] = x;
        buffers.dynamic[i * 2 + 1] = y;
      }

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.position);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, buffers.dynamic);
      gl.drawArrays(gl.POINTS, 0, count);

      if (progress < 1 || now < impulseUntil || pointerSamples.length) {
        animationFrame = requestAnimationFrame(draw);
      } else {
        animationFrame = 0;
      }
    };

    const scheduleReveal = (now) => {
      if (started || disposed) return;
      started = true;
      startedAt = now;
      canvas.classList.add("is-active");
      fallback.classList.add("is-active");
      if (staticMode || !gl) {
        showFallback();
        return;
      }
      animationFrame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event) => {
      if (!started || staticMode || !gl) return;
      const rect = canvas.getBoundingClientRect();
      const pressure = event.pointerType === "touch" ? (event.pressure || .65) : .5;
      pointerSamples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        time: performance.now(),
        radius: 23 + Math.max(0, Math.min(1, pressure)) * 35
      });
      if (pointerSamples.length > 8) pointerSamples.shift();
      impulseUntil = performance.now() + 720;
      if (!animationFrame) animationFrame = requestAnimationFrame(draw);
    };

    setup();
    const resizeObserver = new ResizeObserver(() => {
      if (disposed || started) return;
      if (gl) {
        gl.deleteProgram(program);
        Object.values(buffers || {}).forEach((value) => { if (value && typeof value === "object" && "constructor" in value === false) gl.deleteBuffer(value); });
      }
      setup();
    });
    resizeObserver.observe(canvas);
    const revealTimer = window.setTimeout(() => scheduleReveal(performance.now()), startDelay);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerdown", onPointerMove, { passive: true });
    if (staticMode) {
      fallback.classList.add("is-visible");
      fallback.classList.add("is-active");
    }

    return () => {
      disposed = true;
      window.clearTimeout(revealTimer);
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerMove);
      if (gl) {
        Object.values(buffers || {}).forEach((value) => { if (value && value.buffer === undefined && typeof value === "object") { try { gl.deleteBuffer(value); } catch {} } });
        if (program) gl.deleteProgram(program);
      }
    };
  }, [startDelay, reducedMotion]);

  return <div className="particle-reveal" aria-hidden="true">
    <canvas ref={canvasRef} className="particle-reveal-canvas" />
    <div ref={fallbackRef} className="particle-reveal-fallback">
      <strong>GAQV</strong>
      <span>GABRIEL ALEJANDRO</span>
      <span>QUISPE VASQUEZ</span>
    </div>
  </div>;
}
