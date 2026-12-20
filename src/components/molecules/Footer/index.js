import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <p>Built with care by Imran Olubodun · Lagos, Nigeria</p>
      <div className="footer-links">
        <a href="https://www.linkedin.com/in/olubodunimran/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="https://github.com/justimran1" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        <a href="mailto:olubodunalade@gmail.com">Get in touch</a>
      </div>
    </div>
  </footer>
);

export default Footer;
