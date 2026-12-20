import React from "react";
import { ContactGraphic } from "./ContactGraphic.jsx";
import { AboutGraphic } from "./AboutGraphic.jsx";
import { CapabilitiesOverview } from "./CapabilityGraphics.jsx";

const palettes = {
  control: ["#F4AE72", "#FFBD5B", "#FFE08C"],
  eco: ["#EE8C79", "#D8A27B", "#FFD58D"],
  synergia: ["#FFB59E", "#F2D58A", "#FFE6A7"],
  data: ["#F4AE72", "#FFCE7B", "#FFE69C"],
  boulder: ["#EE8B78", "#D78A4C", "#F1D49A"],
  zombie: ["#FF5B55", "#E0A175", "#C9BAA6"],
  maze: ["#FFC580", "#F2CA72", "#FFE6A7"]
};

function ControlArtwork({ c }) {
  return <g>
    <rect x="34" y="34" width="572" height="292" rx="12" fill="#17130D" stroke="#F4AE72" strokeOpacity=".35"/>
    <rect x="34" y="34" width="572" height="34" rx="12" fill="#2B2217"/>
    <circle cx="55" cy="51" r="4" fill="#FF8D85"/><circle cx="70" cy="51" r="4" fill="#F4D27A"/><circle cx="85" cy="51" r="4" fill="#F4AE72"/><circle className="a-ping" cx="588" cy="51" r="4" fill="#F4AE72"/><text x="572" y="55" textAnchor="end" fill="#F4AE72" fontSize="8" fontFamily="monospace">LIVE</text>
    <text x="108" y="55" fill="#DBCAB8" fontSize="10" fontFamily="monospace">CONTROL TOWER / OPERATIONS OVERVIEW · SAMPLE VALUES</text>
    <rect x="52" y="84" width="156" height="90" rx="6" fill="#281F15" stroke="#4D3C28"/>
    <text x="66" y="104" fill="#C4B29D" fontSize="9" fontFamily="monospace">SERVICE LEVEL</text><text x="66" y="148" fill="#FFF3E8" fontSize="34" fontWeight="600">96.8%</text>
    <path d="M66 158h118" stroke="#F4AE72" strokeWidth="3"/>
    <rect x="220" y="84" width="166" height="90" rx="6" fill="#281F15" stroke="#4D3C28"/>
    <text x="234" y="104" fill="#C4B29D" fontSize="9" fontFamily="monospace">ROUTES MONITORED</text><text x="234" y="148" fill="#FFF3E8" fontSize="34" fontWeight="600">128</text>
    <g fill="#F4AE72">{Array.from({length:8},(_,i)=><rect key={i} className="a-bar" style={{animationDelay:`${i*.18}s`}} x={234+i*17} y={157-(i*13%28)} width="9" height={i*13%28+4} rx="2" opacity=".7"/>)}</g>
    <rect x="398" y="84" width="190" height="90" rx="6" fill="#281F15" stroke="#4D3C28"/>
    <text x="412" y="104" fill="#C4B29D" fontSize="9" fontFamily="monospace">PENDING DELIVERIES</text><text x="412" y="148" fill="#FFF3E8" fontSize="34" fontWeight="600">024</text>
    <rect x="52" y="188" width="340" height="118" rx="6" fill="#1F1911" stroke="#4D3C28"/><text x="64" y="202" fill="#C4B29D" fontSize="8" fontFamily="monospace">ROUTE ACTIVITY / 7 PERIODS</text>
    <g stroke="#4D3C28" strokeWidth="1">{Array.from({length:4},(_,i)=><path key={i} d={`M88 ${220+i*19}H380`}/>)}</g><g fill="#9B897A" fontSize="7" fontFamily="monospace"><text x="64" y="223">100</text><text x="64" y="250">50</text><text x="64" y="278">0</text></g>
    <path className="a-line" pathLength="1" d="M88 274L136 260L184 268L232 238L280 250L328 224L376 232" fill="none" stroke="#F4AE72" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/><circle r="4.5" fill="#FFF3E8"><animateMotion dur="4.5s" repeatCount="indefinite" path="M88 274L136 260L184 268L232 238L280 250L328 224L376 232" calcMode="spline" keyTimes="0;.45;1" keyPoints="0;1;1" keySplines=".65 0 .35 1;0 0 1 1"/></circle><rect className="a-scan" x="88" y="212" width="292" height="2" fill="#F4AE72"/>
    <path className="a-area" d="M88 274L136 260L184 268L232 238L280 250L328 224L376 232V294H88Z" fill="url(#gArea1)"/>
    <rect x="404" y="188" width="184" height="118" rx="6" fill="#1F1911" stroke="#4D3C28"/>
    <text x="418" y="207" fill="#C4B29D" fontSize="9" fontFamily="monospace">DELIVERY STATUS</text>
    {["ON TIME","IN TRANSIT","AT RISK"].map((v,i)=><g key={v}><text x="418" y={232+i*23} fill="#DFD3C5" fontSize="9" fontFamily="monospace">{v}</text><rect x="490" y={222+i*23} width="82" height="7" rx="3" fill="#403120"/><rect className="a-grow" style={{animationDelay:`${i*.25}s`}} x="490" y={222+i*23} width={[68,53,18][i]} height="7" rx="3" fill={c[i]}/></g>)}
  </g>;
}

