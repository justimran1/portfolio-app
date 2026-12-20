export default function SectionHeading({ index, eyebrow, title, children, id }) {
  return (
    <header className="section-heading" id={id}>
      <div className="section-heading__meta">
        {index && <span className="section-heading__index">{index}</span>}
        {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      </div>
      <h2 className="section-heading__title">{title}</h2>
      {children && <div className="section-heading__description">{children}</div>}
    </header>
  );
}
