import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroScene } from "./scenes/HeroScene.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { number:"01", category:"AUTOMATION / PYTHON / SAP", title:"CONTROL TOWER", summary:"De procesos manuales a decisiones visibles.", description:"Una herramienta que conecta SAP, Python y Excel para automatizar reportes operativos, clasificar entregas y dar visibilidad a la operación TMS.", tags:["Python","SAP S/4HANA","Excel","UNIGIS TMS"], visual:"control", year:"2026" },
  { number:"02", category:"INTERACTIVE 3D / GAME DEVELOPMENT", title:"ECORUTA 3D", summary:"Un mundo que invita a explorar.", description:"Una experiencia tridimensional construida con Three.js. Exploración, interacción y diseño de entornos se encuentran en un espacio pensado para aprender jugando.", tags:["Three.js","JavaScript","3D","Game design"], visual:"eco", year:"2026" },
  { number:"03", category:"DIGITAL PRODUCT / FRONTEND", title:"SYNERGIA", summary:"Bienestar convertido en experiencia digital.", description:"Una plataforma web que reúne movimiento, alimentación equilibrada y descanso mediante una interfaz clara, identidad visual propia y diseño responsive.", tags:["React","UI / UX","CSS","Responsive"], visual:"synergia", year:"2026" },
  { number:"04", category:"DATA / BUSINESS INTELLIGENCE", title:"BASAV · TTII BI", summary:"Los datos también pueden contar historias.", description:"Un proyecto de inteligencia de negocios para estructurar, analizar y visualizar información relacionada con traslados y almacenes.", tags:["SQL","Power BI","Data modeling","BI"], visual:"data", year:"2026" }
];

const capabilities = [
  { id:"01", title:"AUTOMATION", headline:"Hacer que las cosas sucedan solas.", copy:"Conecto sistemas, archivos y procesos para reducir fricción operativa. Python, SAP, Excel y TMS como piezas de una misma solución.", stack:"PYTHON / SAP / PROCESS DESIGN" },
  { id:"02", title:"DIGITAL CRAFT", headline:"Diseñar también es construir.", copy:"Creo interfaces, sitios web y experiencias interactivas donde la lógica y la estética trabajan juntas.", stack:"REACT / JAVASCRIPT / THREE.JS" },
  { id:"03", title:"DATA SYSTEMS", headline:"Encontrar señales dentro del ruido.", copy:"Modelo, organizo y visualizo datos para convertir información dispersa en conocimiento que ayude a decidir.", stack:"SQL / POWER BI / ANALYTICS" }
];

function ProjectArtwork({ type }) {
  return <div className={`project-art project-art--${type}`} aria-hidden="true">
    <div className="art-grid" />
    {type === "control" && <><div className="control-orbit orbit-a" /><div className="control-orbit orbit-b" /><div className="control-core" /><div className="control-readout readout-a">LIVE / 096.8</div><div className="control-readout readout-b">ROUTE FLOW ↗</div><div className="control-bars"><i/><i/><i/><i/><i/><i/><i/></div></>}
    {type === "eco" && <><div className="eco-terrain terrain-a"/><div className="eco-terrain terrain-b"/><div className="eco-sun"/><div className="eco-path"/></>}
    {type === "synergia" && <><div className="synergy-disc disc-a"/><div className="synergy-disc disc-b"/><div className="synergy-disc disc-c"/><div className="synergy-word">S /</div><div className="synergy-line"/></>}
    {type === "data" && <><div className="data-wave wave-a"/><div className="data-wave wave-b"/><div className="data-columns"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="data-label">SIGNAL / 001</div></>}
    <span className="art-index">FIELD STUDY / {type.toUpperCase()}</span>
  </div>;
}

