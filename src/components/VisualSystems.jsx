import React from "react";

const palettes = {
  control: ["#72f4e5", "#5b9dff", "#b08cff"],
  eco: ["#c8ee79", "#7bd8bb", "#8da7ff"],
  synergia: ["#ffb59e", "#f2d58a", "#b9a7ff"],
  data: ["#72f4e5", "#7b9cff", "#c49cff"]
};

function ControlArtwork({ c }) {
  return <g>
    <rect x="34" y="34" width="572" height="292" rx="12" fill="#07131d" stroke="#72f4e5" strokeOpacity=".35"/>
    <rect x="34" y="34" width="572" height="34" rx="12" fill="#102632"/>
    <circle cx="55" cy="51" r="4" fill="#ff8d85"/><circle cx="70" cy="51" r="4" fill="#f4d27a"/><circle cx="85" cy="51" r="4" fill="#72f4e5"/><circle className="a-ping" cx="588" cy="51" r="4" fill="#72f4e5"/><text x="572" y="55" textAnchor="end" fill="#72f4e5" fontSize="8" fontFamily="monospace">LIVE</text>
    <text x="108" y="55" fill="#b8d4db" fontSize="10" fontFamily="monospace">CONTROL TOWER / OPERATIONS OVERVIEW · SAMPLE VALUES</text>
    <rect x="52" y="84" width="156" height="90" rx="6" fill="#10232d" stroke="#28434d"/>
    <text x="66" y="104" fill="#9dbac4" fontSize="9" fontFamily="monospace">SERVICE LEVEL</text><text x="66" y="148" fill="#e8ffff" fontSize="34" fontWeight="600">96.8%</text>
    <path d="M66 158h118" stroke="#72f4e5" strokeWidth="3"/>
    <rect x="220" y="84" width="166" height="90" rx="6" fill="#10232d" stroke="#28434d"/>
    <text x="234" y="104" fill="#9dbac4" fontSize="9" fontFamily="monospace">ROUTES MONITORED</text><text x="234" y="148" fill="#e8ffff" fontSize="34" fontWeight="600">128</text>
    <g fill="#72f4e5">{Array.from({length:8},(_,i)=><rect key={i} className="a-bar" style={{animationDelay:`${i*.18}s`}} x={234+i*17} y={157-(i*13%28)} width="9" height={i*13%28+4} rx="2" opacity=".7"/>)}</g>
    <rect x="398" y="84" width="190" height="90" rx="6" fill="#10232d" stroke="#28434d"/>
    <text x="412" y="104" fill="#9dbac4" fontSize="9" fontFamily="monospace">PENDING DELIVERIES</text><text x="412" y="148" fill="#e8ffff" fontSize="34" fontWeight="600">024</text>
    <rect x="52" y="188" width="340" height="118" rx="6" fill="#0b1b25" stroke="#28434d"/><text x="64" y="202" fill="#9dbac4" fontSize="8" fontFamily="monospace">ROUTE ACTIVITY / 7 PERIODS</text>
    <g stroke="#28434d" strokeWidth="1">{Array.from({length:4},(_,i)=><path key={i} d={`M88 ${220+i*19}H380`}/>)}</g><g fill="#78939d" fontSize="7" fontFamily="monospace"><text x="64" y="223">100</text><text x="64" y="250">50</text><text x="64" y="278">0</text></g>
    <path className="a-line" pathLength="1" d="M88 274L136 260L184 268L232 238L280 250L328 224L376 232" fill="none" stroke="#72f4e5" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/><circle r="4.5" fill="#e8ffff"><animateMotion dur="4.5s" repeatCount="indefinite" path="M88 274L136 260L184 268L232 238L280 250L328 224L376 232" calcMode="spline" keyTimes="0;.45;1" keyPoints="0;1;1" keySplines=".65 0 .35 1;0 0 1 1"/></circle><rect className="a-scan" x="88" y="212" width="292" height="2" fill="#72f4e5"/>
    <path className="a-area" d="M88 274L136 260L184 268L232 238L280 250L328 224L376 232V294H88Z" fill="url(#gArea1)"/>
    <rect x="404" y="188" width="184" height="118" rx="6" fill="#0b1b25" stroke="#28434d"/>
    <text x="418" y="207" fill="#9dbac4" fontSize="9" fontFamily="monospace">DELIVERY STATUS</text>
    {["ON TIME","IN TRANSIT","AT RISK"].map((v,i)=><g key={v}><text x="418" y={232+i*23} fill="#c5d9df" fontSize="9" fontFamily="monospace">{v}</text><rect x="490" y={222+i*23} width="82" height="7" rx="3" fill="#203640"/><rect className="a-grow" style={{animationDelay:`${i*.25}s`}} x="490" y={222+i*23} width={[68,53,18][i]} height="7" rx="3" fill={c[i]}/></g>)}
  </g>;
}