function EcoArtwork({ c }) {
  return <g>
    <path d="M24 265L320 90L616 265L320 340Z" fill="#2A2017" stroke="#D8A27B" strokeOpacity=".45"/>
    <path d="M24 265L320 90V170L24 340Z" fill="#3E2918"/><path d="M320 90L616 265V340L320 170Z" fill="#543924"/>
    <path d="M24 265L320 340L616 265" fill="none" stroke="#EE8C79" strokeOpacity=".5"/>
    <path d="M72 258L176 197L277 254L380 193L498 257" fill="none" stroke="#EE8C79" strokeWidth="15" strokeLinecap="round"/>
    <path className="a-dash" d="M72 258L176 197L277 254L380 193L498 257" fill="none" stroke="#FFD9D2" strokeWidth="2" strokeDasharray="7 8"/><circle r="6" fill="#FFDED8"><animateMotion dur="6s" repeatCount="indefinite" path="M72 258L176 197L277 254L380 193L498 257"/></circle>
    <g>{Array.from({length:13},(_,i)=>{const x=70+(i%5)*104,y=128+Math.floor(i/5)*60;return <g key={i} transform={`translate(${x} ${y})`}><g className="a-sway" style={{animationDelay:`${-i*.45}s`}}><path d="M0 34V8" stroke="#EE8C79" strokeWidth="3"/><path d="M0 16Q-26 -4 -30 14Q-19 31 0 16Q22 -7 30 12Q22 31 0 16" fill={i%2?"#A87A5A":"#C7806C"}/></g></g>})}</g>
    <g className="visual-float visual-float-a" fill="#FFB7A8"><path d="M462 88l30-18 30 18v34l-30 18-30-18z"/><path d="M510 158l22-13 22 13v26l-22 13-22-13z" opacity=".6"/></g>
    <g fill="#FFD9D2">{[[120,96],[250,70],[420,230],[560,120],[330,300],[90,200]].map(([x,y],i)=><circle key={i} className="a-twinkle" style={{animationDelay:`${-i*.7}s`}} cx={x} cy={y} r="2.4"/>)}</g><text x="38" y="40" fill="#F8E5DF" fontSize="11" fontFamily="monospace">ECORUTA / REGENERATIVE WORLD</text>
    <text x="420" y="318" fill="#EE8C79" fontSize="10" fontFamily="monospace">EXPLORE · RESTORE · REPEAT</text>
  </g>;
}

