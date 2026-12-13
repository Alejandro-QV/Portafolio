const links = [
  ["Sobre mí", "#about"],
  ["Proyectos", "#work"],
  ["Especialidades", "#capabilities"],
  ["Contacto", "#contact"],
];

export function Navigation() {
  return (
    <nav className="navigation" aria-label="Navegación principal">
      <a className="brand" href="#top" aria-label="Inicio">GA<span>QV</span><i>.</i></a>
      <div className="navigation-links">
        {links.map(([label, href]) => <a key={href} href={href}><span className="nl-in" data-text={label}>{label}</span></a>)}
      </div>
    </nav>
  );
}