function EcoArtwork({ c }) {
  return <g>
    <path d="M24 265L320 90L616 265L320 340Z" fill="#142d2a" stroke="#7bd8bb" strokeOpacity=".45"/>
    <path d="M24 265L320 90V170L24 340Z" fill="#183e35"/><path d="M320 90L616 265V340L320 170Z" fill="#245448"/>
    <path d="M24 265L320 340L616 265" fill="none" stroke="#c8ee79" strokeOpacity=".5"/>
    <path d="M72 258L176 197L277 254L380 193L498 257" fill="none" stroke="#c8ee79" strokeWidth="15" strokeLinecap="round"/>
    <path className="a-dash" d="M72 258L176 197L277 254L380 193L498 257" fill="none" stroke="#f1ffd2" strokeWidth="2" strokeDasharray="7 8"/><circle r="6" fill="#f6ffd8"><animateMotion dur="6s" repeatCount="indefinite" path="M72 258L176 197L277 254L380 193L498 257"/></circle>
    <g>{Array.from({length:13},(_,i)=>{const x=70+(i%5)*104,y=128+Math.floor(i/5)*60;return <g key={i} transform={`translate(${x} ${y})`}><g className="a-sway" style={{animationDelay:`${-i*.45}s`}}><path d="M0 34V8" stroke="#c8ee79" strokeWidth="3"/><path d="M0 16Q-26 -4 -30 14Q-19 31 0 16Q22 -7 30 12Q22 31 0 16" fill={i%2?"#5aa889":"#91c76c"}/></g></g>})}</g>
    <g className="visual-float visual-float-a" fill="#dfffa8"><path d="M462 88l30-18 30 18v34l-30 18-30-18z"/><path d="M510 158l22-13 22 13v26l-22 13-22-13z" opacity=".6"/></g>
    <g fill="#f1ffd2">{[[120,96],[250,70],[420,230],[560,120],[330,300],[90,200]].map(([x,y],i)=><circle key={i} className="a-twinkle" style={{animationDelay:`${-i*.7}s`}} cx={x} cy={y} r="2.4"/>)}</g><text x="38" y="40" fill="#e7f8df" fontSize="11" fontFamily="monospace">ECORUTA / REGENERATIVE WORLD</text>
    <text x="420" y="318" fill="#c8ee79" fontSize="10" fontFamily="monospace">EXPLORE · RESTORE · REPEAT</text>
  </g>;
}

