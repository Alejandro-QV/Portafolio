import { useEffect, useState } from "react";

const SECTIONS = ["COVER", "SYSTEMS", "ABOUT", "WORK", "CRAFT", "TOOLKIT", "CONTACT"];

// Puntos laterales: muestran en qué sección estás y llevan directo a cualquiera (solo en modo pila).
export function SectionDots() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const onSection = (event) => setCurrent(event.detail.index);
    window.addEventListener("portfolio:section", onSection);
    return () => window.removeEventListener("portfolio:section", onSection);
  }, []);
  return <nav className="section-dots" aria-label="Secciones">
    {SECTIONS.map((name, index) => <button key={name} type="button" className={index === current ? "is-active" : ""}
      aria-label={`Ir a ${name}`} aria-current={index === current ? "true" : undefined}
      onClick={() => window.dispatchEvent(new CustomEvent("portfolio:goto", { detail: { index } }))}>
      <span>{name}</span><i />
    </button>)}
  </nav>;
}
