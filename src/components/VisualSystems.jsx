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
    <circle cx="55" cy="51" r="4" fill="#ff8d85"/><circle cx="70" cy="51" r="4" fill="#f4d27a"/><circle cx="85" cy="51" r="4" fill="#72f4e5"/>
    <text x="108" y="55" fill="#b8d4db" fontSize="10" fontFamily="monospace">CONTROL TOWER / OPERATIONS OVERVIEW · SAMPLE VALUES</text>
    <rect x="52" y="84" width="156" height="90" rx="6" fill="#10232d" stroke="#28434d"/>
    <text x="66" y="104" fill="#9dbac4" fontSize="9" fontFamily="monospace">SERVICE LEVEL</text><text x="66" y="148" fill="#e8ffff" fontSize="34" fontWeight="600">96.8%</text>
    <path d="M66 158h118" stroke="#72f4e5" strokeWidth="3"/>
    <rect x="220" y="84" width="166" height="90" rx="6" fill="#10232d" stroke="#28434d"/>
    <text x="234" y="104" fill="#9dbac4" fontSize="9" fontFamily="monospace">ROUTES MONITORED</text><text x="234" y="148" fill="#e8ffff" fontSize="34" fontWeight="600">128</text>
    <g fill="#72f4e5">{Array.from({length:8},(_,i)=><rect key={i} x={234+i*17} y={157-(i*13%28)} width="9" height={i*13%28+4} rx="2" opacity=".7"/>)}</g>
    <rect x="398" y="84" width="190" height="90" rx="6" fill="#10232d" stroke="#28434d"/>
    <text x="412" y="104" fill="#9dbac4" fontSize="9" fontFamily="monospace">PENDING DELIVERIES</text><text x="412" y="148" fill="#e8ffff" fontSize="34" fontWeight="600">024</text>
    <rect x="52" y="188" width="340" height="118" rx="6" fill="#0b1b25" stroke="#28434d"/><text x="64" y="202" fill="#9dbac4" fontSize="8" fontFamily="monospace">ROUTE ACTIVITY / 7 PERIODS</text>
    <g stroke="#28434d" strokeWidth="1">{Array.from({length:4},(_,i)=><path key={i} d={`M88 ${220+i*19}H380`}/>)}</g><g fill="#78939d" fontSize="7" fontFamily="monospace"><text x="64" y="223">100</text><text x="64" y="250">50</text><text x="64" y="278">0</text></g>
    <path d="M88 274L136 260L184 268L232 238L280 250L328 224L376 232" fill="none" stroke="#72f4e5" strokeWidth="2.8"/>
    <path d="M88 274L136 260L184 268L232 238L280 250L328 224L376 232V294H88Z" fill="#72f4e5" opacity=".1"/>
    <rect x="404" y="188" width="184" height="118" rx="6" fill="#0b1b25" stroke="#28434d"/>
    <text x="418" y="207" fill="#9dbac4" fontSize="9" fontFamily="monospace">DELIVERY STATUS</text>
    {["ON TIME","IN TRANSIT","AT RISK"].map((v,i)=><g key={v}><text x="418" y={232+i*23} fill="#c5d9df" fontSize="9" fontFamily="monospace">{v}</text><rect x="490" y={222+i*23} width="82" height="7" rx="3" fill="#203640"/><rect x="490" y={222+i*23} width={[68,53,18][i]} height="7" rx="3" fill={c[i]}/></g>)}
  </g>;
}

