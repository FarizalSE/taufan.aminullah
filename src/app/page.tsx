import AboutSection from "@/components/sections/about/aboutSection";
import HeroSection from "@/components/sections/home/heroSection";
import CategorySliderSection from "@/components/sections/home/CategorySliderSection";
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
        <h2 className="text-3xl font-bold">Projects</h2>
      </section>

      <section
        id="contact"
        className="flex min-h-screen items-center justify-center px-6"
      >
        <h2 className="text-3xl font-bold">Contact</h2>
      </section>
    </main>
  );
}