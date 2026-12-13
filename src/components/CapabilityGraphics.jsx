import React from "react";

/* Gráficas de la sección "What I do". Cada una cuenta lo mismo que su texto:
   1 Automation  -> SAP → Python → Excel → TMS (un paquete de datos recorre el flujo)
   2 Digital craft -> interfaz + interacción (cursor que hace clic) + 3D (cubo en órbita)
   3 Data systems -> datos sueltos que un barrido convierte en barras, tendencia e insight
   Solo se animan transform / opacity / stroke-dashoffset. */

const P1 = "M42 85H298";
const STEPS = [[42, "SAP", "EXTRACT"], [127, "PY", "PROCESS"], [212, "XLS", "REPORT"], [298, "TMS", "DELIVER"]];

function Icon({ kind }) {
  const s = { fill: "none", stroke: "#5f7a49", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };
  if (kind === "SAP") return <g style={s}><ellipse cx="0" cy="-15" rx="8" ry="3" /><path d="M-8 -15V-7C-8 -5 8 -5 8 -7V-15M-8 -11C-8 -9 8 -9 8 -11" /></g>;
  if (kind === "PY") return <g style={s}><path d="M-3 -19L-9 -13L-3 -7M3 -19L9 -13L3 -7" /></g>;
  if (kind === "XLS") return <g style={s}><rect x="-8" y="-20" width="16" height="13" rx="2" /><path d="M-8 -15.5H8M-8 -11H8M-2.7 -20V-7M2.7 -20V-7" /></g>;
  return <g style={s}><path d="M-9 -9V-18H1V-9M1 -15H6L9 -11V-9" /><circle cx="-5" cy="-8" r="1.8" style={{ fill: "#f0f2e8" }} /><circle cx="5" cy="-8" r="1.8" style={{ fill: "#f0f2e8" }} /></g>;
}

function Automation() {
  return <svg viewBox="0 0 340 170" role="presentation">
    <text className="graphic-caption" x="170" y="18" textAnchor="middle">CONNECTED WORKFLOW</text>
    <path d={P1} style={{ fill: "none", stroke: "rgba(91,122,65,.4)", strokeWidth: 1.5 }} />
    <path className="cg-march" d={P1} style={{ fill: "none", stroke: "#769b50", strokeWidth: 1.5, strokeDasharray: "4 7" }} />
    {STEPS.map(([x, label, step], i) => <g key={label} transform={`translate(${x} 85)`}>
      <g className="cg-node" style={{ animationDelay: `${i * 1.33}s` }}>
        <rect className="cg-nrect" x="-27" y="-25" width="54" height="50" rx="8" style={{ fill: "#f0f2e8", stroke: "#8b9d72", strokeWidth: 1 }} />
        <circle cx="0" cy="-25" r="3" style={{ fill: "#9ab86b" }} />
        <Icon kind={label} />
        <text x="0" y="15" textAnchor="middle" style={{ fontSize: "10px", fontWeight: 600, fill: "#43533b", letterSpacing: ".5px" }}>{label}</text>
      </g>
      <text x="0" y="42" textAnchor="middle" style={{ fontSize: "6.5px", fill: "#87917b", letterSpacing: "1.4px" }}>{`0${i + 1} · ${step}`}</text>
    </g>)}
    <g className="cg-check" transform="translate(316 62)"><circle r="7" style={{ fill: "#8fbf5c" }} /><path d="M-3.2 .2L-.8 2.6L3.4 -2.4" style={{ fill: "none", stroke: "#fff", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }} /></g>
    {[[0, 4, 1], [.13, 3, .5], [.26, 2.2, .28]].map(([d, r, o], i) => <circle key={i} r={r} style={{ fill: "#a9d46a", opacity: o }}>
      <animateMotion dur="4s" begin={`${d}s`} repeatCount="indefinite" path={P1} />
    </circle>)}
  </svg>;
}

