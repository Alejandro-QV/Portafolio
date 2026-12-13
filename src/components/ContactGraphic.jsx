import React from "react";

/* "Good ideas need connection": TU IDEA (izquierda) ↔ MI CAJA DE HERRAMIENTAS (derecha).
   Dos corchetes se acercan al núcleo, un paquete de datos cruza el puente, las herramientas se encienden
   al recibirlo y debajo se levanta una escalera de bloques ("let's build something"). */
const BRIDGE = "M190 250H590";
const CHIPS = [["PY", 590, 196], ["JS", 666, 196], ["3D", 590, 272], ["SQL", 666, 272]];
const RAYS = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return [150 + Math.cos(a) * 38, 250 + Math.sin(a) * 38, 150 + Math.cos(a) * (i % 2 ? 48 : 56), 250 + Math.sin(a) * (i % 2 ? 48 : 56)]; });

export function ContactGraphic() {
  return <svg className="visual-art visual-art-contact" viewBox="0 0 800 500" role="presentation">
    <g className="ab-rot"><circle cx="400" cy="250" r="150" fill="none" stroke="#425b34" strokeOpacity=".28" strokeDasharray="2 9" /></g>
    <g className="ab-rot ab-rot-r"><circle cx="400" cy="250" r="205" fill="none" stroke="#425b34" strokeOpacity=".2" strokeDasharray="1 12" /></g>
    {[[250, 120], [520, 110], [330, 380], [560, 400], [90, 120], [730, 130]].map(([x, y], i) => <path key={i} className="a-twinkle" style={{ animationDelay: `${-i * .6}s` }} d={`M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}`} stroke="#253d27" strokeWidth="1.6" strokeLinecap="round" />)}

    <text x="150" y="160" textAnchor="middle" fill="#253d27" fontSize="12" fontFamily="monospace" letterSpacing="1.5">YOUR IDEA</text>
    <text x="660" y="178" textAnchor="middle" fill="#253d27" fontSize="12" fontFamily="monospace" letterSpacing="1.5">MY TOOLKIT</text>

    {/* idea: chispa con rayos */}
    <g className="ab-rot ab-rot-fast">{RAYS.map(([x1, y1, x2, y2], i) => <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#425b34" strokeWidth="2" strokeLinecap="round" />)}</g>
    <g className="a-breathe"><circle cx="150" cy="250" r="27" fill="#f4f5dc" stroke="#253d27" strokeWidth="3" /><text x="150" y="261" textAnchor="middle" fill="#253d27" fontSize="30" fontWeight="700" fontFamily="monospace">?</text></g>
    {[[196, 232, 3], [210, 224, 4.5], [226, 214, 6]].map(([x, y, r], i) => <circle key={i} className="ct-bubble" cx={x} cy={y} r={r} fill="#f4f5dc" stroke="#425b34" strokeWidth="1.4" style={{ animationDelay: `${i * .3}s` }} />)}

    {/* puente y corchetes */}
    <path className="a-dash a-dash14" d={BRIDGE} stroke="#f4f5dc" strokeWidth="2" strokeDasharray="5 9" fill="none" />
    <g className="ct-l"><path d="M262 190L322 250L262 310" fill="none" stroke="#253d27" strokeWidth="5" strokeLinecap="square" /><path d="M246 206L296 250L246 294" fill="none" stroke="#6d8a4a" strokeWidth="2" /></g>
    <g className="ct-r"><path d="M538 190L478 250L538 310" fill="none" stroke="#253d27" strokeWidth="5" strokeLinecap="square" /><path d="M554 206L504 250L554 294" fill="none" stroke="#6d8a4a" strokeWidth="2" /></g>
    <circle className="ct-wave" cx="400" cy="250" r="18" fill="none" stroke="#253d27" strokeWidth="2" />
    <circle className="ct-wave" cx="400" cy="250" r="18" fill="none" stroke="#253d27" strokeWidth="2" style={{ animationDelay: "1.4s" }} />
    <circle cx="400" cy="250" r="18" fill="#eaf1cf" stroke="#405b31" strokeWidth="3" /><circle className="a-ping" cx="400" cy="250" r="6" fill="#5f8a3a" />

    {/* herramientas */}
    {CHIPS.map(([t, x, y], i) => <g key={t} className={i % 2 ? "visual-float visual-float-b" : "visual-float visual-float-a"}>
      <rect className="ct-chip" x={x} y={y} width="64" height="64" rx="13" fill="#f4f5dc" stroke="#425b34" strokeWidth="2" style={{ animationDelay: `${i * .45}s` }} />
      <text x={x + 32} y={y + 38} textAnchor="middle" fill="#253d27" fontSize={t.length > 2 ? 15 : 18} fontWeight="700" fontFamily="monospace">{t}</text>
    </g>)}

    <circle r="5" fill="#253d27"><animateMotion dur="3.2s" repeatCount="indefinite" path={BRIDGE} /></circle>
    <circle r="3" fill="#253d27" opacity=".5"><animateMotion dur="3.2s" begin=".18s" repeatCount="indefinite" path={BRIDGE} /></circle>

    {/* construir */}
    <path className="a-dash a-dash11" d="M400 270V342" stroke="#526b3c" strokeWidth="2" strokeDasharray="4 7" />
    {[14, 28, 42, 56].map((h, i) => <rect key={i} className="ct-step" x={322 + i * 32} y={408 - h} width="22" height={h} rx="3" fill={i === 3 ? "#253d27" : "#425b34"} style={{ animationDelay: `${i * .35}s` }} />)}
    <path d="M300 410H500" stroke="#253d27" strokeOpacity=".5" strokeWidth="2" />
    <text x="400" y="446" textAnchor="middle" fill="#253d27" fontSize="13" fontFamily="monospace" letterSpacing="1">LET'S BUILD SOMETHING MEANINGFUL</text>
  </svg>;
}
