import { useEffect, useRef } from "react";

const ROUTE = "M 64 92 H 1376 Q 1392 92 1392 108 V 792 Q 1392 808 1376 808 H 64 Q 48 808 48 792 V 172 Q 48 156 64 156 H 1304 Q 1320 156 1320 172 V 728 Q 1320 744 1304 744 H 136 Q 120 744 120 728 V 252 Q 120 236 136 236 H 1224 Q 1240 236 1240 252 V 648 Q 1240 664 1224 664 H 216 Q 200 664 200 648 V 332 Q 200 316 216 316 H 1144 Q 1160 316 1160 332 V 568 Q 1160 584 1144 584 H 296";

export function JourneyCore() {
  const pathRef = useRef(null);
  const glowRef = useRef(null);
  const pointRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    let frame;
    let length = 0;
    const path = pathRef.current;
    if (path) {
      length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      if (glowRef.current) glowRef.current.style.strokeDasharray = String(length);
    }

    const update = () => {
      if (window.matchMedia("(max-width: 800px)").matches) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--journey-progress", maxScroll > 0 ? (window.scrollY / maxScroll).toFixed(4) : "0");
      }

      if (path && length) {
        const progress = Math.max(0, Math.min(1, Number(getComputedStyle(document.documentElement).getPropertyValue("--journey-progress")) || 0));
        const distance = length * progress;
        const point = path.getPointAtLength(distance);
        path.style.strokeDashoffset = String(length - distance);
        if (glowRef.current) glowRef.current.style.strokeDashoffset = String(length - distance);
        if (pointRef.current) {
          pointRef.current.setAttribute("cx", point.x);
          pointRef.current.setAttribute("cy", point.y);
        }
        if (haloRef.current) {
          haloRef.current.setAttribute("cx", point.x);
          haloRef.current.setAttribute("cy", point.y);
        }
      }
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <div className="journey-core" aria-hidden="true">
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
      <defs>
        <linearGradient id="journeyGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#72f4e5"/>
          <stop offset="48%" stopColor="#8caeff"/>
          <stop offset="100%" stopColor="#c9f36a"/>
        </linearGradient>
        <filter id="journeyGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
      </defs>
      <path className="journey-rail" d={ROUTE}/>
      <path ref={glowRef} className="journey-glow" d={ROUTE} filter="url(#journeyGlow)"/>
      <path ref={pathRef} className="journey-trace" d={ROUTE}/>
      <circle ref={haloRef} className="journey-point-halo" cx="64" cy="92" r="17"/>
      <circle ref={pointRef} className="journey-point" cx="64" cy="92" r="4"/>
    </svg>
  </div>;
}
