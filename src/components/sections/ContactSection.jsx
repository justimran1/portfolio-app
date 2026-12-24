import Container from "../layout/Container.jsx";
import { site } from "../../data/site.js";
import ScrollReveal from "../ui/ScrollReveal.jsx";

export default function ContactSection() {
  return (
    <ScrollReveal as="section" className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <Container>
        <div className="contact-panel">
          <ScrollReveal className="contact-panel__top" delay={80}><span>05 / OPEN CONVERSATION</span><span>LAGOS · NIGERIA</span></ScrollReveal>
          <ScrollReveal className="contact-panel__content" delay={140}>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Have a thoughtful<br /><em>problem to solve?</em></h2>
            <p className="contact-panel__copy">I’m open to junior software engineering roles, internships, and collaborative projects.</p>
            <a className="contact-link" href={`mailto:${site.email}`}>{site.email}<span aria-hidden="true">↗</span></a>
          </ScrollReveal>
          <ScrollReveal className="contact-panel__bottom" delay={210}><span>Start a conversation</span><span>IMRAN OLUBODUN © {new Date().getFullYear()}</span></ScrollReveal>
        </div>
      </Container>
    </ScrollReveal>
  );
}
