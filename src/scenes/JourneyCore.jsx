import { useEffect, useRef } from "react";

const COLS = 28;
const ROWS = 16;
const PAD = 18;
const DIRECTIONS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];

function cellPoint(index, width, height) {
  const x = index % COLS;
  const y = Math.floor(index / COLS);
  return { x: (x + .5) * width / COLS, y: (y + .5) * height / ROWS };
}

function findPath(start, end, blocked) {
  if (start === end) return [start];
  const queue = [start];
  const previous = new Map([[start, -1]]);
  let cursor = 0;

  while (cursor < queue.length) {
    const current = queue[cursor++];
    if (current === end) break;
    const x = current % COLS;
    const y = Math.floor(current / COLS);
    for (const [dx, dy] of DIRECTIONS) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) continue;
      const next = ny * COLS + nx;
      if (blocked.has(next) || previous.has(next)) continue;
      if (dx && dy) {
        if (blocked.has(y * COLS + nx) || blocked.has(ny * COLS + x)) continue;
      }
      previous.set(next, current);
      queue.push(next);
    }
  }

  if (!previous.has(end)) return [];
  const route = [];
  for (let node = end; node !== -1; node = previous.get(node)) route.push(node);
  return route.reverse();
}

function getLuminance(color) {
  const values = color.match(/[\\d.]+/g)?.map(Number) || [10, 10, 10];
  if (values.length < 3) return 0;
  const rgb = values.slice(0, 3).map(value => {
    const channel = value / 255;
    return channel <= .04045 ? channel / 12.92 : Math.pow((channel + .055) / 1.055, 2.4);
  });
  return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
}

