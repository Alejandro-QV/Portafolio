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
      <linearGradient id="abTop" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F6E3DF" /><stop offset="1" stopColor="#DCB7AE" /></linearGradient>
      <linearGradient id="abLeft" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#C7A49A" /><stop offset="1" stopColor="#A09082" /></linearGradient>
      <linearGradient id="abRight" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#938070" /><stop offset="1" stopColor="#65584C" /></linearGradient>
      <linearGradient id="langSystem" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#D5C8A4" /><stop offset="1" stopColor="#64574B" /></linearGradient>
      <radialGradient id="abCore"><stop stopColor="#FFFFFF" stopOpacity=".95" /><stop offset=".45" stopColor="#F2C1B6" stopOpacity=".6" /><stop offset="1" stopColor="#F2C1B6" stopOpacity="0" /></radialGradient>
      <radialGradient id="abHalo"><stop stopColor="#C6897A" stopOpacity=".32" /><stop offset="1" stopColor="#C6897A" stopOpacity="0" /></radialGradient>
    </defs>

    <circle cx="320" cy="232" r="190" fill="url(#abHalo)" />
    <g className="ab-rot"><circle cx="320" cy="232" r="176" fill="none" stroke="#927F6E" strokeOpacity=".4" strokeDasharray="2 9" /></g>
    <g className="ab-rot ab-rot-r"><circle cx="320" cy="232" r="214" fill="none" stroke="#D2BE8B" strokeOpacity=".3" strokeDasharray="1 12" /></g>

    {GLYPHS.map(([t, x, y], i) => <text key={t} className="ab-glyph" x={x} y={y} style={{ animationDelay: `${-i * 1.3}s` }} fill={i % 2 ? "#BDAA76" : "#79695B"} fontSize="15" fontFamily="monospace">{t}</text>)}
    <text x="30" y="82" fill="#564A40" fontSize="10" fontFamily="monospace" letterSpacing="1.5">INPUT</text>

    {/* conexiones (detrás del cubo) */}
    <g fill="none" stroke="#6D5F52" strokeWidth="2">
      <path className="v-march a-dash a-dash14" d={IDEA} /><path className="v-march a-dash a-dash14" d={LOGIC} />
      <path className="v-march a-dash a-dash14" d={OUT} stroke="#B09B5F" strokeWidth="3" />
    </g>

    {/* tarjetas de entrada */}
    <g className="visual-float visual-float-a">
      <rect x="30" y="100" width="140" height="68" rx="9" fill="#F7F5E9" stroke="#927F6E" strokeWidth="2" />
      <text x="48" y="124" fill="#564A40" fontSize="10" fontFamily="monospace">01 / IDEA</text>
      <text x="48" y="150" fill="#33251D" fontSize="19" fontWeight="700" fontFamily="monospace">{"{ }"}</text>
      <rect className="ab-caret" x="92" y="136" width="2.2" height="16" fill="#8A594A" />
    </g>
    <g className="visual-float visual-float-b">
      <rect x="30" y="216" width="140" height="68" rx="9" fill="#EDDDDA" stroke="#927F6E" strokeWidth="2" />
      <text x="48" y="240" fill="#564A40" fontSize="10" fontFamily="monospace">02 / LOGIC</text>
      <path className="cg-draw" pathLength="1" d="M50 258H148" stroke="#776759" strokeWidth="3" strokeLinecap="round" />
      <path className="cg-draw" pathLength="1" d="M50 269H124" stroke="#776759" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: ".25s" }} />
    </g>

    {/* cubo traductor */}
    <g className="ab-cube">
      <ellipse className="ab-orbit" cx="320" cy="232" rx="128" ry="42" transform="rotate(-14 320 232)" fill="none" stroke="#927F6E" strokeOpacity=".55" strokeDasharray="3 6" />
      <path d="M320 128L410 180L320 232L230 180Z" fill="url(#abTop)" stroke="#5C4436" strokeWidth="2" strokeLinejoin="round" />
      <path d="M230 180L320 232V336L230 284Z" fill="url(#abLeft)" stroke="#5C4436" strokeWidth="2" strokeLinejoin="round" />
      <path d="M410 180L320 232V336L410 284Z" fill="url(#abRight)" stroke="#5C4436" strokeWidth="2" strokeLinejoin="round" />
      <path d="M320 128V232M230 180L410 284M410 180L230 284" stroke="#F3F4DF" strokeOpacity=".55" strokeWidth="1.4" />
      <circle className="ab-core" cx="320" cy="232" r="30" fill="url(#abCore)" />
      <g transform="rotate(-14 320 232)"><circle r="4.2" fill="#fff" stroke="#5C4436" strokeWidth="1.4"><animateMotion dur="7s" repeatCount="indefinite" path="M448 232A128 42 0 1 1 192 232A128 42 0 1 1 448 232" /></circle></g>
    </g>

    {/* sistema de salida */}
    <g className="visual-float visual-float-b">
      <path d="M470 232L504 170H604L656 232L604 294H504Z" fill="url(#langSystem)" stroke="#5F5247" strokeWidth="2" strokeLinejoin="round" />
      <path className="cg-draw" pathLength="1" d="M524 208H612" stroke="#F8F5EA" strokeWidth="4" strokeLinecap="round" />
      <path className="cg-draw" pathLength="1" d="M524 226H612" stroke="#F8F5EA" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: ".22s" }} />
      <path className="cg-draw" pathLength="1" d="M524 244H590" stroke="#F8F5EA" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: ".44s" }} />
      <circle className="a-ping" cx="627" cy="196" r="4" fill="#F0BA9F" />
      <text x="580" y="278" fill="#FFFBF0" fontSize="10" fontFamily="monospace" textAnchor="middle">03 / SYSTEM</text>
    </g>

    {/* paquetes de datos */}
    <circle r="4" fill="#9B5B4A"><animateMotion dur="3s" repeatCount="indefinite" path={IDEA} /></circle>
    <circle r="4" fill="#9B5B4A"><animateMotion dur="3s" begin=".9s" repeatCount="indefinite" path={LOGIC} /></circle>
    <circle r="5" fill="#E0CA8C" stroke="#fff" strokeWidth="1.2"><animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path={OUT} /></circle>

    {/* línea de tiempo */}
    <path d="M60 408H640" stroke="#927F6E" strokeOpacity=".45" strokeDasharray="3 8" />
    <path className="cg-draw" pathLength="1" d="M60 408H640" stroke="#8A594A" strokeWidth="2.4" strokeLinecap="round" />
    {[[100, "01 INPUT"], [320, "02 TRANSFORM"], [580, "03 OUTPUT / REAL WORLD"]].map(([x, t], i) => <g key={t}>
      <circle className="ab-node" cx={x} cy="408" r="6" fill="#E8D7D3" stroke="#6D5F52" strokeWidth="1.6" style={{ animationDelay: `${i * 1.9}s` }} />
      <text x={x} y="436" textAnchor="middle" fill="#564A40" fontSize="9.5" fontFamily="monospace" letterSpacing="1">{t}</text>
    </g>)}
  </svg>;
}
