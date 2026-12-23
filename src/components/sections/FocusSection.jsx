import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const focusAreas = [
  {
    number: "01",
    title: "Frontend",
    context: "Building user interfaces and responsive web layouts.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    number: "02",
    title: "Backend",
    context: "Application logic, APIs, and server-rendered pages.",
    technologies: ["Node.js", "Express.js", "Python", "EJS"],
  },
  {
    number: "03",
    title: "Databases",
    context: "Structured application data and hosted database services.",
    technologies: ["PostgreSQL", "Supabase"],
  },
  {
    number: "04",
    title: "Mobile Development",
    context: "Cross-platform mobile application development.",
    technologies: ["React Native", "Expo"],
  },
  {
    number: "05",
    title: "AI & Automation",
    context: "Language model integrations and natural-language workflows.",
    technologies: ["LLM API Integration", "Natural Language Processing (NLP)"],
  },
  {
    number: "06",
    title: "Cloud & Deployment",
    context: "Application deployment and media asset delivery.",
    technologies: ["Vercel", "Render", "Cloudinary"],
  },
  {
    number: "07",
    title: "Development Tools",
    context: "Version control, API testing, and everyday development.",
    technologies: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export default function FocusSection() {
  return (
    <section className="focus-section section-shell" aria-labelledby="focus-title">
      <Container>
        <SectionHeading index="02" eyebrow="Technical focus" title="The questions I like working on." id="focus-title">
          A working toolkit across project work and ongoing technical development. Each project lists the technologies used in that work.
        </SectionHeading>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-item" key={area.number}>
              <span className="focus-item__number">{area.number}</span>
              <h3>{area.title}</h3>
              <div className="focus-item__content">
                <p>{area.context}</p>
                <p className="focus-item__technologies">{area.technologies.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="focus-note">
          <span className="focus-note__label">Currently strengthening</span>
          <p>Practical AI engineering and software engineering fundamentals.</p>
        </div>
      </Container>
    </section>
  );
}
