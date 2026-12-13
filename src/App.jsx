import { useEffect } from "react";
import { HeroScene } from "./scenes/HeroScene.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { Section } from "./components/Section.jsx";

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
        <Section id="about" eyebrow="01 / IDENTIDAD" title="Sistemas, ideas y movimiento">
          <p>
            Soy estudiante de Ingeniería de Sistemas y Planner TMS. Me interesa
            conectar tecnología, datos y operaciones para convertir problemas
            reales en soluciones útiles.
          </p>
        </Section>
        <Section id="experience" eyebrow="02 / EXPERIENCIA" title="La operación también es tecnología">
          <p>
            Experiencia en planificación de transporte, control tower y procesos
            logísticos con SAP, UNIGIS TMS y herramientas de análisis.
          </p>
        </Section>
        <Section id="projects" eyebrow="03 / PROYECTOS" title="Ideas que salen de la pantalla">
          <p>
            Automatización, visualización de datos y experiencias web interactivas.
            Aquí construiremos cada proyecto con su contexto, proceso y resultado.
          </p>
        </Section>
        <Section id="skills" eyebrow="04 / HERRAMIENTAS" title="Tecnologías en movimiento">
          <p>Python · JavaScript · React · Three.js · SQL · SAP · Power BI · UNIGIS TMS</p>
        </Section>
        <Section id="contact" eyebrow="05 / CONTACTO" title="Conectemos">
          <p>Un buen proyecto empieza con una conversación y termina con algo que funciona.</p>
          <a className="contact-link" href="https://github.com/Alejandro-QV" target="_blank" rel="noreferrer">
            Explorar GitHub ↗
          </a>
        </Section>
      </div>
    </main>
  );
}