function SynergiaArtwork({ c }) {
  return <g>
    <rect x="28" y="30" width="584" height="300" rx="16" fill="#201c2c" stroke="#ffb59e" strokeOpacity=".28"/>
    <path className="a-wave" d="M28 198C90 120 143 110 210 164C266 209 307 258 373 214C435 173 492 93 612 136V330H28Z" fill="#c47f88" opacity=".34"/>
    <path className="a-wave a-wave-b" d="M28 250C106 188 153 202 216 248C281 296 337 300 405 246C475 190 530 188 612 220V330H28Z" fill="#d4b78b" opacity=".42"/>
    <path d="M28 120C112 45 186 76 234 126C290 184 349 170 398 112C461 38 539 52 612 92" fill="none" stroke="#ffcfb8" strokeWidth="2" opacity=".8"/>
    <g className="visual-float visual-float-a"><g transform="translate(84 76)"><rect width="148" height="84" rx="9" fill="#fff0e8" fillOpacity=".92"/><text x="16" y="27" fill="#45323a" fontSize="9" fontFamily="monospace">DAILY RHYTHM / CONCEPT</text><text x="16" y="58" fill="#45323a" fontSize="24" fontWeight="600">07:30</text><path d="M16 70h112" stroke="#c47f88" strokeWidth="3"/></g></g>
    <g className="visual-float visual-float-b"><g transform="translate(402 184)"><rect width="166" height="92" rx="9" fill="#f8e5d9" fillOpacity=".94"/><text x="16" y="24" fill="#45323a" fontSize="9" fontFamily="monospace">WELLBEING / SAMPLE</text><text x="16" y="62" fill="#45323a" fontSize="30" fontWeight="600">8.6</text><text x="84" y="60" fill="#9e6d70" fontSize="10">/ 10</text><path className="a-grow" d="M16 76h130" stroke="#d4b78b" strokeWidth="5" strokeLinecap="round"/></g></g>
    <g className="a-breathe" fill="#ffcfb8"><path d="M318 65c-26 19-29 52 0 75 29-23 26-56 0-75z"/><path d="M347 92c-15 19-9 42 15 50 15-23 4-44-15-50z" opacity=".7"/></g>
    <text x="48" y="312" fill="#fff0e8" fontSize="10" fontFamily="monospace">MOVE WITH INTENTION / LIVE WITH BALANCE</text>
  </g>;
}

function DataArtwork({ c }) {
  return <g>
    <rect x="28" y="28" width="584" height="304" rx="12" fill="#0a1223" stroke="#7b9cff" strokeOpacity=".3"/>
    <text x="50" y="55" fill="#dbe8ff" fontSize="11" fontFamily="monospace">BASAV / TTII BUSINESS INTELLIGENCE · SAMPLE DATA</text>
    <g transform="translate(50 78)"><rect width="150" height="76" rx="6" fill="#151f36"/><text x="14" y="22" fill="#92a9c9" fontSize="9" fontFamily="monospace">TOTAL MOVEMENTS</text><text x="14" y="57" fill="#f1f6ff" fontSize="28">1,284</text></g>
    <g transform="translate(212 78)"><rect width="150" height="76" rx="6" fill="#151f36"/><text x="14" y="22" fill="#92a9c9" fontSize="9" fontFamily="monospace">OCCUPANCY</text><text x="14" y="57" fill="#f1f6ff" fontSize="28">96.9%</text></g>
    <g transform="translate(374 78)"><rect width="214" height="76" rx="6" fill="#151f36"/><text x="14" y="22" fill="#92a9c9" fontSize="9" fontFamily="monospace">AVG. LEAD TIME</text><text x="14" y="57" fill="#f1f6ff" fontSize="28">18.4h</text></g>
    <rect x="50" y="170" width="328" height="140" rx="6" fill="#101b30" stroke="#293958"/><text x="64" y="188" fill="#92a9c9" fontSize="8" fontFamily="monospace">MOVEMENT TREND / 7 PERIODS</text>
    <g stroke="#293958">{Array.from({length:4},(_,i)=><path key={i} d={`M82 ${215+i*25}H364`}/>)}</g><g fill="#8ea2c0" fontSize="7" fontFamily="monospace"><text x="62" y="218">100</text><text x="62" y="253">50</text><text x="68" y="293">0</text></g>
    <path className="a-area" d="M82 270L128 252L174 258L220 230L266 242L312 218L358 232V295H82Z" fill="url(#gArea2)"/><path className="a-line" pathLength="1" d="M82 270L128 252L174 258L220 230L266 242L312 218L358 232" fill="none" stroke="#72f4e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle r="4.5" fill="#e8ffff"><animateMotion dur="4.5s" repeatCount="indefinite" path="M82 270L128 252L174 258L220 230L266 242L312 218L358 232" calcMode="spline" keyTimes="0;.45;1" keyPoints="0;1;1" keySplines=".65 0 .35 1;0 0 1 1"/></circle><rect className="a-scan" x="82" y="205" width="282" height="2" fill="#7b9cff"/>
    <g fill="#8ea2c0" fontSize="7" fontFamily="monospace"><text x="82" y="303" textAnchor="middle">W1</text><text x="128" y="303" textAnchor="middle">W2</text><text x="174" y="303" textAnchor="middle">W3</text><text x="220" y="303" textAnchor="middle">W4</text><text x="266" y="303" textAnchor="middle">W5</text><text x="312" y="303" textAnchor="middle">W6</text><text x="358" y="303" textAnchor="middle">W7</text></g>
    <rect x="392" y="170" width="196" height="140" rx="6" fill="#101b30" stroke="#293958"/>
    <text x="408" y="192" fill="#92a9c9" fontSize="9" fontFamily="monospace">CENTER COMPARISON / INDEX</text>
    {["LIMA","PIURA","CALLAO","AREQUIPA"].map((v,i)=><g key={v}><text x="408" y={218+i*22} fill="#c8d8ef" fontSize="9" fontFamily="monospace">{v}</text><rect x="470" y={209+i*22} width="100" height="7" rx="3" fill="#263450"/><rect className="a-grow" style={{animationDelay:`${i*.2}s`}} x="470" y={209+i*22} width={[88,58,74,42][i]} height="7" rx="3" fill={c[i%3]}/><text x="574" y={218+i*22} fill="#c8d8ef" fontSize="8" textAnchor="end" fontFamily="monospace">{[88,58,74,42][i]}</text></g>)}
  </g>;
}

