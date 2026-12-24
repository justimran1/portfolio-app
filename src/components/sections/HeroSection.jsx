import Container from "../layout/Container.jsx";
import { site } from "../../data/site.js";
import ScrollReveal from "../ui/ScrollReveal.jsx";

export default function HeroSection() {
  return (
    <ScrollReveal as="section" className="hero section-shell" id="top" aria-labelledby="hero-title">
      <Container>
        <div className="hero__topline">
          <p className="eyebrow"><span className="eyebrow__mark" aria-hidden="true" /> Independent software practice</p>
          <p className="hero__issue">Portfolio / 2026</p>
        </div>
        <div className="hero__grid">
          <div className="hero__main">
            <p className="hero__intro">Hello, I’m <span>{site.name}</span>.</p>
            <ScrollReveal as="h1" className="hero__title" id="hero-title" variant="heading" delay={70}>Software engineer<br /><em>for products</em><br />and systems.</ScrollReveal>
            <div className="hero__summary-row">
              <p className="hero__summary">I’m interested in AI-powered applications, backend systems, and automation—building practical software from the interface through to the logic behind it.</p>
              <a className="round-link" href="#work" aria-label="Explore selected work"><span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero__actions">
              <a className="text-action text-action--primary" href="#work">Explore selected work <span aria-hidden="true">↘</span></a>
              <a className="text-action" href={`mailto:${site.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
              <a className="text-action text-action--resume" href={site.links.resume} target="_blank" rel="noopener noreferrer">Download Résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="hero-index" aria-label="Areas of interest">
            <div className="hero-index__monogram" aria-hidden="true">IO<span>.</span></div>
            <p className="hero-index__caption">A practice in progress</p>
            <ol className="hero-index__list">
              <li><span>01</span> AI applications</li>
              <li><span>02</span> Backend systems</li>
              <li><span>03</span> Automation</li>
            </ol>
            <a className="hero-index__location" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">Lagos, Nigeria <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
        <div className="hero__bottomline">
          <span>Curious by practice. Careful by design.</span>
          <span>Scroll to explore <b aria-hidden="true">↓</b></span>
        </div>
      </Container>
    </ScrollReveal>
  );
}
