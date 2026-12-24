import Container from "../layout/Container.jsx";
import ScrollReveal from "../ui/ScrollReveal.jsx";

export default function AboutSection() {
  return (
    <ScrollReveal as="section" className="about-section section-shell" id="about" aria-labelledby="about-title">
      <Container>
        <div className="about-section__grid">
          <div className="about-section__aside">
            <p className="eyebrow"><span className="section-index">04</span> A little about me</p>
            <ScrollReveal as="figure" className="profile-portrait" variant="image" delay={90}>
              <img className="profile-portrait__image" src="/images/IMG_E2289.jpg" width="3024" height="3130" alt="Black-and-white portrait of Imran Olubodun in a white shirt and tie." loading="lazy" decoding="async" />
              <figcaption>Imran Olubodun · Lagos, Nigeria</figcaption>
            </ScrollReveal>
          </div>
          <ScrollReveal className="about-section__body" variant="slide" delay={150}>
            <h2 id="about-title">I care about the details that make software <em>useful.</em></h2>
            <div className="about-section__copy">
              <p>I’m a Computer Science graduate based in Lagos, Nigeria. I enjoy working through a problem carefully, understanding what a product needs to do, and making the interface and underlying logic feel like parts of the same whole.</p>
              <p>My current direction is practical AI, backend engineering, and automation—areas I’m developing through steady project work and continued learning.</p>
            </div>
            <a className="text-action" href="https://www.linkedin.com/in/imran-olubodun-562aa934a/" target="_blank" rel="noopener noreferrer">More about my work <span aria-hidden="true">↗</span></a>
          </ScrollReveal>
        </div>
        <ScrollReveal className="about-section__signature" delay={200}>
          <p className="about-section__signoff">Thoughtful work,<br /><em>made with care.</em></p>
        </ScrollReveal>
      </Container>
    </ScrollReveal>
  );
}
