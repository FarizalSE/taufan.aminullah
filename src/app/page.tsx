import AboutSection from "@/components/sections/about/aboutSection";
import HeroSection from "@/components/sections/home/heroSection";
import CategorySliderSection from "@/components/sections/home/CategorySliderSection";
import ProjectSection from "@/components/sections/projects/ProjcetSection";
import ContactSection from "@/components/sections/contacts/ContactSection";
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySliderSection />
      <section
        id="about"
        className="flex min-h-screen items-center justify-center px-6"
      >
        <AboutSection/>
      </section>

      <section
        id="projects"
        className="flex min-h-screen items-center justify-center px-6"
      >
        <ProjectSection/>
      </section>

      <section
        id="contact"
        className="flex min-h-screen items-center justify-center px-6"
      >
        <ContactSection/>
      </section>
    </main>
  );
}