function Craft() {
  const lines = ["M137 64H217", "M137 76H205", "M137 98H217", "M137 110H194"];
  return <svg viewBox="0 0 340 170" role="presentation">
    <rect x="38" y="25" width="196" height="120" rx="8" style={{ fill: "#edf0e8", stroke: "#8292a5", strokeWidth: 1.2 }} />
    <path d="M38 47H234" style={{ stroke: "#9ba9b7", strokeWidth: 1 }} />
    {[51, 61, 71].map((x) => <circle key={x} cx={x} cy="36" r="2.5" style={{ fill: "#8b9bb2" }} />)}
    <rect x="52" y="59" width="72" height="72" rx="4" style={{ fill: "#d8e1e7", stroke: "#8292a5", strokeWidth: 1 }} />
    <circle cx="106" cy="78" r="5" style={{ fill: "#e9c77b" }} />
    <path className="cg-tri" d="M88 72L111 111H65Z" style={{ fill: "#9baed1", stroke: "#627ba5", strokeWidth: 1.2, strokeLinejoin: "round" }} />
    {lines.map((d, i) => <path key={i} className="cg-draw" pathLength="1" d={d} style={{ stroke: "#9ba9b7", strokeWidth: 2, strokeLinecap: "round", animationDelay: `${i * .22}s` }} />)}
    <g className="cg-press"><rect x="152" y="118" width="62" height="17" rx="8.5" style={{ fill: "#6f86b3" }} /><text x="183" y="129.6" textAnchor="middle" style={{ fontSize: "7.5px", fill: "#fff", letterSpacing: "1px", fontWeight: 600 }}>CLICK</text></g>
    <circle className="cg-ripple" cx="183" cy="126" r="10" style={{ fill: "none", stroke: "#6f86b3", strokeWidth: 1.5 }} />
    <g className="cg-cursor"><path d="M0 0V13L3.6 9.8L6.2 15.6L8.6 14.5L6 8.9L10.6 8.4Z" style={{ fill: "#2f3b4a", stroke: "#fff", strokeWidth: .9, strokeLinejoin: "round" }} /></g>
    <path className="cg-march" d="M234 85H250" style={{ stroke: "#8a9db8", strokeWidth: 1.2, strokeDasharray: "3 3" }} />
    <g transform="rotate(-18 274 73)"><ellipse cx="274" cy="73" rx="31" ry="11" style={{ fill: "none", stroke: "#8499b7", strokeWidth: .8, strokeDasharray: "2 3", opacity: .7 }} />
      <circle r="2.6" style={{ fill: "#627ba5" }}><animateMotion dur="5s" repeatCount="indefinite" path="M305 73A31 11 0 1 1 243 73A31 11 0 1 1 305 73" /></circle></g>
    <rect x="250" y="49" width="48" height="48" rx="6" style={{ fill: "#e5eaf1", stroke: "#8499b7" }} />
    <path className="cg-cube" d="M274 59L289 68V85L274 94L259 85V68ZM274 59V77M259 68L274 77L289 68M274 77V94" style={{ fill: "none", stroke: "#687fa8", strokeWidth: 1.5, strokeLinejoin: "round" }} />
    <text className="graphic-caption" x="170" y="160" textAnchor="middle">INTERFACE + INTERACTION + 3D</text>
  </svg>;
}

const RAW = [[48,112],[56,70],[63,124],[70,92],[77,58],[84,118],[90,80],[97,104],[104,64],[110,126],[116,88],[52,92],[100,132],[72,132],[92,52]];
const BARS = [[140, 36], [174, 52], [208, 66], [242, 48], [276, 88]];
const TREND = "M151 99L185 83L219 69L253 87L287 47";

function Data() {
  return <svg viewBox="0 0 340 170" role="presentation">
    <path d="M38 35H304M38 75H304M38 115H304" style={{ fill: "none", stroke: "rgba(113,102,143,.24)", strokeWidth: 1, strokeDasharray: "2 4" }} />
    <path d="M38 20V135H306" style={{ fill: "none", stroke: "#8a829e", strokeWidth: 1 }} />
    <path d="M124 30V135" style={{ stroke: "rgba(113,102,143,.35)", strokeWidth: 1, strokeDasharray: "2 3" }} />
    <g className="cg-raw">{RAW.map(([x, y], i) => <circle key={i} className="cg-dot" cx={x} cy={y} r={i % 4 === 0 ? 2.6 : 1.9} style={{ fill: "#9a8fb5", animationDelay: `${-i * .37}s` }} />)}</g>
    {BARS.map(([x, h], i) => <rect key={x} className="cg-bar" x={x} y={135 - h} width="22" height={h} rx="3" style={{ fill: i === 4 ? "#9a7fc4" : "#b6a4ca", opacity: i === 4 ? 1 : .8, animationDelay: `${i * .12}s` }} />)}
    <path className="cg-trendline" pathLength="1" d={TREND} style={{ fill: "none", stroke: "#806b9e", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }} />
    {[[151,99],[185,83],[219,69],[253,87]].map(([x, y]) => <circle key={x} className="cg-pt" cx={x} cy={y} r="3.6" style={{ fill: "#806b9e", stroke: "#f3eef6", strokeWidth: 2 }} />)}
    <circle className="cg-ring" cx="287" cy="47" r="7" style={{ fill: "none", stroke: "#806b9e", strokeWidth: 1.5 }} />
    <circle className="cg-pt" cx="287" cy="47" r="4.4" style={{ fill: "#6b4fa0", stroke: "#f3eef6", strokeWidth: 2 }} />
    <g className="cg-tag"><rect x="236" y="14" width="68" height="15" rx="7.5" style={{ fill: "#6b4fa0" }} /><text x="270" y="24.3" textAnchor="middle" style={{ fontSize: "7px", fill: "#fff", letterSpacing: "1.4px" }}>INSIGHT ↗</text></g>
    <line className="cg-sweep" x1="38" y1="28" x2="38" y2="135" style={{ stroke: "#9a7fc4", strokeWidth: 1.5 }} />
    <text className="graphic-caption" x="38" y="157">RAW DATA</text>
    <text className="graphic-caption" x="304" y="157" textAnchor="end">→ SIGNAL</text>
  </svg>;
}

