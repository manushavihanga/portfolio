
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/HeroSections";
import Footer from "@/components/sections/FooterSection";
import About from "@/components/sections/AboutSections";
import Projects from "@/components/sections/ProjectsSection";
import Skills from "@/components/sections/Skill";
import Contact from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact  />
      <Footer />
      {/* Add more sections here */}
    </main>
  );
}