import React from "react";

/* "Technology as a language": IDEA → LOGIC → SYSTEM.
   Las dos entradas (idea y lógica) alimentan un cubo-traductor y de él sale un sistema que llega al mundo real.
   Abajo, una línea de tiempo INPUT → TRANSFORM → OUTPUT se enciende en secuencia. */
const IDEA = "M170 134H196C214 134 220 176 240 198";
const LOGIC = "M170 250H236";
const OUT = "M410 232H470";
const GLYPHS = [["{ }", 250, 78], ["</>", 392, 92], ["01 10", 600, 128], ["=>", 440, 352], ["#", 196, 330], ["( )", 70, 360]];

export function AboutGraphic() {
  return <svg className="visual-art visual-art-about" viewBox="0 0 700 500" role="presentation">
    <defs>
      <linearGradient id="abTop" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eef6df" /><stop offset="1" stopColor="#c6dcae" /></linearGradient>
      <linearGradient id="abLeft" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a9c79a" /><stop offset="1" stopColor="#7ea481" /></linearGradient>
      <linearGradient id="abRight" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6f9473" /><stop offset="1" stopColor="#456c55" /></linearGradient>
      <linearGradient id="langSystem" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b6a4d5" /><stop offset="1" stopColor="#51436c" /></linearGradient>
      <radialGradient id="abCore"><stop stopColor="#ffffff" stopOpacity=".95" /><stop offset=".45" stopColor="#d9f2b6" stopOpacity=".6" /><stop offset="1" stopColor="#d9f2b6" stopOpacity="0" /></radialGradient>
      <radialGradient id="abHalo"><stop stopColor="#9fc67a" stopOpacity=".32" /><stop offset="1" stopColor="#9fc67a" stopOpacity="0" /></radialGradient>
    </defs>

    <circle cx="320" cy="232" r="190" fill="url(#abHalo)" />
    <g className="ab-rot"><circle cx="320" cy="232" r="176" fill="none" stroke="#78966a" strokeOpacity=".4" strokeDasharray="2 9" /></g>
    <g className="ab-rot ab-rot-r"><circle cx="320" cy="232" r="214" fill="none" stroke="#9b8bd2" strokeOpacity=".3" strokeDasharray="1 12" /></g>

    {GLYPHS.map(([t, x, y], i) => <text key={t} className="ab-glyph" x={x} y={y} style={{ animationDelay: `${-i * 1.3}s` }} fill={i % 2 ? "#8a76bd" : "#5f7f55"} fontSize="15" fontFamily="monospace">{t}</text>)}
    <text x="30" y="82" fill="#3b5b40" fontSize="10" fontFamily="monospace" letterSpacing="1.5">INPUT</text>

    {/* conexiones (detrás del cubo) */}
    <g fill="none" stroke="#526f50" strokeWidth="2">
      <path className="v-march a-dash a-dash14" d={IDEA} /><path className="v-march a-dash a-dash14" d={LOGIC} />
      <path className="v-march a-dash a-dash14" d={OUT} stroke="#7a5fb0" strokeWidth="3" />
    </g>

    {/* tarjetas de entrada */}
    <g className="visual-float visual-float-a">
      <rect x="30" y="100" width="140" height="68" rx="9" fill="#f7f5e9" stroke="#78966a" strokeWidth="2" />
      <text x="48" y="124" fill="#3b5b40" fontSize="10" fontFamily="monospace">01 / IDEA</text>
      <text x="48" y="150" fill="#1d3326" fontSize="19" fontWeight="700" fontFamily="monospace">{"{ }"}</text>
      <rect className="ab-caret" x="92" y="136" width="2.2" height="16" fill="#5f8a4a" />
    </g>
    <g className="visual-float visual-float-b">
      <rect x="30" y="216" width="140" height="68" rx="9" fill="#e6edda" stroke="#78966a" strokeWidth="2" />
      <text x="48" y="240" fill="#3b5b40" fontSize="10" fontFamily="monospace">02 / LOGIC</text>
      <path className="cg-draw" pathLength="1" d="M50 258H148" stroke="#557b59" strokeWidth="3" strokeLinecap="round" />
      <path className="cg-draw" pathLength="1" d="M50 269H124" stroke="#557b59" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: ".25s" }} />
    </g>

    {/* cubo traductor */}
    <g className="ab-cube">
      <ellipse className="ab-orbit" cx="320" cy="232" rx="128" ry="42" transform="rotate(-14 320 232)" fill="none" stroke="#78966a" strokeOpacity=".55" strokeDasharray="3 6" />
      <path d="M320 128L410 180L320 232L230 180Z" fill="url(#abTop)" stroke="#365c43" strokeWidth="2" strokeLinejoin="round" />
      <path d="M230 180L320 232V336L230 284Z" fill="url(#abLeft)" stroke="#365c43" strokeWidth="2" strokeLinejoin="round" />
      <path d="M410 180L320 232V336L410 284Z" fill="url(#abRight)" stroke="#365c43" strokeWidth="2" strokeLinejoin="round" />
      <path d="M320 128V232M230 180L410 284M410 180L230 284" stroke="#f3f4df" strokeOpacity=".55" strokeWidth="1.4" />
      <circle className="ab-core" cx="320" cy="232" r="30" fill="url(#abCore)" />
      <g transform="rotate(-14 320 232)"><circle r="4.2" fill="#fff" stroke="#365c43" strokeWidth="1.4"><animateMotion dur="7s" repeatCount="indefinite" path="M448 232A128 42 0 1 1 192 232A128 42 0 1 1 448 232" /></circle></g>
    </g>

    {/* sistema de salida */}
    <g className="visual-float visual-float-b">
      <path d="M470 232L504 170H604L656 232L604 294H504Z" fill="url(#langSystem)" stroke="#4c4165" strokeWidth="2" strokeLinejoin="round" />
      <path className="cg-draw" pathLength="1" d="M524 208H612" stroke="#f0eaf8" strokeWidth="4" strokeLinecap="round" />
      <path className="cg-draw" pathLength="1" d="M524 226H612" stroke="#f0eaf8" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: ".22s" }} />
      <path className="cg-draw" pathLength="1" d="M524 244H590" stroke="#f0eaf8" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: ".44s" }} />
      <circle className="a-ping" cx="627" cy="196" r="4" fill="#9ff0b0" />
      <text x="580" y="278" fill="#f7f0ff" fontSize="10" fontFamily="monospace" textAnchor="middle">03 / SYSTEM</text>
    </g>

    {/* paquetes de datos */}
    <circle r="4" fill="#6f9b4a"><animateMotion dur="3s" repeatCount="indefinite" path={IDEA} /></circle>
    <circle r="4" fill="#6f9b4a"><animateMotion dur="3s" begin=".9s" repeatCount="indefinite" path={LOGIC} /></circle>
    <circle r="5" fill="#a98ce0" stroke="#fff" strokeWidth="1.2"><animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path={OUT} /></circle>

    {/* línea de tiempo */}
    <path d="M60 408H640" stroke="#78966a" strokeOpacity=".45" strokeDasharray="3 8" />
    <path className="cg-draw" pathLength="1" d="M60 408H640" stroke="#5f8a4a" strokeWidth="2.4" strokeLinecap="round" />
    {[[100, "01 INPUT"], [320, "02 TRANSFORM"], [580, "03 OUTPUT / REAL WORLD"]].map(([x, t], i) => <g key={t}>
      <circle className="ab-node" cx={x} cy="408" r="6" fill="#dfe8d3" stroke="#526f50" strokeWidth="1.6" style={{ animationDelay: `${i * 1.9}s` }} />
      <text x={x} y="436" textAnchor="middle" fill="#3b5b40" fontSize="9.5" fontFamily="monospace" letterSpacing="1">{t}</text>
    </g>)}
  </svg>;
}
