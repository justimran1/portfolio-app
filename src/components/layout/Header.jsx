import { useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "../ui/Button";
import Container from "./Container";
import { site } from "../../data/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <NavLink className="site-brand" to="/" onClick={closeMenu} aria-label="Imran Olubodun, home">
          <span className="site-brand__name">Imran Olubodun</span>
          <span className="site-brand__role">Software Engineer</span>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="menu-toggle__mark" aria-hidden="true">{menuOpen ? "−" : "+"}</span>
        </button>

        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? "primary-nav--open" : ""}`} aria-label="Primary navigation">
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => `primary-nav__link ${isActive ? "is-active" : ""}`}>Home</NavLink>
          <a className="primary-nav__link" href={site.links.github} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub</a>
          <a className="primary-nav__link" href={site.links.linkedin} target="_blank" rel="noreferrer" onClick={closeMenu}>LinkedIn</a>
          <Button href={`mailto:${site.email}`} variant="outline" className="site-header__contact" onClick={closeMenu}>Contact</Button>
        </nav>
      </Container>
    </header>
  );
}