export function CapabilityGraphic({ index }) {
  return [<Automation key="a" />, <Craft key="c" />, <Data key="d" />][index] || null;
}

/* Resumen de la cabecera: las tres formas de hacer que las cosas funcionen, conectadas por un flujo. */
export function CapabilitiesOverview() {
  const card = (x, accent, title, label) => <g>
    <rect x={x} y="34" width="168" height="124" rx="10" fill="url(#cgPanel)" stroke={accent} strokeWidth="1.6" />
    <text x={x + 14} y="54" fill={accent} fontSize="9.5" fontFamily="monospace" letterSpacing="1">{title}</text>
    <text x={x + 84} y="148" textAnchor="middle" fill="#cfe3dc" fontSize="8.5" fontFamily="monospace" letterSpacing="1.6">{label}</text>
  </g>;
  return <svg className="visual-art visual-art-capabilities" viewBox="0 0 580 180" role="presentation">
    <defs><linearGradient id="cgPanel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2b4147" /><stop offset="1" stopColor="#0f1d22" /></linearGradient></defs>
    <g className="visual-float visual-float-a">{card(6, "#63d6c4", "01 / AUTOMATION", "CONNECT")}
      {[0, 1, 2, 3].map((i) => <rect key={i} className="cg-mini" x={20 + i * 36} y="82" width="28" height="22" rx="4" fill="#244a4c" stroke="#63d6c4" style={{ animationDelay: `${i * .5}s` }} />)}
      <path d="M48 93H56M84 93H92M120 93H128" stroke="#63d6c4" strokeWidth="1.5" />
      <circle r="3.4" fill="#e6fff8"><animateMotion dur="2s" repeatCount="indefinite" path="M34 93H152" /></circle></g>
    <g className="visual-float visual-float-b">{card(206, "#c4df86", "02 / DIGITAL CRAFT", "DESIGN")}
      <rect x="226" y="70" width="128" height="62" rx="5" fill="#10191d" stroke="#c4df86" />
      <path className="cg-tri" d="M246 118L262 92L276 106L292 84L318 118Z" fill="#83a96d" />
      <circle cx="334" cy="86" r="5" fill="#dce9a8" />
      <path className="cg-draw" pathLength="1" d="M286 120H340" stroke="#d3e5c4" strokeWidth="2.2" strokeLinecap="round" />
      <g className="cg-cursor-sm"><path d="M0 0V10L2.8 7.6L4.8 12L6.6 11.2L4.6 6.9L8.2 6.5Z" fill="#fff" stroke="#10191d" strokeWidth=".7" /></g></g>
    <g className="visual-float visual-float-a">{card(406, "#b6a2e8", "03 / DATA SYSTEMS", "UNDERSTAND")}
      <path d="M428 124V76M428 124H560" stroke="#9eb3b4" strokeWidth="1.2" />
      {[[438, 22], [466, 36], [494, 30], [522, 50]].map(([x, h], i) => <rect key={x} className="cg-bar" x={x} y={124 - h} width="16" height={h} rx="2" fill="#9c8bd0" style={{ animationDelay: `${i * .15}s` }} />)}
      <path className="cg-trendline" pathLength="1" d="M446 98L474 86L502 90L530 70" fill="none" stroke="#e0d6ff" strokeWidth="2.4" strokeLinecap="round" /></g>
    <path className="a-dash" d="M174 98H206M374 98H406" stroke="#7fd6c0" strokeWidth="2.4" strokeDasharray="5 5" />
    <circle r="3.2" fill="#e6fff8"><animateMotion dur="3s" repeatCount="indefinite" path="M174 98H206" /></circle>
    <circle r="3.2" fill="#e6fff8"><animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M374 98H406" /></circle>
    <text x="290" y="16" textAnchor="middle" fill="#43584c" fontSize="9" fontFamily="monospace" letterSpacing="2">ONE MINDSET · THREE WAYS</text>
  </svg>;
}
