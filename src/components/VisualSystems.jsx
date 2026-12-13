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
    <g stroke="#28434d" strokeWidth="1">{Array.from({length:4},(_,i)=><path key={i} d={`M88 ${220+i*19}H380`}/>)}</g><g fill="#78939d" fontSize="7" fontFamily="monospace"><text x="64" y="223">100</text><text x="64" y="261">50</text><text x="64" y="299">0</text></g>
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
    <g transform="translate(402 184)"><rect width="166" height="92" rx="9" fill="#f8e5d9" fillOpacity=".94"/><text x="16" y="24" fill="#45323a" fontSize="9" fontFamily="monospace">WELLBEING SCORE / SAMPLE</text><text x="16" y="62" fill="#45323a" fontSize="30" fontWeight="600">8.6</text><text x="84" y="60" fill="#9e6d70" fontSize="10">/ 10</text><path d="M16 76h130" stroke="#d4b78b" strokeWidth="5" strokeLinecap="round"/></g>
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
    <g stroke="#293958">{Array.from({length:4},(_,i)=><path key={i} d={`M82 ${210+i*25}H364`}/>)}</g><g fill="#8ea2c0" fontSize="7" fontFamily="monospace"><text x="62" y="213">100</text><text x="62" y="263">50</text><text x="68" y="309">0</text></g>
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
  return <div className={`section-visual section-visual-${type} ${className}`} aria-hidden="true">
    <div className="visual-caption"><span>VISUAL SYSTEM / {type.toUpperCase()}</span><i>✳</i></div>
    {type === "about" && <svg viewBox="0 0 700 500">
      <path d="M40 400L210 90L380 400Z" fill="#24483e" fillOpacity=".16" stroke="#24483e" strokeOpacity=".95"/>
      <path d="M210 90L490 90L660 400H380Z" fill="#51436f" fillOpacity=".13" stroke="#51436f" strokeOpacity=".9"/>
      <path d="M210 90L380 400L490 90M40 400L490 90M210 90L660 400" stroke="#344f45" strokeOpacity=".48"/>
      <g fill="#315c50"><rect x="94" y="332" width="76" height="10" rx="2"/><rect x="248" y="246" width="98" height="10" rx="2"/><rect x="448" y="332" width="102" height="10" rx="2"/></g>
      <g fill="#426f60"><rect x="120" y="350" width="24" height="24"/><rect x="284" y="264" width="24" height="24"/><rect x="486" y="350" width="24" height="24"/></g>
      <text x="42" y="44" fill="#314a45" fontSize="11" fontFamily="monospace">SYSTEMS THINKING / THREE CONNECTED DISCIPLINES</text>
      <g fill="#203c35" fontSize="13" fontWeight="600" textAnchor="middle"><text x="132" y="310">ENGINEERING</text><text x="297" y="222">AUTOMATION</text><text x="499" y="310">CREATIVITY</text></g>
    </svg>}
    {type === "manifesto" && <svg viewBox="0 0 900 500">
      <g transform="translate(55 55)">
        <path d="M0 320L170 40L330 320Z" fill="#254b3c" fillOpacity=".13" stroke="#254b3c" strokeWidth="3"/>
        <path d="M170 40L340 320L500 40Z" fill="#4b4169" fillOpacity=".13" stroke="#4b4169" strokeWidth="3"/>
        <path d="M340 320L500 40L670 320Z" fill="#40591e" fillOpacity=".12" stroke="#40591e" strokeWidth="3"/>
        <path d="M0 320H670M170 40L500 40" stroke="#304b2d" strokeOpacity=".5" strokeDasharray="5 8"/>
        <g fill="#203c35" fontSize="13" fontWeight="600" fontFamily="monospace" textAnchor="middle"><text x="165" y="355">IDEA</text><text x="335" y="355">LOGIC</text><text x="505" y="355">IMPACT</text></g>
        <g fill="#315c50"><rect x="148" y="170" width="44" height="44" transform="rotate(45 170 192)"/><rect x="478" y="170" width="44" height="44" transform="rotate(45 500 192)"/></g>
      </g>
      <text x="58" y="460" fill="#263f31" fontSize="11" fontFamily="monospace">IDEA → LOGIC → IMPACT</text>
    </svg>}
    {type === "capabilities" && <svg viewBox="0 0 700 300">
      <g transform="translate(38 40)">
        {["PY","JS","SQL","3D","BI"].map((v,i)=><g key={v} transform={`translate(${i*126} 0)`}>
          <path d="M0 18L22 0H92L114 18V174L92 192H22L0 174Z" fill="#182832" fillOpacity=".96" stroke={["#35c9b7","#6289ed","#9b73d8","#8bbd42","#35c9b7"][i]} strokeOpacity="1"/>
          <text x="57" y="94" textAnchor="middle" fill="#f0f5f3" fontSize="30" fontWeight="600">{v}</text>
          <path d="M20 118H94" stroke="#82949a" strokeOpacity=".8"/><text x="57" y="145" textAnchor="middle" fill="#c4d1d0" fontSize="9" fontFamily="monospace">{["AUTOMATE","DEVELOP","QUERY","CREATE","ANALYZE"][i]}</text>
        </g>)}
      </g>
    </svg>}
    {type === "profile" && <svg viewBox="0 0 760 620">
      <path d="M110 80H650V540H110Z" fill="#0b1723" fillOpacity=".3" stroke="#72f4e5" strokeOpacity=".55"/>
      <path d="M110 160H650M110 240H650M110 320H650M110 400H650M110 480H650" stroke="#a6cbd2" strokeOpacity=".18"/>
      <g fill="#72f4e5" fontFamily="monospace" fontSize="12"><text x="138" y="128">01 / ENGINEERING</text><text x="138" y="208">02 / SUPPLY CHAIN</text><text x="138" y="288">03 / AUTOMATION</text><text x="138" y="368">04 / DATA & BI</text><text x="138" y="448">05 / DIGITAL EXPERIENCE</text></g>
      <g fill="#e9faff" fontSize="24" fontWeight="600"><text x="470" y="132">UPN</text><text x="470" y="212">TMS</text><text x="470" y="292">PY / SAP</text><text x="470" y="372">SQL</text><text x="470" y="452">WEB / 3D</text></g>
      <path d="M92 120V470" stroke="#c8ee79" strokeWidth="3"/>{[120,200,280,360,440].map(y=><path key={y} d={`M82 ${y}H102`} stroke="#c8ee79" strokeWidth="3"/>)}
      <text x="112" y="580" fill="#a9c9d1" fontSize="11" fontFamily="monospace">LEARNING IN MOTION / BUILDING WITH PURPOSE</text>
    </svg>}
    {type === "contact" && <svg viewBox="0 0 800 500">
      <path d="M90 90H490L710 250L490 410H90L310 250Z" fill="#10140d" fillOpacity=".18" stroke="#10140d" strokeOpacity=".72" strokeWidth="2"/>
      <path d="M90 90L310 250L90 410M310 250H710" fill="none" stroke="#10140d" strokeOpacity=".7" strokeWidth="2.5"/>
      <path d="M490 90L710 250L490 410" fill="none" stroke="#10140d" strokeOpacity=".85" strokeWidth="5"/>
      <g fill="#10140d" fontFamily="monospace"><text x="110" y="135" fontSize="12">OPEN CHANNEL / 001</text><text x="110" y="375" fontSize="12">IDEAS BECOME REAL WHEN SHARED.</text></g>
      <path d="M560 208H650M620 178L650 208L620 238" fill="none" stroke="#10140d" strokeWidth="5" strokeLinecap="square"/>
    </svg>}
  </div>;
}
