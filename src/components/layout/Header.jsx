import { useState } from "react";
import Button from "../ui/Button.jsx";
import Container from "./Container.jsx";
import { site } from "../../data/site.js";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <a className="site-brand" href="/" onClick={closeMenu} aria-label={`${site.name}, home`}>
          <span className="site-brand__name">{site.name}</span>
          <span className="site-brand__role">{site.role}</span>
        </a>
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
          <a className="primary-nav__link" href="#main-content" onClick={closeMenu}>Overview</a>
          <a className="primary-nav__link" href={site.links.github} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub</a>
          <a className="primary-nav__link" href={site.links.linkedin} target="_blank" rel="noreferrer" onClick={closeMenu}>LinkedIn</a>
          <Button href={`mailto:${site.email}`} variant="outline" className="site-header__contact" onClick={closeMenu}>Contact</Button>
        </nav>
      </Container>
    </header>
  );
}
