import Container from "../components/layout/Container";

export default function HomePage() {
  return (
    <section className="foundation-state" aria-labelledby="foundation-title">
      <Container className="foundation-state__inner">
        <p className="eyebrow">Portfolio rebuild · Foundation</p>
        <h1 id="foundation-title" className="foundation-state__title">A new home for the work is taking shape.</h1>
        <p className="foundation-state__copy">The site structure and design system are in place. Selected work and the full introduction will follow in the next build step.</p>
      </Container>
    </section>
  );
}
