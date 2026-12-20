import Container from "./Container.jsx";
import { site } from "../../data/site.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <p className="site-footer__note">Independent software practice · {site.location}</p>
        <div className="site-footer__links" aria-label="Contact and social links">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={site.links.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p className="site-footer__copyright">© {new Date().getFullYear()} {site.name}</p>
      </Container>
    </footer>
  );
}