function EcoArtwork({ c }) {
  return <g>
    <path d="M24 265L320 90L616 265L320 340Z" fill="#142d2a" stroke="#7bd8bb" strokeOpacity=".45"/>
    <path d="M24 265L320 90V170L24 340Z" fill="#183e35"/><path d="M320 90L616 265V340L320 170Z" fill="#245448"/>
    <path d="M24 265L320 340L616 265" fill="none" stroke="#c8ee79" strokeOpacity=".5"/>
    <path d="M72 258L176 197L277 254L380 193L498 257" fill="none" stroke="#c8ee79" strokeWidth="15" strokeLinecap="round"/>
    <path d="M72 258L176 197L277 254L380 193L498 257" fill="none" stroke="#f1ffd2" strokeWidth="2" strokeDasharray="7 8"/>
    <g>{Array.from({length:13},(_,i)=>{const x=70+(i%5)*104,y=128+Math.floor(i/5)*60;return <g key={i} transform={`translate(${x} ${y})`}><path d="M0 34V8" stroke="#c8ee79" strokeWidth="3"/><path d="M0 16Q-26 -4 -30 14Q-19 31 0 16Q22 -7 30 12Q22 31 0 16" fill={i%2?"#5aa889":"#91c76c"}/></g>})}</g>
    <g fill="#dfffa8"><path d="M462 88l30-18 30 18v34l-30 18-30-18z"/><path d="M510 158l22-13 22 13v26l-22 13-22-13z" opacity=".6"/></g>
    <text x="38" y="40" fill="#e7f8df" fontSize="11" fontFamily="monospace">ECORUTA / REGENERATIVE WORLD</text>
    <text x="420" y="318" fill="#c8ee79" fontSize="10" fontFamily="monospace">EXPLORE · RESTORE · REPEAT</text>
  </g>;
}

function SynergiaArtwork({ c }) {
  return <g>
    <rect x="28" y="30" width="584" height="300" rx="16" fill="#201c2c" stroke="#ffb59e" strokeOpacity=".28"/>
    <path d="M28 198C90 120 143 110 210 164C266 209 307 258 373 214C435 173 492 93 612 136V330H28Z" fill="#c47f88" opacity=".34"/>
    <path d="M28 250C106 188 153 202 216 248C281 296 337 300 405 246C475 190 530 188 612 220V330H28Z" fill="#d4b78b" opacity=".42"/>
    <path d="M28 120C112 45 186 76 234 126C290 184 349 170 398 112C461 38 539 52 612 92" fill="none" stroke="#ffcfb8" strokeWidth="2" opacity=".8"/>
    <g transform="translate(84 76)"><rect width="148" height="84" rx="9" fill="#fff0e8" fillOpacity=".92"/><text x="16" y="27" fill="#45323a" fontSize="9" fontFamily="monospace">DAILY RHYTHM / CONCEPT</text><text x="16" y="58" fill="#45323a" fontSize="24" fontWeight="600">07:30</text><path d="M16 70h112" stroke="#c47f88" strokeWidth="3"/></g>
    <g transform="translate(402 184)"><rect width="166" height="92" rx="9" fill="#f8e5d9" fillOpacity=".94"/><text x="16" y="24" fill="#45323a" fontSize="9" fontFamily="monospace">WELLBEING / SAMPLE</text><text x="16" y="62" fill="#45323a" fontSize="30" fontWeight="600">8.6</text><text x="84" y="60" fill="#9e6d70" fontSize="10">/ 10</text><path d="M16 76h130" stroke="#d4b78b" strokeWidth="5" strokeLinecap="round"/></g>
    <g fill="#ffcfb8"><path d="M318 65c-26 19-29 52 0 75 29-23 26-56 0-75z"/><path d="M347 92c-15 19-9 42 15 50 15-23 4-44-15-50z" opacity=".7"/></g>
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
    <path d="M82 270L128 252L174 258L220 230L266 242L312 218L358 232" fill="none" stroke="#72f4e5" strokeWidth="3"/>
    <g fill="#8ea2c0" fontSize="7" fontFamily="monospace"><text x="82" y="303" textAnchor="middle">W1</text><text x="128" y="303" textAnchor="middle">W2</text><text x="174" y="303" textAnchor="middle">W3</text><text x="220" y="303" textAnchor="middle">W4</text><text x="266" y="303" textAnchor="middle">W5</text><text x="312" y="303" textAnchor="middle">W6</text><text x="358" y="303" textAnchor="middle">W7</text></g>
    <rect x="392" y="170" width="196" height="140" rx="6" fill="#101b30" stroke="#293958"/>
    <text x="408" y="192" fill="#92a9c9" fontSize="9" fontFamily="monospace">CENTER COMPARISON / INDEX</text>
    {["LIMA","PIURA","CALLAO","AREQUIPA"].map((v,i)=><g key={v}><text x="408" y={218+i*22} fill="#c8d8ef" fontSize="9" fontFamily="monospace">{v}</text><rect x="470" y={209+i*22} width="100" height="7" rx="3" fill="#263450"/><rect x="470" y={209+i*22} width={[88,58,74,42][i]} height="7" rx="3" fill={c[i%3]}/><text x="574" y={218+i*22} fill="#c8d8ef" fontSize="8" textAnchor="end" fontFamily="monospace">{[88,58,74,42][i]}</text></g>)}
  </g>;
}

