import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const projects = [
  {
    number: "01",
    name: "Ink & Echoes",
    kind: "Book discovery · reviews",
    description: "A web application for discovering books and writing reviews.",
    technologies: ["Node.js", "Express", "PostgreSQL"],
    visual: "ink",
    visualLabel: "Editorial artwork placeholder for Ink & Echoes, not a product screenshot",
    note: "Project artwork · not a screenshot",
  },
  {
    number: "02",
    name: "Pathscribe",
    kind: "Selected project",
    description: "Project details are being prepared for a verified case study.",
    technologies: [],
    visual: "path",
    visualLabel: "Typographic artwork placeholder for Pathscribe, not a product screenshot",
    note: "Project artwork · not a screenshot",
  },
];

function ProjectArtwork({ project }) {
  return (
    <div className={`project-artwork project-artwork--${project.visual}`} role="img" aria-label={project.visualLabel}>
      <div className="project-artwork__top"><span>SELECTED WORK</span><span>{project.number} / 02</span></div>
      {project.visual === "ink" ? (
        <div className="ink-art">
          <span className="ink-art__rule" />
          <span className="ink-art__word">Ink<br /><i>&</i><br />Echoes</span>
          <span className="ink-art__seal" aria-hidden="true">I·E</span>
        </div>
      ) : (
        <div className="path-art">
          <span className="path-art__line" aria-hidden="true" />
          <span className="path-art__word">Path<br /><i>scribe</i></span>
          <span className="path-art__coordinates">A PROJECT IN PROGRESS</span>
        </div>
      )}
      <span className="project-artwork__note">{project.note}</span>
    </div>
  );
}

export default function WorkSection() {
  return (
    <section className="work-section section-shell" id="work" aria-labelledby="work-title">
      <Container>
        <SectionHeading index="01" eyebrow="Selected work" title="A small, considered selection." id="work-title">
          Two projects stay in focus. Each is presented with care and without invented product imagery or claims.
        </SectionHeading>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-row ${index % 2 ? "project-row--reverse" : ""}`} key={project.number}>
              <ProjectArtwork project={project} />
              <div className="project-copy">
                <div className="project-copy__meta"><span>PROJECT {project.number}</span><span>{project.kind}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.technologies.length > 0 && (
                  <ul className="technology-list" aria-label="Technologies used">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                )}
                <span className="project-status"><span aria-hidden="true" /> {project.technologies.length ? "Case study to follow" : "Details to follow"}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="work-section__footnote"><span aria-hidden="true">↳</span> Case studies and verified product visuals are reserved for the next project batch.</p>
      </Container>
    </section>
  );
}
