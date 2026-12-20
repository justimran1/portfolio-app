import Container from "../components/layout/Container.jsx";

export default function HomePage() {
  return (
    <section className="foundation-state" aria-labelledby="foundation-title">
      <Container className="foundation-state__inner">
        <p className="eyebrow">Portfolio rebuild · Foundation</p>
        <h1 id="foundation-title" className="foundation-state__title">A new home for the work is taking shape.</h1>
        <p className="foundation-state__copy">The application shell and design system are ready. The portfolio introduction and selected work will be composed in a later build batch.</p>
      </Container>
    </section>
  );
}