export function JourneyCore() {
  const lineRef = useRef(null);
  const glowRef = useRef(null);
  const pointRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    let lastProgress = -1;
    let lastPoint = null;
    let trail = [];
    let lastLayout = 0;
    let currentColor = "#72f4e5";
    const svg = lineRef.current?.ownerSVGElement;
    const polyline = lineRef.current;
    const glow = glowRef.current;
    const dot = pointRef.current;
    const halo = haloRef.current;

    const dimensions = () => ({ width: window.innerWidth, height: window.innerHeight });
    const blockedCells = (width, height) => {
      const blocked = new Set();
      const selectors = "h1,h2,h3,h4,p,a,button,img,video,article,.hero-content,.hero-copy,.hero-title,.hero-subtitle,.navigation,.site-nav,.project-art,.profile-orbit,.capability-signal,.section-kicker,.intro-meta,.panel-index,.contact-top,.contact-bottom,.manifesto-kicker,.manifesto-bottom,.art-index,.project-tags,.capability-number,.capability-copy,.profile-coordinate";
      document.querySelectorAll(selectors).forEach(element => {
        if (element.closest(".journey-core")) return;
        const rect = element.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2 || rect.right < 0 || rect.bottom < 0 || rect.left > width || rect.top > height) return;
        const left = Math.max(0, rect.left - PAD);
        const right = Math.min(width, rect.right + PAD);
        const top = Math.max(0, rect.top - PAD);
        const bottom = Math.min(height, rect.bottom + PAD);
        const x0 = Math.max(0, Math.floor(left / width * COLS));
        const x1 = Math.min(COLS - 1, Math.floor(right / width * COLS));
        const y0 = Math.max(0, Math.floor(top / height * ROWS));
        const y1 = Math.min(ROWS - 1, Math.floor(bottom / height * ROWS));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) blocked.add(y * COLS + x);
      });
      return blocked;
    };

    const getTarget = (progress, blocked, start) => {
      const phase = Math.floor(progress * 34);
      const preferred = [
        [2,2],[25,2],[25,13],[2,13],[14,2],[25,7],[14,13],[2,7],
        [7,3],[20,3],[23,10],[5,11],[14,6],[8,13],[19,12],[4,5],
        [23,5],[12,11],[17,2],[2,9],[26,9],[10,2],[17,13],[5,7]
      ];
      const [tx, ty] = preferred[phase % preferred.length];
      const candidates = [];
      for (let index = 0; index < COLS * ROWS; index++) {
        if (blocked.has(index)) continue;
        const x = index % COLS;
        const y = Math.floor(index / COLS);
        const score = Math.hypot(x - tx, y - ty) + (start === index ? 100 : 0);
        candidates.push({ index, score });
      }
      candidates.sort((a, b) => a.score - b.score);
      for (const candidate of candidates.slice(0, 18)) {
        if (findPath(start, candidate.index, blocked).length) return candidate.index;
      }
      return candidates[0]?.index ?? start;
    };

    const chooseColor = (progress) => {
      const panels = [...document.querySelectorAll(".horizontal-panel")];
      const panel = panels.find(item => {
        const rect = item.getBoundingClientRect();
        return rect.left <= window.innerWidth * .5 && rect.right >= window.innerWidth * .5;
      }) || panels[0];
      const background = panel ? getComputedStyle(panel).backgroundColor : getComputedStyle(document.body).backgroundColor;
      const light = getLuminance(background) > .42;
      currentColor = light ? "#283c78" : "#73f4e5";
      [polyline, glow, dot, halo].forEach(element => {
        if (!element) return;
        element.style.color = currentColor;
      });
      if (polyline) polyline.style.stroke = currentColor;
      if (glow) glow.style.stroke = currentColor;
      if (dot) {
        dot.setAttribute("fill", light ? "#24366b" : "#f3fffb");
        dot.setAttribute("stroke", currentColor);
      }
      if (halo) halo.setAttribute("fill", currentColor);
    };

    const update = () => {
      const mobile = window.matchMedia("(max-width: 800px)").matches;
      if (mobile) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--journey-progress", maxScroll > 0 ? (window.scrollY / maxScroll).toFixed(4) : "0");
      }

      const progress = Math.max(0, Math.min(1, Number(getComputedStyle(document.documentElement).getPropertyValue("--journey-progress")) || 0));
      const { width, height } = dimensions();
      const layoutChanged = Math.abs(progress - lastProgress) > .0015 || performance.now() - lastLayout > 240;
      if (layoutChanged) {
        const blocked = blockedCells(width, height);
        if (lastPoint === null) {
          const startX = 1;
          const startY = Math.floor(ROWS * .5);
          const start = startY * COLS + startX;
          lastPoint = blocked.has(start) ? getTarget(0, blocked, start) : start;
          const initial = cellPoint(lastPoint, width, height);
          trail = [initial];
        } else {
          if (blocked.has(lastPoint)) {
            const previous = cellPoint(lastPoint, width, height);
            let nearest = null;
            let nearestDistance = Infinity;
            for (let index = 0; index < COLS * ROWS; index++) {
              if (blocked.has(index)) continue;
              const candidate = cellPoint(index, width, height);
              const distance = Math.hypot(candidate.x - previous.x, candidate.y - previous.y);
              if (distance < nearestDistance) { nearestDistance = distance; nearest = index; }
            }
            if (nearest !== null) lastPoint = nearest;
          }
          const target = getTarget(progress, blocked, lastPoint);
          const route = findPath(lastPoint, target, blocked);
          trail = route.map(index => cellPoint(index, width, height));
          if (route.length > 1) lastPoint = target;
        }
        if (svg) svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        const points = trail.map(point => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
        if (polyline) polyline.setAttribute("points", points);
        if (glow) glow.setAttribute("points", points);
        const current = trail[trail.length - 1];
        if (current) {
          if (dot) { dot.setAttribute("cx", current.x); dot.setAttribute("cy", current.y); }
          if (halo) { halo.setAttribute("cx", current.x); halo.setAttribute("cy", current.y); }
        }
        chooseColor(progress);
        lastProgress = progress;
        lastLayout = performance.now();
      }
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <div className="journey-core" aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="journeyGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.4"/>
        </filter>
      </defs>
      <polyline ref={glowRef} className="journey-glow" points="" fill="none" filter="url(#journeyGlow)"/>
      <polyline ref={lineRef} className="journey-trace" points="" fill="none"/>
      <circle ref={haloRef} className="journey-point-halo" cx="0" cy="0" r="1.2"/>
      <circle ref={pointRef} className="journey-point" cx="0" cy="0" r=".42"/>
    </svg>
  </div>;
}
