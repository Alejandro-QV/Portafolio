import { useEffect, useRef } from "react";

const COLS = 28;
const ROWS = 16;
const PAD = 24;
const DIRECTIONS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];
const WAYPOINTS = [
  [2,2],[25,2],[25,13],[2,13],[14,2],[25,7],[14,13],[2,7],
  [7,3],[20,3],[23,10],[5,11],[14,6],[8,13],[19,12],[4,5],
  [23,5],[12,11],[17,2],[2,9],[26,9],[10,2],[17,13],[5,7]
];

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
      if (dx && dy && (blocked.has(y * COLS + nx) || blocked.has(ny * COLS + x))) continue;
      previous.set(next, current);
      queue.push(next);
    }
  }

  if (!previous.has(end)) return [];
  const route = [];
  for (let node = end; node !== -1; node = previous.get(node)) route.push(node);
  return route.reverse();
}

function getTarget(phase, blocked, start) {
  const [tx, ty] = WAYPOINTS[phase % WAYPOINTS.length];
  const candidates = [];
  for (let index = 0; index < COLS * ROWS; index++) {
    if (blocked.has(index)) continue;
    const x = index % COLS;
    const y = Math.floor(index / COLS);
    candidates.push({ index, score: Math.hypot(x - tx, y - ty) + (start === index ? 100 : 0) });
  }
  candidates.sort((a, b) => a.score - b.score);
  for (const candidate of candidates) {
    const route = findPath(start, candidate.index, blocked);
    if (route.length > 1) return route;
  }
  return [start];
}

function routeLength(points) {
  let length = 0;
  for (let i = 1; i < points.length; i++) length += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  return length;
}

function pointAtDistance(points, distance) {
  if (!points.length) return null;
  if (points.length === 1 || distance <= 0) return points[0];
  let remaining = distance;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const segment = Math.hypot(b.x - a.x, b.y - a.y);
    if (remaining <= segment) {
      const t = segment ? remaining / segment : 1;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    remaining -= segment;
  }
  return points[points.length - 1];
}

function visiblePoints(points, distance) {
  if (!points.length) return [];
  const result = [points[0]];
  let remaining = distance;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const segment = Math.hypot(b.x - a.x, b.y - a.y);
    if (remaining >= segment) {
      result.push(b);
      remaining -= segment;
    } else {
      if (remaining > 0) {
        const t = remaining / segment;
        result.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
      break;
    }
  }
  return result;
}

function alphaOf(color) {
  const values = color.match(/[\d.]+/g)?.map(Number) || [];
  return values.length > 3 ? values[3] : 1;
}

function luminanceOf(color) {
  const values = color.match(/[\d.]+/g)?.map(Number) || [10, 10, 10];
  if (values.length < 3) return 0;
  const channels = values.slice(0, 3).map(value => {
    const channel = value / 255;
    return channel <= .04045 ? channel / 12.92 : Math.pow((channel + .055) / 1.055, 2.4);
  });
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}

function backgroundAt(x, y) {
  let element = document.elementFromPoint(x, y);
  while (element && element !== document.documentElement) {
    const style = getComputedStyle(element);
    const imageColor = style.backgroundImage.match(/rgba?\([^)]*\)/)?.[0];
    if (imageColor) return imageColor;
    if (style.backgroundColor && alphaOf(style.backgroundColor) > .08) return style.backgroundColor;
    element = element.parentElement;
  }
  return getComputedStyle(document.body).backgroundColor || "rgb(8, 12, 20)";
}