function SynergiaArtwork({ c }) {
  return <g>
    <rect x="28" y="30" width="584" height="300" rx="16" fill="#29241F" stroke="#FFB59E" strokeOpacity=".28"/>
    <path className="a-wave" d="M28 198C90 120 143 110 210 164C266 209 307 258 373 214C435 173 492 93 612 136V330H28Z" fill="#C47F88" opacity=".34"/>
    <path className="a-wave a-wave-b" d="M28 250C106 188 153 202 216 248C281 296 337 300 405 246C475 190 530 188 612 220V330H28Z" fill="#D4B78B" opacity=".42"/>
    <path d="M28 120C112 45 186 76 234 126C290 184 349 170 398 112C461 38 539 52 612 92" fill="none" stroke="#FFCFB8" strokeWidth="2" opacity=".8"/>
    <g className="visual-float visual-float-a"><g transform="translate(84 76)"><rect width="148" height="84" rx="9" fill="#FFF0E8" fillOpacity=".92"/><text x="16" y="27" fill="#443B33" fontSize="9" fontFamily="monospace">DAILY RHYTHM / CONCEPT</text><text x="16" y="58" fill="#443B33" fontSize="24" fontWeight="600">07:30</text><path d="M16 70h112" stroke="#C47F88" strokeWidth="3"/></g></g>
    <g className="visual-float visual-float-b"><g transform="translate(402 184)"><rect width="166" height="92" rx="9" fill="#F8E5D9" fillOpacity=".94"/><text x="16" y="24" fill="#443B33" fontSize="9" fontFamily="monospace">WELLBEING / SAMPLE</text><text x="16" y="62" fill="#443B33" fontSize="30" fontWeight="600">8.6</text><text x="84" y="60" fill="#978474" fontSize="10">/ 10</text><path className="a-grow" d="M16 76h130" stroke="#D4B78B" strokeWidth="5" strokeLinecap="round"/></g></g>
    <g className="a-breathe" fill="#FFCFB8"><path d="M318 65c-26 19-29 52 0 75 29-23 26-56 0-75z"/><path d="M347 92c-15 19-9 42 15 50 15-23 4-44-15-50z" opacity=".7"/></g>
    <text x="48" y="312" fill="#FFF0E8" fontSize="10" fontFamily="monospace">MOVE WITH INTENTION / LIVE WITH BALANCE</text>
  </g>;
}

function DataArtwork({ c }) {
  return <g>
    <rect x="28" y="28" width="584" height="304" rx="12" fill="#1D1810" stroke="#FFCE7B" strokeOpacity=".3"/>
    <text x="50" y="55" fill="#FFF1DB" fontSize="11" fontFamily="monospace">BASAV / TTII BUSINESS INTELLIGENCE · SAMPLE DATA</text>
    <g transform="translate(50 78)"><rect width="150" height="76" rx="6" fill="#362915"/><text x="14" y="22" fill="#C9B392" fontSize="9" fontFamily="monospace">TOTAL MOVEMENTS</text><text x="14" y="57" fill="#FFF9F1" fontSize="28">1,284</text></g>
    <g transform="translate(212 78)"><rect width="150" height="76" rx="6" fill="#362915"/><text x="14" y="22" fill="#C9B392" fontSize="9" fontFamily="monospace">OCCUPANCY</text><text x="14" y="57" fill="#FFF9F1" fontSize="28">96.9%</text></g>
    <g transform="translate(374 78)"><rect width="214" height="76" rx="6" fill="#362915"/><text x="14" y="22" fill="#C9B392" fontSize="9" fontFamily="monospace">AVG. LEAD TIME</text><text x="14" y="57" fill="#FFF9F1" fontSize="28">18.4h</text></g>
    <rect x="50" y="170" width="328" height="140" rx="6" fill="#2A2216" stroke="#584629"/><text x="64" y="188" fill="#C9B392" fontSize="8" fontFamily="monospace">MOVEMENT TREND / 7 PERIODS</text>
    <g stroke="#584629">{Array.from({length:4},(_,i)=><path key={i} d={`M82 ${215+i*25}H364`}/>)}</g><g fill="#C0AC8E" fontSize="7" fontFamily="monospace"><text x="62" y="218">100</text><text x="62" y="253">50</text><text x="68" y="293">0</text></g>
    <path className="a-area" d="M82 270L128 252L174 258L220 230L266 242L312 218L358 232V295H82Z" fill="url(#gArea2)"/><path className="a-line" pathLength="1" d="M82 270L128 252L174 258L220 230L266 242L312 218L358 232" fill="none" stroke="#F4AE72" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle r="4.5" fill="#FFF3E8"><animateMotion dur="4.5s" repeatCount="indefinite" path="M82 270L128 252L174 258L220 230L266 242L312 218L358 232" calcMode="spline" keyTimes="0;.45;1" keyPoints="0;1;1" keySplines=".65 0 .35 1;0 0 1 1"/></circle><rect className="a-scan" x="82" y="205" width="282" height="2" fill="#FFCE7B"/>
    <g fill="#C0AC8E" fontSize="7" fontFamily="monospace"><text x="82" y="303" textAnchor="middle">W1</text><text x="128" y="303" textAnchor="middle">W2</text><text x="174" y="303" textAnchor="middle">W3</text><text x="220" y="303" textAnchor="middle">W4</text><text x="266" y="303" textAnchor="middle">W5</text><text x="312" y="303" textAnchor="middle">W6</text><text x="358" y="303" textAnchor="middle">W7</text></g>
    <rect x="392" y="170" width="196" height="140" rx="6" fill="#2A2216" stroke="#584629"/>
    <text x="408" y="192" fill="#C9B392" fontSize="9" fontFamily="monospace">CENTER COMPARISON / INDEX</text>
    {["LIMA","PIURA","CALLAO","AREQUIPA"].map((v,i)=><g key={v}><text x="408" y={218+i*22} fill="#EFDFC8" fontSize="9" fontFamily="monospace">{v}</text><rect x="470" y={209+i*22} width="100" height="7" rx="3" fill="#504026"/><rect className="a-grow" style={{animationDelay:`${i*.2}s`}} x="470" y={209+i*22} width={[88,58,74,42][i]} height="7" rx="3" fill={c[i%3]}/><text x="574" y={218+i*22} fill="#EFDFC8" fontSize="8" textAnchor="end" fontFamily="monospace">{[88,58,74,42][i]}</text></g>)}
  </g>;
}


