import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import "../../../pages/shared/Shared.css";

const links = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Projects", link: "/project" },
  { title: "Contact", link: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="visible">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link to="/" className="nav-brand" onClick={closeMenu}>IO<span>.</span></Link>
        <button className="nav-toggle" type="button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
        <div className={`nav-menu ${isOpen ? "nav-menu-open" : ""}`}>
          {links.map((item) => (
            <NavLink key={item.link} to={item.link} onClick={closeMenu} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
              {item.title}
            </NavLink>
          ))}
          <a className="nav-resume" href="https://drive.google.com/file/d/14CcomENGEh8AEXvAqqGNOij3dEyr0-c4/view?usp=drive_link" target="_blank" rel="noreferrer">Resume <FiDownload /></a>
        </div>
      </nav>
    </header>
  );
}
