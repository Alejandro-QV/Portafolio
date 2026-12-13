import { useEffect } from "react";
import { HeroScene } from "./scenes/HeroScene.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { Section } from "./components/Section.jsx";

const projects = [
  {
    number: "01",
    type: "AUTOMATION / PYTHON / SAP",
    title: "CONTROL TOWER",
    description: "Una herramienta de automatización para transformar reportes operativos de SAP en información clasificada y accionable. Integra Python, Excel y procesos TMS para reducir tareas manuales.",
    tags: ["Python", "SAP GUI", "Excel", "Automation"],
  },
  {
    number: "02",
    type: "GAME DEVELOPMENT / THREE.JS",
    title: "ECORUTA 3D",
    description: "Una experiencia interactiva en tercera dimensión que combina exploración, entorno y mecánicas de juego. Un espacio para experimentar con Three.js y desarrollo creativo.",
    tags: ["Three.js", "JavaScript", "3D", "Game design"],
  },
  {
    number: "03",
    type: "WEB DESIGN / FRONTEND",
    title: "SYNERGIA",
    description: "Una experiencia web enfocada en bienestar y hábitos saludables, con identidad visual propia, diseño responsive y una interfaz pensada para guiar al usuario.",
    tags: ["React", "CSS", "UI design", "Responsive"],
  },
  {
    number: "04",
    type: "DATA / BUSINESS INTELLIGENCE",
    title: "BASAV · TTII BI",
    description: "Proyecto académico de inteligencia de negocios para analizar información de traslados y almacenes, estructurar datos y convertirlos en indicadores útiles.",
    tags: ["SQL", "Power BI", "Data modeling", "BI"],
  },
];

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("app-ready");
    return () => document.documentElement.classList.remove("app-ready");
  }, []);

  return (
    <main>
      <ScrollProgress />
      <Navigation />
      <HeroScene />

      <div className="story">
        <Section id="about" eyebrow="01 / QUIÉN SOY" title="No me quedo en una sola pantalla.">
          <p>
            Soy estudiante de Ingeniería de Sistemas en UPN y Planner TMS. Me interesa entender
            cómo funcionan las cosas, encontrar oportunidades de mejora y construir soluciones
            que conecten tecnología con problemas reales.
          </p>
          <p>
            Mi camino cruza operaciones, automatización, desarrollo web, experiencias 3D y análisis
            de datos. No son mundos separados: son distintas formas de resolver problemas.
          </p>
        </Section>

        <section className="project-gallery" id="projects">
          <div className="gallery-heading">
            <span className="section-eyebrow">02 / COSAS QUE HE CONSTRUIDO</span>
            <h2>Del problema<br />al <span>prototipo.</span></h2>
            <p>Proyectos, experimentos y soluciones que convierten ideas en algo tangible.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-entry" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <span className="project-mark" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <Section id="automation" eyebrow="03 / AUTOMATIZACIÓN" title="Menos tareas repetidas. Más decisiones.">
          <p>
            Desarrollo herramientas que conectan procesos, archivos y sistemas. Trabajo con Python,
            SAP S/4HANA, Excel y UNIGIS TMS para automatizar reportes, ordenar información y dar
            visibilidad a la operación.
          </p>
        </Section>

        <Section id="development" eyebrow="04 / DESARROLLO" title="Construir también es explorar.">
          <p>
            Desarrollo interfaces web, páginas interactivas y entornos tridimensionales. Me interesa
            tanto la lógica que hace funcionar un producto como la experiencia que vive quien lo usa.
          </p>
        </Section>

        <Section id="data" eyebrow="05 / DATOS Y SISTEMAS" title="Los datos cuentan historias.">
          <p>
            SQL, Power BI, modelamiento de datos y herramientas empresariales forman parte de mi
            trabajo académico y práctico. Busco convertir datos dispersos en información clara.
          </p>
        </Section>

        <Section id="skills" eyebrow="06 / HERRAMIENTAS" title="Un ecosistema en construcción.">
          <div className="skill-cloud">
            <span>Python</span><span>JavaScript</span><span>React</span><span>Three.js</span>
            <span>SQL</span><span>Power BI</span><span>SAP S/4HANA</span><span>SAP MM</span>
            <span>UNIGIS TMS</span><span>Excel</span><span>C#</span><span>Java</span>
          </div>
        </Section>

        <Section id="contact" eyebrow="07 / SIGUIENTE CONEXIÓN" title="Las ideas no se construyen solas.">
          <p>Estoy abierto a colaborar, aprender y participar en proyectos donde la tecnología tenga algo que aportar.</p>
          <div className="contact-actions">
            <a className="contact-link" href="https://github.com/Alejandro-QV" target="_blank" rel="noreferrer">Explorar GitHub ↗</a>
            <a className="contact-link" href="https://github.com/Alejandro-QV/Portafolio" target="_blank" rel="noreferrer">Ver este portafolio ↗</a>
          </div>
        </Section>
      </div>
    </main>
  );
}
