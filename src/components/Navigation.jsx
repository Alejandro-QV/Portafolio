const links = [["about", "#about"], ["projects", "#work"], ["capabilities", "#capabilities"], ["contact", "#contact"]];
export function Navigation({ language = "es", labels, onLanguageChange }) {
  return <nav className="navigation" aria-label={language === "es" ? "Navegación principal" : "Main navigation"}>
    <a className="brand" href="#top" aria-label={language === "es" ? "Inicio" : "Home"}>GA<span>QV</span><i>.</i></a>
    <div className="navigation-links">
      {links.map(([key, href]) => <a key={href} href={href}><span className="nl-in" data-text={labels?.[key]}>{labels?.[key]}</span></a>)}
      <button className="language-toggle" type="button" onClick={onLanguageChange} aria-label={language === "es" ? "Switch to English" : "Cambiar a español"}>{language === "es" ? "EN" : "ES"}</button>
    </div>
  </nav>;
}
