import HeroSection from "../components/sections/HeroSection.jsx";
import WorkSection from "../components/sections/WorkSection.jsx";
import FocusSection from "../components/sections/FocusSection.jsx";
import ExperienceSection from "../components/sections/ExperienceSection.jsx";
import AboutSection from "../components/sections/AboutSection.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <FocusSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