export function ProjectVisual({ type }) {
  const c = palettes[type] || palettes.control;
  return <svg className={`project-visual-svg project-visual-${type}`} viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    {type === "control" && <ControlArtwork c={c}/>}
    {type === "eco" && <EcoArtwork c={c}/>}
    {type === "synergia" && <SynergiaArtwork c={c}/>}
    {type === "data" && <DataArtwork c={c}/>}
  </svg>;
}

export function VisualPanel({ type, className = "" }) {
  const labels = {
    about: ["SYSTEM ARCHITECTURE", "ENGINEERING / AUTOMATION / DESIGN"],
    manifesto: ["FROM THOUGHT TO FORM", "IDEA / LOGIC / IMPACT"],
    capabilities: ["TOOLS IN MOTION", "BUILD / CONNECT / ANALYZE"],
    profile: ["A CONTINUOUS EVOLUTION", "LEARN / APPLY / CREATE"],
    contact: ["AN OPEN POSSIBILITY", "CONNECT / COLLABORATE / BUILD"]
  };
  return <div className={`section-visual section-visual-${type} ${className}`} aria-hidden="true">
    <div className="visual-caption"><span>{labels[type]?.[0]}</span><i>✳</i></div>
    {type === "about" && <svg className="visual-art visual-art-about" viewBox="0 0 700 500" role="presentation">
      <defs>
        <linearGradient id="aboutTop" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d4e6c7"/><stop offset="1" stopColor="#779b83"/></linearGradient>
        <linearGradient id="aboutSide" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#355f4d"/><stop offset="1" stopColor="#1c3b34"/></linearGradient>
        <linearGradient id="aboutViolet" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b7a4d5"/><stop offset="1" stopColor="#55456e"/></linearGradient>
        <filter id="aboutShadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
      </defs>
      <path d="M112 382L340 250L595 382L366 482Z" fill="#203b31" opacity=".14" filter="url(#aboutShadow)"/>
      <g className="visual-float visual-float-a">
        <path d="M112 292L270 200L428 292L270 384Z" fill="url(#aboutTop)" stroke="#315c4b" strokeWidth="1.5"/>
        <path d="M112 292V340L270 432V384Z" fill="#345e4c"/>
        <path d="M270 384L428 292V340L270 432Z" fill="#244638"/>
        <path d="M168 292L270 233L372 292L270 351Z" fill="none" stroke="#f1f4dc" strokeWidth="2" opacity=".8"/>
      </g>
      <g className="visual-float visual-float-b">
        <path d="M310 164L430 94L550 164L430 234Z" fill="url(#aboutViolet)" stroke="#57496e" strokeWidth="1.5"/>
        <path d="M310 164V202L430 272V234Z" fill="#51436b"/>
        <path d="M430 234L550 164V202L430 272Z" fill="#352c4b"/>
        <path d="M370 164L430 129L490 164L430 199Z" fill="none" stroke="#eee8fa" strokeWidth="2"/>
      </g>
      <g fill="none" stroke="#416d58" strokeWidth="2.5" strokeDasharray="5 8">
        <path d="M270 200L370 164"/><path d="M428 292L490 164"/><path d="M270 384L430 234"/>
      </g>
      <g fill="#b6d96d" stroke="#f6f5e9" strokeWidth="2"><path d="M270 187l12 13-12 13-12-13z"/><path d="M428 279l12 13-12 13-12-13z"/></g>
      <g fill="#263f34" fontFamily="monospace" fontSize="11" fontWeight="600"><text x="74" y="92">01 / STRUCTURE</text><text x="478" y="330">02 / CONNECTION</text><text x="84" y="454">03 / OUTCOME</text></g>
      <path d="M76 108H190M478 345H610M84 438H188" stroke="#829b65" strokeWidth="1.5"/>
    </svg>}
    {type === "manifesto" && <svg className="visual-art visual-art-manifesto" viewBox="0 0 900 500" role="presentation">
      <defs>
        <linearGradient id="manifestoA" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4f0d7"/><stop offset="1" stopColor="#8da95a"/></linearGradient>
        <linearGradient id="manifestoB" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8f9e64"/><stop offset="1" stopColor="#344c32"/></linearGradient>
        <linearGradient id="manifestoC" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a99ac6"/><stop offset="1" stopColor="#514565"/></linearGradient>
      </defs>
      <path d="M80 380L250 94L430 380Z" fill="url(#manifestoA)" stroke="#405a34" strokeWidth="2"/>
      <path d="M250 94L430 380L610 94Z" fill="url(#manifestoB)" stroke="#334b30" strokeWidth="2"/>
      <path d="M430 380L610 94L800 380Z" fill="url(#manifestoC)" stroke="#4c405f" strokeWidth="2"/>
      <path d="M80 380H800" stroke="#253d29" strokeWidth="2"/>
      <g className="visual-shard visual-shard-one"><path d="M250 94L290 24L328 110L250 146Z" fill="#e7e7c9" stroke="#344d32" strokeWidth="2"/></g>
      <g className="visual-shard visual-shard-two"><path d="M610 94L682 42L664 154L610 184Z" fill="#b6d96d" stroke="#405334" strokeWidth="2"/></g>
      <g className="visual-shard visual-shard-three"><path d="M430 380L392 300L470 276L508 342Z" fill="#d8c9e8" stroke="#514565" strokeWidth="2"/></g>
      <path d="M250 94L430 380L610 94M80 380L610 94M430 380L800 380" fill="none" stroke="#f1f1d9" strokeOpacity=".8" strokeWidth="1.5"/>
      <g fill="#1d3324" fontFamily="monospace" fontSize="13" fontWeight="700" textAnchor="middle"><text x="250" y="420">IDEA</text><text x="440" y="420">LOGIC</text><text x="620" y="420">IMPACT</text></g>
      <g fill="none" stroke="#263e2b" strokeWidth="1.5"><path d="M250 435V455H620V435"/><path d="M250 455L440 478L620 455"/></g>
    </svg>}
    {type === "capabilities" && <svg className="visual-art visual-art-capabilities" viewBox="0 0 700 300" role="presentation">
      <defs>
        <linearGradient id="capMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#43535a"/><stop offset=".5" stopColor="#182832"/><stop offset="1" stopColor="#0c171d"/></linearGradient>
        <linearGradient id="capGlow" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#35c9b7"/><stop offset=".5" stopColor="#8bbd42"/><stop offset="1" stopColor="#8d79d8"/></linearGradient>
      </defs>
      <path d="M70 218L350 56L630 218L350 278Z" fill="#aeb8aa" opacity=".25"/>
      <g className="visual-float visual-float-a">
        <path d="M112 92L350 22L588 92L350 162Z" fill="url(#capMetal)" stroke="#344c53" strokeWidth="2"/>
        <path d="M112 92V196L350 266V162Z" fill="#243941" stroke="#344c53"/>
        <path d="M350 162L588 92V196L350 266Z" fill="#15272e" stroke="#344c53"/>
      </g>
      <g fill="#e8f1e9" fontFamily="monospace" fontSize="20" fontWeight="700" textAnchor="middle"><text x="220" y="112">PY</text><text x="350" y="82">JS</text><text x="480" y="112">SQL</text></g>
      <path d="M220 122V188L350 226L480 188V122" fill="none" stroke="url(#capGlow)" strokeWidth="3" strokeLinecap="round"/>
      <g className="visual-scan" fill="none" stroke="url(#capGlow)" strokeWidth="2"><path d="M170 150H530"/><path d="M190 174H510"/></g>
      <g fill="#536b62" fontFamily="monospace" fontSize="10" textAnchor="middle"><text x="220" y="208">AUTOMATE</text><text x="350" y="244">DEVELOP</text><text x="480" y="208">ANALYZE</text></g>
      <path d="M350 22V-2M112 92L78 72M588 92L622 72" stroke="#78935e" strokeWidth="2" strokeDasharray="4 6"/>
      <circle cx="350" cy="22" r="5" fill="#8bbd42"/>
    </svg>}
    {type === "profile" && <svg className="visual-art visual-art-profile" viewBox="0 0 760 620" role="presentation">
      <defs>
        <linearGradient id="profileChrome" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8f8f2"/><stop offset=".22" stopColor="#72f4e5"/><stop offset=".48" stopColor="#243d54"/><stop offset=".72" stopColor="#b8df72"/><stop offset="1" stopColor="#f3fbff"/></linearGradient>
        <linearGradient id="profileDark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#132b3a"/><stop offset="1" stopColor="#304a5b"/></linearGradient>
        <filter id="profileGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
      </defs>
      <path d="M128 322C96 180 222 70 354 126C466 174 488 278 582 242C682 204 680 382 560 438C442 492 350 374 264 462C178 550 82 452 128 322Z" fill="none" stroke="#72f4e5" strokeWidth="34" opacity=".12" filter="url(#profileGlow)"/>
      <g className="visual-ribbon">
        <path d="M128 322C96 180 222 70 354 126C466 174 488 278 582 242C682 204 680 382 560 438C442 492 350 374 264 462C178 550 82 452 128 322Z" fill="none" stroke="url(#profileChrome)" strokeWidth="27" strokeLinecap="round"/>
        <path d="M128 322C96 180 222 70 354 126C466 174 488 278 582 242C682 204 680 382 560 438C442 492 350 374 264 462C178 550 82 452 128 322Z" fill="none" stroke="#f0ffff" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 12" opacity=".7"/>
      </g>
      <path d="M90 310H670M380 68V550" stroke="#9dc8d0" strokeOpacity=".18" strokeDasharray="3 10"/>
      <g fill="#b8df72" fontFamily="monospace" fontSize="11"><text x="96" y="90">LEARNING / 01</text><text x="526" y="520">EVOLUTION / ∞</text></g>
      <circle cx="354" cy="126" r="7" fill="#f2ffff"/><circle cx="560" cy="438" r="7" fill="#b8df72"/>
    </svg>}
    {type === "contact" && <svg className="visual-art visual-art-contact" viewBox="0 0 800 500" role="presentation">
      <defs>
        <linearGradient id="contactPortal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f5f6dc"/><stop offset=".5" stopColor="#9dbd62"/><stop offset="1" stopColor="#304629"/></linearGradient>
        <linearGradient id="contactDepth" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#253a24"/><stop offset=".5" stopColor="#10190f"/><stop offset="1" stopColor="#526d36"/></linearGradient>
      </defs>
      <path d="M70 70H560L760 250L560 430H70L270 250Z" fill="#263d24" fillOpacity=".08" stroke="#526b38" strokeWidth="2"/>
      <path d="M160 112H520L680 250L520 388H160L320 250Z" fill="url(#contactPortal)" fillOpacity=".58" stroke="#344b2b" strokeWidth="3"/>
      <path d="M250 150H480L590 250L480 350H250L360 250Z" fill="url(#contactDepth)" stroke="#1d2c1a" strokeWidth="3"/>
      <path d="M360 250L480 150V350Z" fill="#b8d96b" fillOpacity=".22"/>
      <path d="M70 70L270 250L70 430M560 70L760 250L560 430" fill="none" stroke="#273e22" strokeWidth="3"/>
      <g className="visual-portal-light"><path d="M360 250H530M480 150L590 250L480 350" fill="none" stroke="#e7f3c4" strokeWidth="4" strokeLinecap="square"/></g>
      <g fill="#263c24" fontFamily="monospace" fontSize="11"><text x="80" y="48">OPEN CHANNEL / 001</text><text x="535" y="472">NEXT: COLLABORATION</text></g>
      <path d="M90 458H280" stroke="#829b65" strokeWidth="2"/>
    </svg>}
  </div>;
}
