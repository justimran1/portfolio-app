import Container from "../layout/Container.jsx";
import { site } from "../../data/site.js";

export default function ContactSection() {
  return (
    <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <Container>
        <div className="contact-panel">
          <div className="contact-panel__top"><span>05 / OPEN CONVERSATION</span><span>LAGOS · NIGERIA</span></div>
          <div className="contact-panel__content">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Have a thoughtful<br /><em>problem to solve?</em></h2>
            <p className="contact-panel__copy">I’m open to junior software engineering roles, internships, and collaborative projects.</p>
            <a className="contact-link" href={`mailto:${site.email}`}>{site.email}<span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-panel__bottom"><span>Start a conversation</span><span>IMRAN OLUBODUN © {new Date().getFullYear()}</span></div>
        </div>
      </Container>
    </section>
  );
}