function BoulderArtwork() {
  const trees = [55, 112, 180, 455, 520, 585];
  return <g>
    <path d="M0 0H640V360H0Z" fill="#221913"/>
    <path d="M0 0L235 360H405L640 0" fill="#382417"/>
    <path d="M220 0L275 360H365L420 0" fill="#51463D" stroke="#C9A36B" strokeWidth="3"/>
    <path d="M286 0L310 360M354 0L330 360" stroke="#E3C48B" strokeOpacity=".5" strokeWidth="2" strokeDasharray="10 14"/>
    {trees.map((x,i)=><g key={x} opacity=".9"><path d={`M${x} 210V${70+(i%3)*25}`} stroke="#6B4930" strokeWidth="12"/><circle cx={x} cy={65+(i%3)*25} r={30+(i%2)*12} fill={i%2?"#734D39":"#5C3B28"}/></g>)}
    <g transform="translate(320 220)"><ellipse cy="48" rx="19" ry="8" fill="#100C09" opacity=".5"/><circle cy="-4" r="15" fill="#D6AA73"/><path d="M-15 12L-22 52H22L15 12Z" fill="#B78A50"/><path d="M-18 24L-35 45M18 24L35 45" stroke="#D6AA73" strokeWidth="8" strokeLinecap="round"/></g>
    <g transform="translate(470 66)"><path d="M-44 -12L-12 -42L28 -32L48 2L24 38L-24 34L-50 8Z" fill="#9C8B7C" stroke="#D9D3CD" strokeWidth="3"/><path d="M-22 -24L4 -30L20 -8L-2 2Z" fill="#C6BCB3" opacity=".6"/></g>
    <g fill="#E7D4A5" fontFamily="monospace" fontSize="11"><text x="28" y="34">JUNGLE RUN / SURVIVAL</text><text x="480" y="330">DODGE · JUMP · RUN</text></g>
    <path d="M18 294H622" stroke="#EE8B78" strokeOpacity=".4" strokeDasharray="3 8"/>
  </g>;
}

function ZombieArtwork() {
  return <g>
    <defs><linearGradient id="zHall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#433525"/><stop offset="1" stopColor="#15110B"/></linearGradient></defs>
    <rect x="24" y="24" width="592" height="312" rx="10" fill="#17130D" stroke="#FF5B55" strokeOpacity=".6"/>
    <path d="M160 52H480L580 300H60Z" fill="url(#zHall)" stroke="#9A8878" strokeOpacity=".5" strokeWidth="2"/>
    <path d="M160 52L320 180L480 52M60 300L320 180L580 300M160 52V300M480 52V300" fill="none" stroke="#9B8A7B" strokeOpacity=".4" strokeWidth="2"/>
    {Array.from({length:5},(_,i)=><path key={i} d={`M${190+i*65} 58V${85+i*13}`} stroke="#E0A175" strokeWidth="3" opacity=".7"/>)}
    <path d="M276 205Q265 174 287 154L306 147L324 154L342 181L346 230L280 230Z" fill="#78695B"/><circle cx="306" cy="143" r="22" fill="#958373"/><circle cx="298" cy="142" r="4" fill="#FF5B55"/><circle cx="315" cy="142" r="4" fill="#FF5B55"/>
    <path d="M270 225L235 274M340 225L372 272" stroke="#7E6D5F" strokeWidth="18" strokeLinecap="round"/>
    <circle cx="320" cy="180" r="50" fill="none" stroke="#E0A175" strokeOpacity=".8" strokeDasharray="4 8"/>
    <path d="M305 180H335M320 165V195" stroke="#FF5B55" strokeWidth="2"/>
    <g fontFamily="monospace" fontSize="10"><text x="44" y="48" fill="#FF7770">FACILITY 07 / ALERT</text><text x="44" y="318" fill="#E0A175">FPS · LABORATORY · EXTRACTION</text><text x="510" y="48" fill="#FF7770">HOSTILE</text></g>
    <path d="M38 70H90M550 70H602M38 290H90M550 290H602" stroke="#FF5B55" strokeWidth="2"/>
  </g>;
}

