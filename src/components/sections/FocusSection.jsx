import Container from "../layout/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import ScrollReveal from "../ui/ScrollReveal.jsx";

function FocusIcon({ type }) {
  const common = {
    className: "focus-item__icon",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.25",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
  };

  const drawings = {
    frontend: <><rect x="2.5" y="2.5" width="11" height="11" rx="1" /><path d="M2.5 5.5h11M6 5.5v8" /></>,
    backend: <><rect x="2.5" y="2.5" width="11" height="4.5" rx="1" /><rect x="2.5" y="9" width="11" height="4.5" rx="1" /><path d="M5 4.75h.01M5 11.25h.01M8 4.75h3M8 11.25h3" /></>,
    database: <><ellipse cx="8" cy="4" rx="5" ry="2" /><path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" /></>,
    mobile: <><rect x="4.25" y="1.75" width="7.5" height="12.5" rx="1.4" /><path d="M6.5 11.75h3" /></>,
    automation: <><path d="M8 2.25v2M8 11.75v2M2.25 8h2M11.75 8h2M4 4l1.4 1.4M10.6 10.6 12 12M12 4l-1.4 1.4M5.4 10.6 4 12" /><circle cx="8" cy="8" r="2.3" /></>,
    cloud: <path d="M4.2 12.5h7.1a2.4 2.4 0 0 0 .2-4.8A3.7 3.7 0 0 0 4.4 6.6 2.9 2.9 0 0 0 4.2 12.5Z" />,
    tools: <><path d="m3.5 4.5 3.5 3.5-3.5 3.5M8.5 11.5h4" /><circle cx="12.5" cy="4" r=".6" fill="currentColor" stroke="none" /></>,
  };

  return <svg {...common}>{drawings[type]}</svg>;
}

const focusAreas = [
  {
    number: "01",
    title: "Frontend",
    icon: "frontend",
    context: "Building user interfaces and responsive web layouts.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    number: "02",
    title: "Backend",
    icon: "backend",
    context: "Application logic, APIs, and server-rendered pages.",
    technologies: ["Node.js", "Express.js", "Python", "EJS"],
  },
  {
    number: "03",
    title: "Databases",
    icon: "database",
    context: "Structured application data and hosted database services.",
    technologies: ["PostgreSQL", "Supabase"],
  },
  {
    number: "04",
    title: "Mobile Development",
    icon: "mobile",
    context: "Cross-platform mobile application development.",
    technologies: ["React Native", "Expo"],
  },
  {
    number: "05",
    title: "AI & Automation",
    icon: "automation",
    context: "Language model integrations and natural-language workflows.",
    technologies: ["LLM API Integration", "Natural Language Processing (NLP)"],
  },
  {
    number: "06",
    title: "Cloud & Deployment",
    icon: "cloud",
    context: "Application deployment and media asset delivery.",
    technologies: ["Vercel", "Render", "Cloudinary"],
  },
  {
    number: "07",
    title: "Development Tools",
    icon: "tools",
    context: "Version control, API testing, and everyday development.",
    technologies: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export default function FocusSection() {
  return (
    <ScrollReveal as="section" className="focus-section section-shell" aria-labelledby="focus-title">
      <Container>
        <SectionHeading index="02" eyebrow="Technical focus" title="The questions I like working on." id="focus-title">
          A working toolkit across project work and ongoing technical development. Each project lists the technologies used in that work.
        </SectionHeading>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <ScrollReveal as="article" className="focus-item" key={area.number} delay={Number(area.number) * 55}>
              <span className="focus-item__number">{area.number}</span>
              <h3><FocusIcon type={area.icon} />{area.title}</h3>
              <div className="focus-item__content">
                <p>{area.context}</p>
                <p className="focus-item__technologies">{area.technologies.join(" · ")}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="focus-note">
          <span className="focus-note__label">Currently strengthening</span>
          <p>Practical AI engineering and software engineering fundamentals.</p>
        </div>
      </Container>
    </ScrollReveal>
  );
}
