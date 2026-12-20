import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const focusAreas = [
  { number: "01", title: "Application development", copy: "Building interfaces and product flows with JavaScript and React." },
  { number: "02", title: "Backend & data", copy: "Working with Node.js, APIs, SQL, and PostgreSQL to support useful products." },
  { number: "03", title: "AI & automation", copy: "Exploring practical AI integrations and ways to make repetitive work simpler." },
];

export default function FocusSection() {
  return (
    <section className="focus-section section-shell" aria-labelledby="focus-title">
      <Container>
        <SectionHeading index="02" eyebrow="Technical focus" title="The questions I like working on." id="focus-title">
          My interests sit where product thinking meets the systems that make an application useful.
        </SectionHeading>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-item" key={area.number}>
              <span className="focus-item__number">{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.copy}</p>
            </article>
          ))}
        </div>
        <div className="focus-note">
          <span className="focus-note__label">Currently strengthening</span>
          <p>Python, software engineering fundamentals, and practical AI engineering.</p>
        </div>
      </Container>
    </section>
  );
}
