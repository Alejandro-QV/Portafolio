import { useEffect, useRef, useState } from "react";

const HELP = [
  "Comandos disponibles:",
  "  help      — mostrar esta ayuda",
  "  about     — conocer a Gabriel",
  "  projects  — ver proyectos",
  "  skills    — ver tecnologías",
  "  contact   — enlaces de contacto",
  "  clear     — limpiar la terminal",
  "  exit      — cerrar la terminal"
];

export function Terminal({ open, onClose }) {
  const [history, setHistory] = useState([{ type: "system", text: "GAQV SHELL v1.0 · Escribe help para comenzar." }]);
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const close = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, onClose]);

  if (!open) return null;

  const run = (event) => {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      setValue("");
      return;
    }
    if (command === "exit") {
      setValue("");
      onClose();
      return;
    }
    const responses = {
      help: HELP.join("\n"),
      about: "Gabriel Alejandro Quispe Vasquez · Estudiante de Ingeniería de Sistemas y Planner TMS. Interesado en automatización, desarrollo web, experiencias 3D y datos.",
      projects: "Proyectos destacados: CONTROL TOWER · ECORUTA 3D · SYNERGIA · BASAV / TTII BI. Cierra la terminal y entra en la sección Proyectos para ver sus detalles.",
      skills: "PYTHON · REACT · JAVASCRIPT · THREE.JS · SQL · POWER BI · SAP · EXCEL",
      contact: "GitHub: github.com/Alejandro-QV · Repositorio: github.com/Alejandro-QV/Portafolio"
    };
    const response = responses[command] || `Comando no reconocido: ${command}. Escribe help para ver las opciones.`;
    setHistory((items) => [...items, { type: "command", text: `guest@ga-qv:~$ ${command}` }, { type: "response", text: response }].slice(-24));
    setValue("");
  };

  return <div className="terminal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="terminal-window" role="dialog" aria-modal="true" aria-labelledby="terminal-title">
      <header className="terminal-header">
        <div className="terminal-lights" aria-hidden="true"><i/><i/><i/></div>
        <h2 id="terminal-title">GAQV / INTERACTIVE SHELL</h2>
        <button type="button" onClick={onClose} aria-label="Cerrar terminal">×</button>
      </header>
      <div className="terminal-output" aria-live="polite">
        {history.map((item, index) => <pre className={`terminal-line terminal-${item.type}`} key={index}>{item.text}</pre>)}
      </div>
      <form className="terminal-input-row" onSubmit={run}>
        <label htmlFor="terminal-command">guest@ga-qv:~$</label>
        <input ref={inputRef} id="terminal-command" value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" spellCheck="false" aria-label="Escribe un comando" />
        <button type="submit">RUN</button>
      </form>
      <p className="terminal-hint">ENTER para ejecutar · ESC para cerrar</p>
    </section>
  </div>;
}
