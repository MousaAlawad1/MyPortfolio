import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import FeaturedProject from "./components/FeaturedProject";
import ProjectsGrid from "./components/ProjectsGrid";
import Skills from "./components/Skills";
import Process from "./components/Process";
import GitHubSnapshot from "./components/GitHubSnapshot";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import { useActiveSection } from "./hooks/useActiveSection";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";

const sectionIds = ["hero", "about", "featured", "projects", "skills", "process", "github", "contact"];

function PortfolioContent() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <CustomCursor />
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <About />
        <FeaturedProject />
        <ProjectsGrid />
        <Skills />
        <Process />
        <GitHubSnapshot />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
