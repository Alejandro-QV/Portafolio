import { useEffect, useRef } from "react";

function luminance(color) {
  const values = color.match(/[\\d.]+/g)?.map(Number) || [8, 12, 20];
  if (values.length < 3) return 0;
  const linear = values.slice(0, 3).map(value => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function alpha(color) {
  const values = color.match(/[\\d.]+/g)?.map(Number) || [];
  return values.length > 3 ? values[3] : 1;
}

function colorAt(x, y) {
  let node = document.elementFromPoint(x, y);
  while (node && node !== document.documentElement) {
    const style = getComputedStyle(node);
    const imageColor = style.backgroundImage.match(/rgba?\\([^)]*\\)/)?.[0];
    if (imageColor && alpha(imageColor) > 0.08) return imageColor;
    if (style.backgroundColor && alpha(style.backgroundColor) > 0.08) return style.backgroundColor;
    node = node.parentElement;
  }
  return getComputedStyle(document.body).backgroundColor || "rgb(8,12,20)";
}

function buildPerimeter(width, height) {
  const inset = Math.max(24, Math.min(42, width * 0.028));
  const top = Math.max(82, Math.min(112, height * 0.13));
  const bottom = height - inset;
  const left = inset;
  const right = width - inset;
  const midY = height * 0.53;
  const upperY = height * 0.28;
  const lowerY = height * 0.76;

  return [
    `M ${left + 18} ${bottom}`,
    `C ${left + 4} ${bottom}, ${left} ${bottom - 12}, ${left} ${bottom - 34}`,
    `L ${left} ${lowerY}`,
    `C ${left} ${lowerY - 30}, ${left + 15} ${midY + 42}, ${left + 15} ${midY}`,
    `L ${left + 15} ${upperY}`,
    `C ${left + 15} ${top + 12}, ${left + 28} ${top}, ${left + 52} ${top}`,
    `L ${width * 0.34} ${top}`,
    `C ${width * 0.40} ${top}, ${width * 0.42} ${top + 18}, ${width * 0.49} ${top + 18}`,
    `L ${width * 0.78} ${top + 18}`,
    `C ${right - 10} ${top + 18}, ${right} ${top + 8}, ${right} ${top + 36}`,
    `L ${right} ${upperY}`,
    `C ${right} ${upperY + 35}, ${right - 18} ${midY - 22}, ${right - 18} ${midY + 12}`,
    `L ${right - 18} ${lowerY}`,
    `C ${right - 18} ${lowerY + 28}, ${right - 5} ${bottom - 18}, ${right - 34} ${bottom - 18}`,
    `L ${width * 0.70} ${bottom - 18}`,
    `C ${width * 0.64} ${bottom - 18}, ${width * 0.62} ${bottom - 4}, ${width * 0.55} ${bottom - 4}`,
    `L ${width * 0.24} ${bottom - 4}`,
    `C ${width * 0.17} ${bottom - 4}, ${width * 0.16} ${bottom}, ${left + 18} ${bottom}`
  ].join(" ");
}

export function JourneyCore() {
  const pathRef = useRef(null);
  const glowRef = useRef(null);
  const dotRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    let pathLength = 0;
    let lastWidth = 0;
    let lastHeight = 0;
    let lastProgress = -1;
    let lastColor = "";
    const path = pathRef.current;
    const glow = glowRef.current;
    const dot = dotRef.current;
    const halo = haloRef.current;
    const svg = path?.ownerSVGElement;

    const updatePath = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (!svg || !path) return;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const route = buildPerimeter(width, height);
      path.setAttribute("d", route);
      glow?.setAttribute("d", route);
      pathLength = path.getTotalLength();
      [path, glow].forEach(line => {
        if (!line) return;
        line.style.strokeDasharray = `${pathLength} ${pathLength}`;
        line.style.strokeDashoffset = pathLength;
      });
      lastWidth = width;
      lastHeight = height;
      lastProgress = -1;
    };

    const update = () => {
      if (window.matchMedia("(max-width: 800px)").matches) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty(
          "--journey-progress",
          maxScroll > 0 ? (window.scrollY / maxScroll).toFixed(5) : "0"
        );
      }

      if (lastWidth !== window.innerWidth || lastHeight !== window.innerHeight || !pathLength) updatePath();

      const progress = Math.max(0, Math.min(1,
        Number(getComputedStyle(document.documentElement).getPropertyValue("--journey-progress")) || 0
      ));

      if (Math.abs(progress - lastProgress) > 0.00001) {
        const distance = pathLength * progress;
        path.style.strokeDashoffset = String(pathLength - distance);
        if (glow) glow.style.strokeDashoffset = String(pathLength - distance);
        const point = path.getPointAtLength(Math.max(0, Math.min(pathLength, distance)));
        dot?.setAttribute("cx", point.x);
        dot?.setAttribute("cy", point.y);
        halo?.setAttribute("cx", point.x);
        halo?.setAttribute("cy", point.y);

        const background = colorAt(point.x, point.y);
        const lightBackground = luminance(background) > 0.36;
        const nextColor = lightBackground ? "#263b78" : "#73f4e5";
        if (nextColor !== lastColor) {
          path.style.stroke = nextColor;
          if (glow) glow.style.stroke = nextColor;
          if (dot) {
            dot.style.stroke = nextColor;
            dot.style.fill = lightBackground ? "#263b78" : "#f5fffc";
          }
          if (halo) halo.style.fill = nextColor;
          lastColor = nextColor;
        }
        lastProgress = progress;
      }

      frame = requestAnimationFrame(update);
    };

    updatePath();
    frame = requestAnimationFrame(update);
    window.addEventListener("resize", updatePath);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updatePath);
    };
  }, []);

  return <div className="journey-core" aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="journeyGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.8"/>
        </filter>
      </defs>
      <path ref={glowRef} className="journey-glow" d="" fill="none" filter="url(#journeyGlow)"/>
      <path className="journey-trace" d="" fill="none" ref={pathRef} />
      <circle ref={haloRef} className="journey-point-halo" cx="0" cy="0" r="9"/>
      <circle ref={dotRef} className="journey-point" cx="0" cy="0" r="3.2"/>
    </svg>
  </div>;
}
