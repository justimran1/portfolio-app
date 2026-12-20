import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const projects = [
  {
    number: "01",
    name: "Ink & Echoes",
    kind: "Book discovery · reviews",
    description: "A web application for discovering books and writing reviews.",
    technologies: ["Node.js", "Express", "PostgreSQL"],
    portrait: "/images/01-reading-log-portrait.png",
    landscape: "/images/02-reading-log-landscape.png",
    alt: "Ink & Echoes project visual showing its reading log, book lookup, ratings, and notes interface.",
  },
  {
    number: "02",
    name: "Pathscribe",
    kind: "Selected project",
    description: "A family travel tracker for recording visited countries and saving trip memories.",
    technologies: [],
    portrait: "/images/01-pathscribe-flyer-portrait.png",
    landscape: "/images/02-pathscribe-flyer-landscape.png",
    alt: "Pathscribe project visual showing a family travel tracker with a visited countries map.",
  },
];

function ProjectVisual({ project }) {
  return (
    <picture className="project-visual">
      <source media="(min-width: 681px)" srcSet={project.landscape} type="image/png" />
      <img src={project.portrait} width="2160" height="2700" alt={project.alt} loading="lazy" decoding="async" />
    </picture>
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
              <ProjectVisual project={project} />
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
        <p className="work-section__footnote"><span aria-hidden="true">↳</span> Case studies are reserved for the next project batch.</p>
      </Container>
    </section>
  );
}