function MazeArtwork() {
  const walls = new Set(["1,1","2,1","4,1","5,1","7,1","1,2","4,2","7,2","1,3","2,3","4,3","5,3","7,3","3,4","5,4","7,4","1,5","3,5","4,5","7,5","1,6","5,6","7,6","2,7","3,7","5,7"]);
  const route = [[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[2,4],[2,5],[2,6],[3,6],[4,6],[4,7],[4,8],[5,8],[6,8],[7,8],[8,8]];
  return <g>
    <rect x="30" y="24" width="580" height="312" rx="10" fill="#261F15" stroke="#FFC580" strokeOpacity=".55"/>
    <text x="52" y="48" fill="#FFEDD9" fontFamily="monospace" fontSize="11">MAZE SOLVER / BACKTRACKING</text>
    {Array.from({length:9},(_,y)=>Array.from({length:9},(_,x)=>{
      const key=`${x},${y}`, px=68+x*30, py=72+y*27;
      const isWall=walls.has(key), isRoute=route.some(([rx,ry])=>rx===x&&ry===y);
      return <g key={key}><rect x={px} y={py} width="27" height="24" rx="2" fill={isWall?"#716356":isRoute?"#714C27":"#3B2E1B"} stroke="#766759" strokeWidth=".6"/>{isRoute&&<circle cx={px+13.5} cy={py+12} r="3.4" fill="#F0CFB7"/>}</g>;
    }))}
    <rect x="68" y="72" width="27" height="24" rx="3" fill="#F2CA72"/><text x="81.5" y="88" textAnchor="middle" fill="#2B2317" fontSize="10" fontWeight="bold">S</text>
    <rect x="308" y="288" width="27" height="24" rx="3" fill="#FFC580"/><text x="321.5" y="304" textAnchor="middle" fill="#282016" fontSize="10" fontWeight="bold">E</text>
    <path d="M392 110H566M392 156H542M392 202H560" stroke="#624F34" strokeWidth="1"/>
    <text x="400" y="94" fill="#FFC580" fontSize="10" fontFamily="monospace">RECURSIVE SEARCH</text>
    <text x="400" y="136" fill="#F5EDE3" fontSize="12" fontFamily="monospace">9 × 9 GRID</text>
    <text x="400" y="182" fill="#F5EDE3" fontSize="12" fontFamily="monospace">VISITED / PATH</text>
    <text x="400" y="228" fill="#F2CA72" fontSize="10" fontFamily="monospace">BACKTRACK → RETRY</text>
    <path d="M402 266H560" stroke="#FFC580" strokeWidth="2" strokeDasharray="5 6"><animate attributeName="stroke-dashoffset" values="0;-22" dur="1.5s" repeatCount="indefinite"/></path>
    <text x="400" y="294" fill="#CBBDAA" fontSize="9" fontFamily="monospace">FIND THE EXIT</text>
  </g>;
}

export function ProjectVisual({ type }) {
  const c = palettes[type] || palettes.control;
  return <svg className={`project-visual-svg project-visual-${type}`} viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs><linearGradient id="gArea1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4AE72" stopOpacity=".38"/><stop offset="1" stopColor="#F4AE72" stopOpacity="0"/></linearGradient><linearGradient id="gArea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCE7B" stopOpacity=".4"/><stop offset="1" stopColor="#F4AE72" stopOpacity="0"/></linearGradient></defs>
    {type === "control" && <ControlArtwork c={c}/>}
    {type === "eco" && <EcoArtwork c={c}/>}
    {type === "synergia" && <SynergiaArtwork c={c}/>}
    {type === "data" && <DataArtwork c={c}/>}\n    {type === "boulder" && <BoulderArtwork/>}\n    {type === "zombie" && <ZombieArtwork/>}\n    {type === "maze" && <MazeArtwork/>}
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
    {type === "about" && <AboutGraphic/>}
    {type === "capabilities" && <CapabilitiesOverview/>}
    {type === "contact" && <ContactGraphic/>}
  </div>;
}
