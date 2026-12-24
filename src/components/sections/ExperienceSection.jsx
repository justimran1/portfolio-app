import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import ScrollReveal from "../ui/ScrollReveal.jsx";

export default function ExperienceSection() {
  return (
    <ScrollReveal as="section" className="experience-section section-shell" aria-labelledby="experience-title">
      <Container>
        <div className="experience-section__layout">
          <SectionHeading index="03" eyebrow="Experience" title="Learning in real teams." id="experience-title">
            Early-career experience grounded in useful engineering work.
          </SectionHeading>
          <ScrollReveal as="article" className="experience-entry" delay={110}>
            <div className="experience-entry__date">May — Oct 2025</div>
            <div className="experience-entry__body">
              <p className="experience-entry__role">Software Engineering Intern</p>
              <h3>HIIT PLC</h3>
              <p>Contributed across the software development lifecycle, supporting PostgreSQL data modelling, migration documentation, Git and Postman workflows, and Python utilities.</p>
            </div>
            <span className="experience-entry__index" aria-hidden="true">01</span>
          </ScrollReveal>
        </div>
      </Container>
    </ScrollReveal>
  );
}
