import Container from "./Container.jsx";
import { site } from "../../data/site.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <a className="footer-brand" href="#top">{site.name}<span>.</span></a>
        <p className="site-footer__note">Independent software practice · {site.location}</p>
        <nav className="site-footer__links" aria-label="Footer navigation">
          <a href="#work">Work</a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={`mailto:${site.email}`}>Email ↗</a>
        </nav>
        <p className="site-footer__copyright">© {new Date().getFullYear()}</p>
      </Container>
    </footer>
  );
}
