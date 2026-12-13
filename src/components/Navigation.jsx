const links = [
  ["Sobre mí", "#about"],
  ["Experiencia", "#experience"],
  ["Proyectos", "#projects"],
  ["Contacto", "#contact"],
];

export function Navigation() {
  return (
    <nav className="navigation" aria-label="Navegación principal">
      <a className="brand" href="#top">GA<span>.</span></a>
      <div className="navigation-links">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
