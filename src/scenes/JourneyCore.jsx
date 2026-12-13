import { useEffect, useRef } from "react";

export function JourneyCore() {
  const pathRef = useRef(null);
  const glowRef = useRef(null);
  const pointRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    let frame;
    const update = () => {
      const path = pathRef.current;
      if (window.matchMedia("(max-width: 800px)").matches) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--journey-progress", maxScroll > 0 ? (window.scrollY / maxScroll).toFixed(4) : "0");
      }
      if (path) {
        const progress = Math.max(0, Math.min(1, Number(getComputedStyle(document.documentElement).getPropertyValue("--journey-progress")) || 0));
        const length = path.getTotalLength();
        const point = path.getPointAtLength(length * progress);
        path.style.strokeDasharray = String(length);
        path.style.strokeDashoffset = String(length * (1 - progress));
        if (glowRef.current) {
          glowRef.current.style.strokeDasharray = String(length);
          glowRef.current.style.strokeDashoffset = String(length * (1 - progress));
        }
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
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
      <defs>
        <linearGradient id="journeyGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#72f4e5"/>
          <stop offset="48%" stopColor="#8caeff"/>
          <stop offset="100%" stopColor="#c9f36a"/>
        </linearGradient>
        <filter id="journeyGlow" x="-100%" y="-300%" width="300%" height="700%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
      </defs>
      <path className="journey-rail" d="M0 37 C180 37 190 25 360 25 S540 48 720 37 S900 25 1080 25 S1260 45 1440 37"/>
      <path ref={glowRef} className="journey-glow" d="M0 37 C180 37 190 25 360 25 S540 48 720 37 S900 25 1080 25 S1260 45 1440 37" filter="url(#journeyGlow)"/>
      <path ref={pathRef} className="journey-trace" d="M0 37 C180 37 190 25 360 25 S540 48 720 37 S900 25 1080 25 S1260 45 1440 37"/>
      <circle ref={haloRef} className="journey-point-halo" cx="0" cy="37" r="13"/>
      <circle ref={pointRef} className="journey-point" cx="0" cy="37" r="3.4"/>
    </svg>
  </div>;
}
