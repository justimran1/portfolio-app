import { Link } from "react-router-dom";
import Container from "../components/layout/Container";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <Container>
        <p className="eyebrow">404 · Page not found</p>
        <h1 className="not-found__title">That page isn’t here.</h1>
        <Link className="text-link" to="/">Return home <span aria-hidden="true">↗</span></Link>
      </Container>
    </section>
  );
}