export function ProjectVisual({ type }) {
  const c = palettes[type] || palettes.control;
  return <svg className={`project-visual-svg project-visual-${type}`} viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs><linearGradient id="gArea1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#72f4e5" stopOpacity=".38"/><stop offset="1" stopColor="#72f4e5" stopOpacity="0"/></linearGradient><linearGradient id="gArea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b9cff" stopOpacity=".4"/><stop offset="1" stopColor="#72f4e5" stopOpacity="0"/></linearGradient></defs>
    {type === "control" && <ControlArtwork c={c}/>}
    {type === "eco" && <EcoArtwork c={c}/>}
    {type === "synergia" && <SynergiaArtwork c={c}/>}
    {type === "data" && <DataArtwork c={c}/>}
  </svg>;
}

export function VisualPanel({ type, className = "" }) {
  const captions = {
    about: ["TECHNOLOGY AS A LANGUAGE", "IDEA → STRUCTURE → SYSTEM"],
    capabilities: ["THREE WAYS TO MAKE THINGS WORK", "AUTOMATE / DESIGN / UNDERSTAND"],
    contact: ["GOOD IDEAS NEED CONNECTION", "YOU + AN IDEA + A BUILDING MINDSET"]
  };
  return <div className={`section-visual section-visual-${type} ${className}`} aria-hidden="true">
    <div className="visual-caption"><span>{captions[type]?.[0]}</span><i>✳</i></div>
    {type === "about" && <svg className="visual-art visual-art-about" viewBox="0 0 700 500" role="presentation">
      <defs><linearGradient id="langBlock" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d7e7c8"/><stop offset="1" stopColor="#789c7c"/></linearGradient><linearGradient id="langSystem" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b6a4d5"/><stop offset="1" stopColor="#51436c"/></linearGradient></defs>
      <g className="v-march a-dash a-dash14" fill="none" stroke="#526f50" strokeWidth="2"><path d="M112 136H252L300 184H404"/><path d="M112 250H252L300 298H404"/><path d="M404 184L470 250L404 316"/></g>
      <g className="visual-float visual-float-a"><rect x="58" y="102" width="154" height="68" rx="9" fill="#f7f5e9" stroke="#78966a" strokeWidth="2"/><text x="78" y="128" fill="#3b5b40" fontSize="10" fontFamily="monospace">01 / IDEA</text><text x="78" y="151" fill="#1d3326" fontSize="19" fontWeight="700" fontFamily="monospace">{'{ }'}</text></g>
      <g className="visual-float visual-float-b"><rect x="58" y="216" width="154" height="68" rx="9" fill="#e6edda" stroke="#78966a" strokeWidth="2"/><text x="78" y="242" fill="#3b5b40" fontSize="10" fontFamily="monospace">02 / LOGIC</text><path d="M80 261H186M80 270H160" stroke="#557b59" strokeWidth="3" strokeLinecap="round"/></g>
      <path d="M300 126L390 178V282L300 334L210 282V178Z" fill="url(#langBlock)" stroke="#365c43" strokeWidth="2"/>
      <path d="M300 126V334M210 178L390 282M390 178L210 282" stroke="#f3f4df" strokeOpacity=".8" strokeWidth="2"/>
      <path className="v-march a-dash a-dash14" d="M390 230H478" stroke="#526f50" strokeWidth="3"/><path d="M466 218L480 230L466 242" fill="none" stroke="#526f50" strokeWidth="3"/>
      <g className="visual-float visual-float-b"><path d="M478 164L588 164L642 230L588 296H478L424 230Z" fill="url(#langSystem)" stroke="#4c4165" strokeWidth="2"/><path d="M502 198H566M502 218H566M502 238H548" stroke="#f0eaf8" strokeWidth="4" strokeLinecap="round"/><text x="532" y="278" fill="#f7f0ff" fontSize="10" fontFamily="monospace" textAnchor="middle">03 / SYSTEM</text></g>
      <text x="58" y="70" fill="#3b5b40" fontSize="10" fontFamily="monospace">INPUT</text>
      <text x="496" y="342" fill="#3b5b40" fontSize="10" fontFamily="monospace">OUTPUT / REAL WORLD</text>
      <path d="M58 358H642" stroke="#78966a" strokeOpacity=".45" strokeDasharray="3 8"/>
    </svg>}
    {type === "capabilities" && <svg className="visual-art visual-art-capabilities" viewBox="0 0 760 340" role="presentation">
      <defs><linearGradient id="capPanel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#33464b"/><stop offset="1" stopColor="#101f25"/></linearGradient><linearGradient id="capLine" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#43cbbb"/><stop offset=".5" stopColor="#a9cb67"/><stop offset="1" stopColor="#9b8bd2"/></linearGradient></defs>
      <g className="visual-float visual-float-a">
        <rect x="28" y="66" width="210" height="202" rx="10" fill="url(#capPanel)" stroke="#4a7771" strokeWidth="2"/>
        <text x="48" y="96" fill="#8ce6d8" fontSize="11" fontFamily="monospace">01 / AUTOMATION</text>
        <rect x="52" y="126" width="58" height="36" rx="5" fill="#274b4d" stroke="#63c8b5"/><text x="81" y="149" textAnchor="middle" fill="#e6fff8" fontSize="12" fontFamily="monospace">SAP</text>
        <path d="M112 144H142M134 136L144 144L134 152" stroke="#8ce6d8" strokeWidth="2" fill="none"/>
        <rect x="148" y="126" width="66" height="36" rx="5" fill="#274b4d" stroke="#63c8b5"/><text x="181" y="149" textAnchor="middle" fill="#e6fff8" fontSize="12" fontFamily="monospace">PY</text>
        <path d="M81 180V205H181V180" fill="none" stroke="#8ce6d8" strokeWidth="2"/><text x="133" y="238" textAnchor="middle" fill="#d7e9df" fontSize="10" fontFamily="monospace">PROCESS FLOW</text>
      </g>
      <g className="visual-float visual-float-b">
        <rect x="275" y="66" width="210" height="202" rx="10" fill="url(#capPanel)" stroke="#9cae6b" strokeWidth="2"/>
        <text x="295" y="96" fill="#c4df86" fontSize="11" fontFamily="monospace">02 / DIGITAL CRAFT</text>
        <rect x="309" y="119" width="142" height="94" rx="5" fill="#10191d" stroke="#c4df86" strokeWidth="2"/><rect x="319" y="130" width="122" height="72" rx="2" fill="#263d36"/>
        <path d="M331 185L353 155L371 171L390 143L429 185Z" fill="#83a96d"/><circle cx="416" cy="144" r="7" fill="#dce9a8"/><path d="M360 214V230M340 231H420" stroke="#d3e5c4" strokeWidth="3" strokeLinecap="round"/>
        <text x="380" y="250" textAnchor="middle" fill="#d7e9df" fontSize="10" fontFamily="monospace">INTERFACE / 3D</text>
      </g>
      <g className="visual-float visual-float-a">
        <rect x="522" y="66" width="210" height="202" rx="10" fill="url(#capPanel)" stroke="#a18bd1" strokeWidth="2"/>
        <text x="542" y="96" fill="#c6b6ed" fontSize="11" fontFamily="monospace">03 / DATA SYSTEMS</text>
        <path d="M548 209V133M548 209H707" stroke="#9eb3b4" strokeWidth="1.5"/>
        <g fill="#9c8bd0"><rect x="565" y="178" width="18" height="31" rx="2"/><rect x="596" y="157" width="18" height="52" rx="2"/><rect x="627" y="144" width="18" height="65" rx="2"/><rect x="658" y="123" width="18" height="86" rx="2"/></g>
        <path d="M565 166L605 145L636 151L682 116" fill="none" stroke="#e0d6ff" strokeWidth="2.5"/><text x="627" y="240" textAnchor="middle" fill="#d7e9df" fontSize="10" fontFamily="monospace">SIGNAL / INSIGHT</text>
      </g>
      <path className="a-dash" d="M238 167H275M485 167H522" stroke="url(#capLine)" strokeWidth="3" strokeDasharray="5 5"/>
      <g fill="#435c4b" fontFamily="monospace" fontSize="9" textAnchor="middle"><text x="133" y="300">CONNECT</text><text x="380" y="300">DESIGN</text><text x="627" y="300">UNDERSTAND</text></g>
    </svg>}
    {type === "contact" && <svg className="visual-art visual-art-contact" viewBox="0 0 800 500" role="presentation">
      <defs><linearGradient id="contactBridge" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#f2f5d9"/><stop offset=".5" stopColor="#9fbe64"/><stop offset="1" stopColor="#354b2b"/></linearGradient></defs>
      <g className="visual-float visual-float-a">
        <path d="M66 142H260L350 250L260 358H66" fill="none" stroke="#425b34" strokeWidth="4"/>
        <path d="M734 142H540L450 250L540 358H734" fill="none" stroke="#425b34" strokeWidth="4"/>
        <path d="M66 178H244L304 250L244 322H66M734 178H556L496 250L556 322H734" fill="none" stroke="#819d59" strokeWidth="2"/>
      </g>
      <g fill="#253d27" fontFamily="monospace" fontSize="12" textAnchor="middle"><text x="154" y="112">YOUR IDEA</text><text x="646" y="112">MY TOOLKIT</text></g>
      <path d="M260 250H540" stroke="url(#contactBridge)" strokeWidth="16" strokeLinecap="round"/><path className="a-dash a-dash14" d="M260 250H540" stroke="#f4f5dc" strokeWidth="2" strokeDasharray="5 9"/>
      <g className="visual-portal-light"><path d="M360 204L406 250L360 296M440 204L394 250L440 296" fill="none" stroke="#263d27" strokeWidth="5" strokeLinecap="square"/></g>
      <circle className="a-breathe" cx="400" cy="250" r="18" fill="#eaf1cf" stroke="#405b31" strokeWidth="3"/><circle cx="400" cy="250" r="6" fill="#789a4e"/>
      <path className="a-dash a-dash11" d="M400 268V390" stroke="#526b3c" strokeWidth="2" strokeDasharray="4 7"/><text x="400" y="424" fill="#253d27" fontSize="13" fontFamily="monospace" textAnchor="middle">LET'S BUILD SOMETHING MEANINGFUL</text>
    </svg>}
  </div>;
}