export function JourneyCore() {
  const lineRef = useRef(null);
  const glowRef = useRef(null);
  const pointRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    let lastPhase = -1;
    let lastProgress = 0;
    let startCell = Math.floor(ROWS * .5) * COLS + 1;
    let committed = [];
    let activeRoute = [];
    let activePoints = [];
    let activeLength = 0;
    let lastWidth = window.innerWidth;
    let lastHeight = window.innerHeight;
    let currentColor = "#73f4e5";
    const svg = lineRef.current?.ownerSVGElement;
    const polyline = lineRef.current;
    const glow = glowRef.current;
    const dot = pointRef.current;
    const halo = haloRef.current;

    const dimensionsChanged = () => lastWidth !== window.innerWidth || lastHeight !== window.innerHeight;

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

    const planPhase = (phase) => {
      const { width, height } = { width: window.innerWidth, height: window.innerHeight };
      const blocked = blockedCells(width, height);
      if (blocked.has(startCell)) {
        const origin = cellPoint(startCell, width, height);
        let nearest = null;
        let best = Infinity;
        for (let i = 0; i < COLS * ROWS; i++) {
          if (blocked.has(i)) continue;
          const p = cellPoint(i, width, height);
          const d = Math.hypot(p.x - origin.x, p.y - origin.y);
          if (d < best) { best = d; nearest = i; }
        }
        if (nearest !== null) startCell = nearest;
      }
      const route = getTarget(phase, blocked, startCell);
      if (route.length > 1) {
        activeRoute = route;
        activePoints = route.map(index => cellPoint(index, width, height));
        activeLength = routeLength(activePoints);
        startCell = route[route.length - 1];
      } else {
        activeRoute = [startCell];
        activePoints = [cellPoint(startCell, width, height)];
        activeLength = 0;
      }
      lastWidth = width;
      lastHeight = height;
    };

    const draw = (progress) => {
      const phaseCount = WAYPOINTS.length;
      const scaled = Math.min(phaseCount, Math.max(0, progress * phaseCount));
      const phase = Math.min(phaseCount - 1, Math.floor(scaled));
      const phaseProgress = scaled >= phaseCount ? 1 : scaled - phase;

      if (lastPhase === -1) {
        committed = [cellPoint(startCell, window.innerWidth, window.innerHeight)];
        planPhase(0);
        lastPhase = 0;
      }

      if (phase > lastPhase) {
        const completed = activePoints.slice(1);
        committed.push(...completed);
        for (let next = lastPhase + 1; next <= phase; next++) {
          planPhase(next);
          if (next < phase) committed.push(...activePoints.slice(1));
        }
        lastPhase = phase;
      } else if (dimensionsChanged()) {
        const width = window.innerWidth;
        const height = window.innerHeight;
        committed = committed.map(point => ({ x: point.x / lastWidth * width, y: point.y / lastHeight * height }));
        activePoints = activeRoute.map(index => cellPoint(index, width, height));
        activeLength = routeLength(activePoints);
        lastWidth = width;
        lastHeight = height;
      }

      const revealDistance = activeLength * phaseProgress;
      const currentSegment = visiblePoints(activePoints, revealDistance);
      const points = [...committed, ...currentSegment];
      const current = pointAtDistance(activePoints, revealDistance) || points[points.length - 1];
      if (svg) svg.setAttribute("viewBox", `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const serialized = points.map(point => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
      polyline?.setAttribute("points", serialized);
      glow?.setAttribute("points", serialized);
      if (current) {
        dot?.setAttribute("cx", current.x);
        dot?.setAttribute("cy", current.y);
        halo?.setAttribute("cx", current.x);
        halo?.setAttribute("cy", current.y);
        const background = backgroundAt(current.x, current.y);
        const light = luminanceOf(background) > .38;
        currentColor = light ? "#263b78" : "#73f4e5";
        if (polyline) polyline.style.stroke = currentColor;
        if (glow) glow.style.stroke = currentColor;
        if (dot) {
          dot.setAttribute("fill", light ? "#263b78" : "#f4fffc");
          dot.setAttribute("stroke", currentColor);
        }
        halo?.setAttribute("fill", currentColor);
      }
    };

    const update = () => {
      if (window.matchMedia("(max-width: 800px)").matches) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--journey-progress", maxScroll > 0 ? (window.scrollY / maxScroll).toFixed(4) : "0");
      }
      const progress = Math.max(0, Math.min(1, Number(getComputedStyle(document.documentElement).getPropertyValue("--journey-progress")) || 0));
      draw(progress);
      lastProgress = progress;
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
