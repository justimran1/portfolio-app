import { useEffect, useState } from "react";
import Button from "../ui/Button.jsx";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import Container from "./Container.jsx";
import { site } from "../../data/site.js";

function getInitialTheme() {
  if (typeof document !== "undefined" && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }

  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#171a19" : "#f4f1e8");
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The theme still works for this visit when storage is unavailable.
    }
  }, [theme]);

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <a className="site-brand" href="#top" onClick={closeMenu} aria-label={`${site.name}, home`}>
          <span className="site-brand__name">Imran Olubodun<span aria-hidden="true">.</span></span>
          <span className="site-brand__role">Software Engineer <span aria-hidden="true">/</span> Lagos, NG</span>
        </a>
        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? "primary-nav--open" : ""}`} aria-label="Primary navigation">
          <a className="primary-nav__link" href="#work" onClick={closeMenu}>Work</a>
          <a className="primary-nav__link" href="#about" onClick={closeMenu}>About</a>
          <a className="primary-nav__link" href="#contact" onClick={closeMenu}>Contact</a>
          <a className="primary-nav__resume" href={site.links.resume} target="_blank" rel="noopener noreferrer" download="Imran-Olubodun-Resume.pdf">Download Résumé</a>
          <a className="primary-nav__social" href={site.links.github} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub ↗</a>
        </nav>
        <div className="header-actions">
          <ThemeToggle theme={theme} onToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </Container>
    </header>
  );
}
