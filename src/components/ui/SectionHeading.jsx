import ScrollReveal from "./ScrollReveal.jsx";

export default function SectionHeading({ index, eyebrow, title, children, id }) {
  return (
    <header className="section-heading" id={id}>
      <div className="section-heading__meta">
        {index && <span className="section-heading__index">{index}</span>}
        {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      </div>
      <ScrollReveal as="h2" variant="heading" className="section-heading__title">{title}</ScrollReveal>
      {children && <ScrollReveal variant="rise" delay={70} className="section-heading__description">{children}</ScrollReveal>}
    </header>
  );
}
