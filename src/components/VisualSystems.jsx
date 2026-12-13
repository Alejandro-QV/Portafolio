import React from "react";

const palettes = {
  control: ["#72f4e5", "#5b9dff", "#b08cff"],
  eco: ["#c8ee79", "#7bd8bb", "#8da7ff"],
  synergia: ["#ffb59e", "#f2d58a", "#b9a7ff"],
  data: ["#72f4e5", "#7b9cff", "#c49cff"]
};

export function ProjectVisual({ type }) {
  const c = palettes[type] || palettes.control;
  return <svg className={`project-visual-svg project-visual-${type}`} viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id={`glow-${type}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={c[0]}/><stop offset="1" stopColor={c[2]}/></linearGradient>
      <radialGradient id={`core-${type}`}><stop stopColor={c[0]} stopOpacity=".9"/><stop offset="1" stopColor={c[0]} stopOpacity="0"/></radialGradient>
      <filter id={`blur-${type}`}><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    {type === "control" && <g>
      <circle cx="320" cy="178" r="120" fill="none" stroke={c[0]} strokeOpacity=".2"/>
      <circle cx="320" cy="178" r="88" fill="none" stroke={c[1]} strokeOpacity=".4" strokeDasharray="3 8"/>
      <circle cx="320" cy="178" r="58" fill={`url(#core-${type})`} opacity=".45"/>
      <path d="M88 250 C160 250 170 94 258 94 S390 278 468 178 S535 86 574 86" fill="none" stroke={c[0]} strokeWidth="2.5"/>
      <path d="M88 250 C160 250 170 94 258 94 S390 278 468 178 S535 86 574 86" fill="none" stroke={c[0]} strokeWidth="14" opacity=".12" filter={`url(#blur-${type})`}/>
      {[[88,250],[258,94],[390,278],[468,178],[574,86]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="8" fill={c[i%3]}/><circle cx={x} cy={y} r="18" fill="none" stroke={c[i%3]} strokeOpacity=".5"/></g>)}
      <g fill="#d9f8f5" fontSize="11" fontFamily="monospace"><text x="36" y="48">CONTROL TOWER / LIVE OPERATIONS</text><text x="420" y="318">ROUTE NETWORK  + 96.8%</text></g>
      <g stroke={c[0]} strokeOpacity=".4"><path d="M50 292H590M50 304H390M50 316H250"/></g>
    </g>}
    {type === "eco" && <g>
      <circle cx="458" cy="90" r="48" fill={c[0]} opacity=".85"/>
      <path d="M0 256 Q120 122 240 230 T480 204 T700 250V360H0Z" fill="#173d39" opacity=".8"/>
      <path d="M0 290 Q130 170 260 276 T520 246 T700 292V360H0Z" fill="#2b6754" opacity=".75"/>
      <path d="M0 310 Q160 240 290 305 T560 280 T700 315" fill="none" stroke={c[0]} strokeWidth="2"/>
      <path d="M-20 330 C120 300 155 218 260 240 S420 330 520 240 S620 185 680 204" fill="none" stroke={c[1]} strokeWidth="5" strokeLinecap="round"/>
      <path d="M-20 330 C120 300 155 218 260 240 S420 330 520 240 S620 185 680 204" fill="none" stroke="#e4ffd1" strokeWidth="1.5" strokeDasharray="4 9"/>
      {Array.from({length:22},(_,i)=><g key={i} transform={`translate(${30+i*28} ${210+(i%4)*28})`} stroke={c[1]} strokeOpacity=".6"><path d="M0 0v-28m0 12q-17-16-22-2q10 14 22 2q14-19 23-5q-10 17-23 5"/></g>)}
      <text x="34" y="44" fill="#e7f8df" fontSize="11" fontFamily="monospace">ECORUTA / REGENERATIVE WORLD</text>
    </g>}
    {type === "synergia" && <g>
      <circle cx="320" cy="180" r="125" fill="none" stroke={c[0]} strokeOpacity=".22" strokeWidth="1"/>
      <circle cx="320" cy="180" r="94" fill="none" stroke={c[1]} strokeOpacity=".35" strokeDasharray="2 8"/>
      <path d="M320 72 C390 72 430 142 390 190 C360 228 290 220 270 166 C246 102 185 112 166 172 C146 238 226 292 292 268 C354 246 408 290 462 256" fill="none" stroke={`url(#glow-${type})`} strokeWidth="3" strokeLinecap="round"/>
      <g fill={c[0]}><circle cx="320" cy="72" r="8"/><circle cx="390" cy="190" r="7"/><circle cx="166" cy="172" r="9"/><circle cx="292" cy="268" r="7"/><circle cx="462" cy="256" r="8"/></g>
      <g fill="#fff0e8" fontFamily="monospace" fontSize="12"><text x="40" y="48">SYNERGIA / BALANCE IN MOTION</text><text x="40" y="322">MIND</text><text x="290" y="322">BODY</text><text x="540" y="322">REST</text></g>
      <g stroke={c[2]} strokeOpacity=".5"><path d="M70 286L155 286M270 286L350 286M470 286L555 286"/></g>
    </g>}
    {type === "data" && <g>
      <g stroke={c[1]} strokeOpacity=".2">{Array.from({length:8},(_,i)=><path key={i} d={`M48 ${55+i*34}H592`}/>)}</g>
      <path d="M48 260 L112 226 L176 240 L240 154 L304 180 L368 104 L432 132 L496 70 L560 94" fill="none" stroke={c[0]} strokeWidth="3"/>
      <path d="M48 260 L112 226 L176 240 L240 154 L304 180 L368 104 L432 132 L496 70 L560 94 V300 H48Z" fill={c[0]} opacity=".08"/>
      {[[48,260],[112,226],[176,240],[240,154],[304,180],[368,104],[432,132],[496,70],[560,94]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="5" fill={c[0]}/><circle cx={x} cy={y} r="12" fill="none" stroke={c[0]} strokeOpacity=".5"/></g>)}
      <g fill={c[2]} opacity=".75">{Array.from({length:14},(_,i)=><rect key={i} x={65+i*37} y={310-(i*19%88)} width="13" height={i*19%88} rx="2"/>)}</g>
      <g fill="#dbe8ff" fontFamily="monospace" fontSize="11"><text x="40" y="38">BASAV / DATA INTELLIGENCE</text><text x="460" y="338">SIGNAL → DECISION</text></g>
    </g>}
  </svg>;
}

export function VisualPanel({ type, className = "" }) {
  return <div className={`section-visual section-visual-${type} ${className}`} aria-hidden="true">
    <div className="visual-caption"><span>VISUAL SYSTEM / {type.toUpperCase()}</span><i>✳</i></div>
    {type === "about" && <svg viewBox="0 0 560 440"><defs><radialGradient id="aboutGlow"><stop stopColor="#72f4e5" stopOpacity=".5"/><stop offset="1" stopColor="#72f4e5" stopOpacity="0"/></radialGradient></defs><circle cx="280" cy="220" r="190" fill="url(#aboutGlow)"/>{[150,112,74].map((r,i)=><ellipse key={r} cx="280" cy="220" rx={r*1.4} ry={r*.72} transform={`rotate(${i*58} 280 220)`} fill="none" stroke={i===1?"#a78bfa":"#72f4e5"} strokeOpacity=".6" strokeWidth="1.4"/>)}<circle cx="280" cy="220" r="28" fill="#d9ffff"/><circle cx="280" cy="220" r="48" fill="none" stroke="#72f4e5" strokeOpacity=".5"/>{Array.from({length:12},(_,i)=><circle key={i} cx={280+Math.cos(i*Math.PI/6)*190} cy={220+Math.sin(i*Math.PI/6)*130} r={i%3===0?5:2.5} fill={i%3===0?"#c8ee79":"#72f4e5"}/>)}</svg>}
    {type === "manifesto" && <svg viewBox="0 0 900 500"><defs><linearGradient id="manifestoLine"><stop stopColor="#72f4e5" stopOpacity="0"/><stop offset=".5" stopColor="#72f4e5"/><stop offset="1" stopColor="#a78bfa" stopOpacity="0"/></linearGradient></defs>{Array.from({length:13},(_,i)=><path key={i} d={`M-20 ${80+i*26} C180 ${-30+i*40} 320 ${450-i*18} 500 ${220+i*14} S760 ${40+i*24} 940 ${170+i*15}`} fill="none" stroke="url(#manifestoLine)" strokeOpacity={.18+i%3*.08} strokeWidth={i%4===0?2:1}/>)}{Array.from({length:35},(_,i)=><circle key={i} cx={(i*83)%900} cy={(i*47)%500} r={i%5===0?3:1.3} fill="#b4f8ee" opacity=".6"/> )}</svg>}
    {type === "capabilities" && <svg viewBox="0 0 560 280">{Array.from({length:5},(_,i)=><g key={i} transform={`translate(${65+i*105} 140)`}><circle r={32+i*4} fill="none" stroke={["#72f4e5","#8baaff","#c49cff"][i%3]} strokeOpacity=".55" strokeWidth="1.4"/><circle r={8+i*2} fill={["#72f4e5","#8baaff","#c49cff"][i%3]} opacity=".8"/><path d={`M-${46+i*3} 0H${46+i*3}M0 -${46+i*3}V${46+i*3}`} stroke="#c8d9e6" strokeOpacity=".2"/></g>)}</svg>}
    {type === "profile" && <svg viewBox="0 0 700 700">{[280,225,170,112].map((r,i)=><circle key={r} cx="350" cy="350" r={r} fill="none" stroke={["#72f4e5","#9e8cff","#c8ee79","#72f4e5"][i]} strokeOpacity=".35" strokeDasharray={i%2?"3 9":"none"}/>)}<path d="M350 70V630M70 350H630M150 150L550 550M550 150L150 550" stroke="#cde8ef" strokeOpacity=".12"/><circle cx="350" cy="350" r="55" fill="#72f4e5" fillOpacity=".12" stroke="#72f4e5" strokeOpacity=".8"/><circle cx="350" cy="350" r="13" fill="#c8ee79"/>{Array.from({length:8},(_,i)=><circle key={i} cx={350+Math.cos(i*Math.PI/4)*280} cy={350+Math.sin(i*Math.PI/4)*280} r="5" fill={i%2?"#a78bfa":"#72f4e5"}/>)}</svg>}
    {type === "contact" && <svg viewBox="0 0 700 500"><defs><radialGradient id="contactGlow"><stop stopColor="#10140d" stopOpacity=".45"/><stop offset="1" stopColor="#10140d" stopOpacity="0"/></radialGradient></defs><circle cx="350" cy="250" r="220" fill="url(#contactGlow)"/>{[190,145,100,55].map((r,i)=><circle key={r} cx="350" cy="250" r={r} fill="none" stroke="#10140d" strokeOpacity={.18+i*.08} strokeWidth="1.5"/>)}<path d="M40 250H660M350 25V475M120 65L580 435M580 65L120 435" stroke="#10140d" strokeOpacity=".25"/><circle cx="350" cy="250" r="18" fill="#f4f7e9"/><circle cx="350" cy="250" r="33" fill="none" stroke="#10140d" strokeOpacity=".5"/></svg>}
  </div>;
}