function ProjectCard({ project }) {
  return <article className="project-card reveal">
    <div className="project-card-top"><span>{project.number} / SELECTED WORK</span><span>{project.year}</span></div>
    <ProjectArtwork type={project.visual}/>
    <div className="project-card-copy">
      <span className="project-category">{project.category}</span>
      <h3>{project.title}</h3>
      <h4>{project.summary}</h4>
      <p>{project.description}</p>
      <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    </div>
  </article>;
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("app-ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      const ctx = gsap.context(() => {
        gsap.utils.toArray(".reveal").forEach((element) => {
          gsap.fromTo(element, { y: 54, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          });
        });
        gsap.utils.toArray(".capability-row").forEach((element, index) => {
          gsap.fromTo(element.querySelector(".capability-copy"), { x: index % 2 ? 42 : -42, opacity: 0 }, {
            x: 0, opacity: 1, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 78%", once: true }
          });
        });
        gsap.to(".manifesto-word", {
          backgroundPositionX: "100%", ease: "none",
          scrollTrigger: { trigger: ".manifesto", start: "top bottom", end: "bottom top", scrub: 1 }
        });
      });
      return () => { ctx.revert(); document.documentElement.classList.remove("app-ready"); };
    }
    return () => document.documentElement.classList.remove("app-ready");
  }, []);

  return <main className="site-shell">
    <ScrollProgress/>
    <Navigation/>
    <HeroScene/>

    <section className="intro-band" id="about">
      <div className="intro-meta reveal"><span>01 / A LITTLE ABOUT ME</span><span>LIMA, PERÚ · 2026</span></div>
      <div className="intro-layout">
        <h2 className="reveal">No veo la tecnología como una herramienta. <em>La veo como un lenguaje.</em></h2>
        <div className="intro-aside reveal">
          <span className="tiny-cross">✳</span>
          <p>Soy estudiante de Ingeniería de Sistemas en UPN y Planner TMS. Me muevo entre operaciones, automatización, desarrollo y creatividad digital.</p>
          <p>Me interesa entender problemas complejos y convertirlos en experiencias, sistemas y soluciones que tengan sentido.</p>
          <a href="#work" className="text-link">CONOCE LO QUE CONSTRUYO <span>↘</span></a>
        </div>
      </div>
    </section>

    <section className="manifesto">
      <div className="manifesto-kicker"><span>02 / MY APPROACH</span><span>THINK · BUILD · REPEAT</span></div>
      <p className="manifesto-word">Curiosity<br/>into <span>creation.</span></p>
      <div className="manifesto-bottom"><span>IDEAS WITH PURPOSE.</span><span>BUILT THROUGH EXPERIMENTATION.</span></div>
    </section>

    <section className="work-section" id="work">
      <div className="section-heading reveal">
        <div><span className="section-kicker">03 / SELECTED WORK</span><h2>Ideas en<br/><em>movimiento.</em></h2></div>
        <p>Una selección de proyectos donde la ingeniería, el diseño y la curiosidad se convierten en algo tangible.</p>
      </div>
      <div className="project-grid">{projects.map(project=><ProjectCard key={project.number} project={project}/>)}</div>
      <div className="work-footnote"><span>FOUR EXPERIMENTS. ONE CURIOSITY.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="capabilities-section" id="capabilities">
      <div className="capabilities-heading reveal"><span className="section-kicker">04 / WHAT I DO</span><h2>Different tools.<br/><em>One mindset.</em></h2></div>
      {capabilities.map((item,index)=><article className="capability-row" key={item.id}>
        <div className="capability-number">{item.id}</div>
        <div className="capability-copy"><span>{item.title}</span><h3>{item.headline}</h3><p>{item.copy}</p><small>{item.stack}</small></div>
        <div className={`capability-signal signal-${index+1}`} aria-hidden="true"><i/><i/><i/><i/><b/></div>
      </article>)}
    </section>

    <section className="profile-section">
      <div className="profile-orbit" aria-hidden="true"><i/><i/><i/><b/></div>
      <div className="profile-content reveal">
        <span className="section-kicker">05 / THE HUMAN BEHIND THE SCREEN</span>
        <h2>Engineering<br/>with a <em>creative</em><br/>mindset.</h2>
        <p>Estudiante de Ingeniería de Sistemas · UPN</p>
        <p>Planner TMS · Supply Chain · Control Tower</p>
        <div className="profile-skills"><span>PROBLEM SOLVING</span><span>CREATIVE DEVELOPMENT</span><span>CONTINUOUS LEARNING</span></div>
      </div>
      <span className="profile-coordinate">12°02' S / 77°02' W</span>
    </section>

    <footer className="contact-section" id="contact">
      <div className="contact-top"><span>06 / OPEN FOR WHAT'S NEXT</span><span>LET'S MAKE SOMETHING MATTER.</span></div>
      <h2 className="reveal">Have an idea?<br/><em>Let's build it.</em></h2>
      <div className="contact-bottom">
        <a className="contact-main-link" href="https://github.com/Alejandro-QV" target="_blank" rel="noreferrer">EXPLORE MY GITHUB <span>↗</span></a>
        <div><a href="https://github.com/Alejandro-QV/Portafolio" target="_blank" rel="noreferrer">PORTFOLIO REPOSITORY ↗</a><span>DESIGNED & BUILT BY ALEJANDRO QV · 2026</span></div>
      </div>
    </footer>
  </main>;
}
