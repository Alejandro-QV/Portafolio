"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProjectVisual } from "./VisualSystems.jsx";

const CARD_H = 0.42;
const CARD_MAX_W = 0.38;
const CARD_RATIO = 1.45;
const STEP = 34;
const DRUM = 1.55;
const LENS = 3.0;
const RING_R = 0.92;
const BOW = 1.45;
const WHEEL_UNITS = 900;
const SETTLE = 140;
const EASE = 0.12;
const CULL = 1.6;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (deg) => deg * Math.PI / 180;
const bowAt = (deg, bow) => -bow * (1 - Math.cos(rad(deg)));

function place(ringDeg, drumDeg, ringR, drumR, bow, m) {
  return `translateX(${m * bowAt(drumDeg, bow)}px) rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px) rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`;
}

export function WorksWheel({ items, onSelect, label = "Obras '26" }) {
  const stageRef = useRef(null);
  const wheelRef = useRef(null);
  const cardsRef = useRef([]);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const turn = useRef(1);
  const target = useRef(1);
  const wake = useRef(() => {});
  const drag = useRef(null);
  const dragged = useRef(false);
  const taken = useRef(false);
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [reduced, setReduced] = useState(false);
  const count = items.length;
  const last = Math.max(count - 1, 0);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener?.("change", read);
    return () => query.removeEventListener?.("change", read);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const metrics = useMemo(() => {
    const { w, h } = stage;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const ringR = cardH * RING_R;
    const ringScale = count ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1) : 1;
    return { cardW, cardH, ringR, ringScale, drumR: cardH * DRUM, bow: cardH * BOW, depth: cardH * LENS, title: Math.max(cardH * 0.124, 16), index: Math.max(cardH * 0.04, 11) };
  }, [stage, count]);

  useEffect(() => {
    if (!stage.h) return;
    const { ringR, ringScale, drumR, bow } = metrics;
    let frame = 0;
    let then = 0;

    const paint = () => {
      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);
      if (wheelRef.current) wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      for (let i = 0; i < count; i++) {
        const card = cardsRef.current[i];
        if (!card) continue;
        const d = i - pos;
        card.style.transform = place(d * (360 / count), d * STEP, ringR, drumR, bow, m);
        const hidden = m > 0.5 && Math.abs(d) > CULL;
        card.style.opacity = hidden ? "0" : "1";
        card.style.visibility = hidden ? "hidden" : "visible";
        card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        const face = card.firstElementChild;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }
      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);
      return clamp(Math.round(pos), 0, last);
    };

    const step = (now) => {
      frame = 0;
      const dt = then ? Math.min((now - then) / 1000, 0.1) : 1 / 60;
      then = now;
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : 1 - Math.pow(1 - EASE, dt * 60));
      const near = paint();
      setActive((prev) => prev === near ? prev : near);
      if (turn.current !== target.current) frame = requestAnimationFrame(step);
      else then = 0;
    };

    wake.current = () => { if (!frame) frame = requestAnimationFrame(step); };
    paint();
    wake.current();
    return () => { cancelAnimationFrame(frame); wake.current = () => {}; };
  }, [metrics, stage.h, count, last, reduced]);

  const to = useCallback((next) => {
    target.current = clamp(next, 0, last + 1);
    wake.current();
  }, [last]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !count) return;
    let settling = 0;
    let from = null;
    const onWheel = (event) => {
      const dy = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * el.clientHeight : event.deltaY;
      const next = target.current + dy / WHEEL_UNITS;
      if (next > 0 && next < last + 1) event.preventDefault();
      taken.current = true;
      if (from === null) from = Math.round(target.current);
      to(next);
      window.clearTimeout(settling);
      settling = window.setTimeout(() => {
        const start = from ?? 0;
        const moved = target.current - start;
        const near = Math.round(target.current);
        from = null;
        if (moved > 0.04) to(Math.max(near, start + 1));
        else if (moved < -0.04) to(Math.min(near, start - 1));
        else to(near);
      }, SETTLE);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => { el.removeEventListener("wheel", onWheel); window.clearTimeout(settling); };
  }, [to, last, count]);

  const beginDrag = (event) => {
    if (event.button !== 0) return;
    const px = Math.max(event.currentTarget.getBoundingClientRect().height * 0.45, 1);
    drag.current = { id: event.pointerId, y: event.clientY, start: event.clientY, px, from: Math.round(target.current), moved: false };
    dragged.current = false;
  };

  const moveDrag = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    if (!d.moved) {
      if (Math.abs(event.clientY - d.start) < 4) return;
      d.moved = true;
      dragged.current = true;
      taken.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    to(target.current + (d.y - event.clientY) / d.px);
    d.y = event.clientY;
  };

  const endDrag = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!d.moved) return;
    const moved = target.current - d.from;
    const near = Math.round(target.current);
    if (moved > 0.1) to(Math.max(near, d.from + 1));
    else if (moved < -0.1) to(Math.min(near, d.from - 1));
    else to(near);
    window.setTimeout(() => { dragged.current = false; }, 0);
  };

  return (
    <section className="works-wheel" aria-label={label}>
      <div
        ref={stageRef}
        className="works-wheel-stage"
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={count ? `work-wheel-${active}` : undefined}
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={() => { if (drag.current?.moved) to(Math.round(target.current)); drag.current = null; dragged.current = false; }}
        onClickCapture={(event) => { if (dragged.current) { dragged.current = false; event.preventDefault(); event.stopPropagation(); } }}
        onKeyDown={(event) => {
          const at = Math.round(target.current);
          if (event.key === "ArrowDown") to(at + 1);
          else if (event.key === "ArrowUp") to(at - 1);
          else if (event.key === "Home") to(0);
          else if (event.key === "End") to(last + 1);
          else if (event.key === "Enter" && at >= 1) onSelect?.(items[at - 1]);
          else return;
          taken.current = true;
          event.preventDefault();
        }}
      >
        <div ref={wheelRef} className="works-wheel-ring">
          {items.map((item, index) => (
            <button
              key={item.number}
              id={`work-wheel-${index}`}
              ref={(node) => { cardsRef.current[index] = node; }}
              type="button"
              className={`works-wheel-card project-art--${item.visual}`}
              role="option"
              tabIndex={-1}
              style={{ width: metrics.cardW, height: metrics.cardH, marginLeft: -metrics.cardW / 2, marginTop: -metrics.cardH / 2 }}
              aria-label={`Mostrar ${item.title}`}
              aria-selected={index === active}
              onClick={() => {
                if (Math.round(target.current) === index + 1) onSelect?.(item);
                else { taken.current = true; to(index + 1); }
              }}
            >
              <span className="works-wheel-face">
                <span className="works-wheel-art-grid" />
                <ProjectVisual type={item.visual} />
                <span className="works-wheel-card-title">{item.title}</span>
                <span className="works-wheel-action">↗ VER</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div ref={labelRef} className="works-wheel-label" style={{ fontSize: metrics.title }}>{label}</div>
      <div ref={titleRef} className="works-wheel-title" style={{ fontSize: metrics.title }}>{items[active]?.title}</div>
      <ol className="works-wheel-index" style={{ fontSize: metrics.index }}>
        {items.map((item, index) => (
          <li key={item.number}>
            <button type="button" aria-current={index === active || undefined} onClick={() => { taken.current = true; to(index + 1); }}>{item.title}</button>
          </li>
        ))}
      </ol>
      <div className="works-wheel-hint">SCROLL / DRAG TO EXPLORE <span>↓</span></div>
    </section>
  );
}

export default WorksWheel;
