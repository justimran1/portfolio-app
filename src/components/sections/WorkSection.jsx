import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { projects } from "../../data/projects.js";

function ProjectVisual({ project }) {
  return (
    <picture className="project-visual">
      <source media="(min-width: 681px)" srcSet={project.landscape} type="image/png" />
      <img src={project.portrait} width="2160" height="2700" alt={project.alt} loading="lazy" decoding="async" />
    </picture>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links" aria-label={`${project.name} links`}>
      <a className="project-link project-link--primary" href={project.links.source} target="_blank" rel="noopener noreferrer">
        Source code <span aria-hidden="true">↗</span>
      </a>
      {project.links.demo ? (
        <a className="project-link" href={project.links.demo} target="_blank" rel="noopener noreferrer">
          Live demo <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <span className="project-link project-link--unavailable">Live demo currently offline</span>
      )}
    </div>
  );
}

export default function WorkSection() {
  return (
    <section className="work-section section-shell" id="work" aria-labelledby="work-title">
      <Container>
        <SectionHeading index="01" eyebrow="Selected work" title="A small, considered selection." id="work-title">
          Two independently built applications, presented with their technologies and project links.
        </SectionHeading>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-row ${index % 2 ? "project-row--reverse" : ""}`} key={project.number}>
              <a
                className="project-card-link"
                href={project.cardHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={project.cardLabel}
              />
              <ProjectVisual project={project} />
              <div className="project-copy">
                <div className="project-copy__meta"><span>PROJECT {project.number}</span><span>{project.kind}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <dl className="project-details">
                  <div><dt>Contribution</dt><dd>{project.contribution}</dd></div>
                  <div><dt>Architecture</dt><dd>{project.architecture}</dd></div>
                </dl>
                <ul className="technology-list" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
