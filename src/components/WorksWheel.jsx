"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProjectVisual } from "./VisualSystems.jsx";

const positiveModulo = (value, mod) => ((value % mod) + mod) % mod;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function WorksWheel({ items, onSelect, label = "Selected projects" }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const sourcesRef = useRef([]);
  const positionRef = useRef(0);
  const targetRef = useRef(0);
  const frameRef = useRef(0);
  const animateRef = useRef(null);
  const lastFrameRef = useRef(0);
  const snapTimerRef = useRef(0);
  const dragRef = useRef(null);
  const reducedRef = useRef(false);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [ready, setReady] = useState(false);
  const [centered, setCentered] = useState(0);
  const count = items.length;

  const accessibleItems = useMemo(
    () => items.map((item) => item.title),
    [items]
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reducedRef.current = query.matches; };
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const measure = () => setSize({
      width: element.clientWidth,
      height: element.clientHeight
    });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    sourcesRef.current = [];
    const root = stageRef.current;
    if (!root || !count) return undefined;

    const svgNodes = Array.from(root.querySelectorAll("[data-project-art] svg"));
    const load = async () => {
      const images = await Promise.all(svgNodes.map(async (svg, index) => {
        const clone = svg.cloneNode(true);
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.setAttribute("width", "1280");
        clone.setAttribute("height", "720");
        clone.querySelectorAll("[id]").forEach((node) => {
          const oldId = node.id;
          const newId = oldId + "-canvas-" + index;
          node.id = newId;
          clone.querySelectorAll("[fill], [stroke], [filter], [clip-path]").forEach((ref) => {
            ["fill", "stroke", "filter", "clip-path"].forEach((attribute) => {
              const value = ref.getAttribute(attribute);
              if (value && value.includes("url(#" + oldId + ")")) {
                ref.setAttribute(attribute, value.replaceAll("url(#" + oldId + ")", "url(#" + newId + ")"));
              }
            });
          });
        });
        const markup = new XMLSerializer().serializeToString(clone);
        const blob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const image = new Image();
        image.decoding = "async";
        image.src = url;
        try {
          if (image.decode) await image.decode();
          else await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
          URL.revokeObjectURL(url);
          const bitmap = document.createElement("canvas");
          bitmap.width = 1280;
          bitmap.height = 720;
          const bitmapContext = bitmap.getContext("2d", { alpha: false });
          bitmapContext.drawImage(image, 0, 0, bitmap.width, bitmap.height);
          return bitmap;
        } catch {
          URL.revokeObjectURL(url);
          return null;
        }
      }));
      if (cancelled) return;
      sourcesRef.current = images;
      setReady(images.some(Boolean));
    };
    load();
    return () => { cancelled = true; };
  }, [count, items]);

  const requestDraw = useCallback(() => {
    if (!frameRef.current && animateRef.current) frameRef.current = requestAnimationFrame(animateRef.current);
  }, []);

  const snap = useCallback(() => {
    targetRef.current = Math.round(targetRef.current);
    if (reducedRef.current) {
      positionRef.current = targetRef.current;
      setCentered(positiveModulo(Math.round(positionRef.current), Math.max(count, 1)));
      drawFrame();
    } else requestDraw();
  }, [count, requestDraw]);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const context = contextRef.current || canvas?.getContext("2d", { alpha: false });
    if (context && !contextRef.current) contextRef.current = context;
    const images = sourcesRef.current;
    const width = size.width;
    const height = size.height;
    if (!canvas || !context || !width || !height || !count) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.fillStyle = "#110D09";
    context.fillRect(0, 0, width, height);

    const cardWidth = Math.min(width < 650 ? 0.81 * width : 0.59 * width, 1.18 * height);
    const cardHeight = 0.68 * cardWidth;
    const gap = 0.068 * cardWidth;
    const position = positionRef.current;
    const sliceCount = Math.ceil(cardWidth / 10);
    const sliceWidth = cardWidth / sliceCount;
    const first = Math.floor(position) - 2;
    const last = Math.ceil(position) + 2;

    for (let cardIndex = first; cardIndex <= last; cardIndex++) {
      const image = images[positiveModulo(cardIndex, count)];
      if (!image || !image.width) continue;
      const center = (cardIndex - position) * (cardWidth + gap);
      const cardAngle = center / (2.15 * cardWidth);
      if (Math.abs(cardAngle) > 1.3 + 0.28) continue;
      const sourceRatio = image.width / image.height;
      const targetRatio = cardWidth / cardHeight;
      let cropX = 0, cropY = 0, cropW = image.width, cropH = image.height;
      if (sourceRatio > targetRatio) {
        cropW = image.height * targetRatio;
        cropX = (image.width - cropW) / 2;
      } else {
        cropH = image.width / targetRatio;
        cropY = (image.height - cropH) / 2;
      }

      const centerScale = (1.85) / (1.85 + 2.15 * (1 - Math.cos(cardAngle)));
      const projectedCenterX = width / 2 + 2.15 * cardWidth * Math.sin(cardAngle) * centerScale;
      const projectedHeight = cardHeight * centerScale;
      const labelTitle = items[positiveModulo(cardIndex, count)]?.title || "";
      context.save();
      context.globalAlpha = clamp(0.42 + centerScale * 0.58, 0.45, 1);
      context.textAlign = "center";
      context.textBaseline = "bottom";
      context.font = `600 ${Math.max(10, 17 * centerScale)}px Inter, Arial, sans-serif`;
      context.fillStyle = "#FAF5EF";
      context.shadowColor = "rgba(0,0,0,.72)";
      context.shadowBlur = 9 * centerScale;
      context.fillText(
        labelTitle,
        projectedCenterX,
        (height - projectedHeight) / 2 - 13 * centerScale,
        cardWidth * centerScale * 0.92
      );
      context.restore();

      for (let slice = 0; slice < sliceCount; slice++) {
        const localLeft = slice * sliceWidth - cardWidth / 2;
        const localRight = (slice + 1) * sliceWidth - cardWidth / 2;
        const stripLeft = center + localLeft;
        const stripRight = center + localRight;
        const angleLeft = stripLeft / (2.15 * cardWidth);
        const angleRight = stripRight / (2.15 * cardWidth);
        if (Math.abs(angleLeft) > 1.3 && Math.abs(angleRight) > 1.3) continue;
        const scaleLeft = (1.85 * cardWidth) / (1.85 * cardWidth + 2.15 * cardWidth * (1 - Math.cos(angleLeft)));
        const scaleRight = (1.85 * cardWidth) / (1.85 * cardWidth + 2.15 * cardWidth * (1 - Math.cos(angleRight)));
        const screenLeft = width / 2 + 2.15 * cardWidth * Math.sin(angleLeft) * scaleLeft;
        const screenRight = width / 2 + 2.15 * cardWidth * Math.sin(angleRight) * scaleRight;
        const meanScale = (scaleLeft + scaleRight) / 2;
        const destHeight = cardHeight * meanScale;
        const sourceX = cropX + slice * (cropW / sliceCount);
        const sourceSliceWidth = cropW / sliceCount;
        context.drawImage(
          image,
          sourceX, cropY, sourceSliceWidth + 0.5, cropH,
          screenLeft - 0.2, (height - destHeight) / 2,
          Math.max(0, screenRight - screenLeft) + 0.4, destHeight
        );
      }
    }
  }, [count, size]);

  const animate = useCallback((now) => {
    frameRef.current = 0;
    const dt = lastFrameRef.current ? Math.min(now - lastFrameRef.current, 60) : 16.67;
    lastFrameRef.current = now;
    const difference = targetRef.current - positionRef.current;
    if (reducedRef.current) positionRef.current = targetRef.current;
    else if (Math.abs(difference) < 0.00035) positionRef.current = targetRef.current;
    else positionRef.current += difference * (1 - Math.exp(-dt / 100));

    drawFrame();

    if (Math.abs(targetRef.current - positionRef.current) >= 0.00035) {
      frameRef.current = requestAnimationFrame(animate);
    } else {
      positionRef.current = targetRef.current;
      lastFrameRef.current = 0;
      setCentered(positiveModulo(Math.round(positionRef.current), Math.max(count, 1)));
      drawFrame();
    }
  }, [count, drawFrame]);

  animateRef.current = animate;

  useEffect(() => {
    if (ready && size.width && size.height) {
      drawFrame();
      if (Math.abs(targetRef.current - positionRef.current) > 0.00035) requestDraw();
    }
  }, [ready, size, drawFrame, requestDraw]);

  useEffect(() => () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    window.clearTimeout(snapTimerRef.current);
  }, []);

  const moveBy = useCallback((delta) => {
    targetRef.current = Math.round(targetRef.current) + delta;
    if (reducedRef.current) {
      positionRef.current = targetRef.current;
      setCentered(positiveModulo(Math.round(positionRef.current), Math.max(count, 1)));
      drawFrame();
    } else requestDraw();
  }, [count, drawFrame, requestDraw]);

  // Solo el gesto HORIZONTAL gira la rueda. La rueda vertical pasa libre a la página
  // (antes se cancelaba aquí y el usuario quedaba atrapado en esta sección).
  const onWheel = (event) => {
    if (!stageRef.current) return;
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.2) return;
    const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stageRef.current.clientWidth : 1;
    const pixels = event.deltaX * multiplier;
    if (!pixels) return;
    event.preventDefault();
    targetRef.current += pixels / Math.max(280, 0.48 * size.width);
    requestDraw();
    window.clearTimeout(snapTimerRef.current);
    snapTimerRef.current = window.setTimeout(snap, 180);
  };
  // React registra "wheel" como pasivo: preventDefault() no funcionaba. Se usa un listener nativo no pasivo.
  const wheelRef = useRef(onWheel);
  wheelRef.current = onWheel;
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return undefined;
    const handler = (event) => wheelRef.current(event);
    element.addEventListener("wheel", handler, { passive: false });
    return () => element.removeEventListener("wheel", handler);
  }, []);

  const onPointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragRef.current = { id: event.pointerId, x: event.clientX, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const travel = drag.x - event.clientX;
    if (Math.abs(travel) > 2) drag.moved = true;
    if (drag.moved) {
      targetRef.current += (drag.lastX === undefined ? 0 : drag.lastX - event.clientX) / Math.max(180, 0.56 * size.width);
      requestDraw();
    }
    drag.lastX = event.clientX;
    drag.x = event.clientX;
  };

  const onPointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    if (drag.moved) snap();
    else {
      const cardWidth = Math.min(size.width < 650 ? 0.81 * size.width : 0.59 * size.width, 1.18 * size.height);
      const cardHeight = 0.68 * cardWidth;
      const gap = 0.068 * cardWidth;
      const relativeX = event.clientX - stageRef.current.getBoundingClientRect().left - size.width / 2;
      const current = positionRef.current;
      const nearest = Math.round(current + relativeX / (cardWidth + gap));
      const index = positiveModulo(nearest, count);
      if (index === positiveModulo(Math.round(current), count)) onSelect?.(items[index]);
      else {
        targetRef.current += nearest - Math.round(current);
        requestDraw();
      }
    }
  };

  const hiddenSources = items.map((item, index) => (
    <span className="works-wheel-source" data-project-art key={item.number} aria-hidden="true">
      <ProjectVisual type={item.visual} />
    </span>
  ));

  return (
    <section className="works-wheel" aria-label={label}>
      <div
        ref={stageRef}
        className="works-wheel-stage"
        role="region"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onLostPointerCapture={onPointerUp}
        onKeyDown={(event) => {
          // Arriba/abajo quedan libres para cambiar de sección.
          if (event.key === "ArrowRight") { event.preventDefault(); moveBy(1); }
          else if (event.key === "ArrowLeft") { event.preventDefault(); moveBy(-1); }
          else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect?.(items[positiveModulo(Math.round(positionRef.current), count)]); }
        }}
      >
        <canvas ref={canvasRef} className="works-wheel-canvas" aria-hidden="true" />
        <div className="works-wheel-sources" aria-hidden="true">{hiddenSources}</div>
      </div>
      <span className="works-wheel-live sr-only" aria-live="polite" aria-atomic="true">
        {items[centered]?.title || ""}
      </span>
      <span className="sr-only">{accessibleItems.join(", ")}</span>
    </section>
  );
}

export default WorksWheel;
