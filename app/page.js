import { SocialRail } from './components/layout/SocialRail';
import { PortfolioIntro } from './components/motion/PortfolioIntro';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Education } from './components/sections/Education';
import { Certificates } from './components/sections/Certificates';
import { PortfolioChat } from './components/chat/PortfolioChat';
import { Skills } from './components/sections/Skills';
import { Tools } from './components/sections/Tools';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { ScrollReveal } from './components/motion/ScrollReveal';

export default function Page() {
  return (
    <div className="portfolio-dossier relative isolate min-h-screen text-foreground">
      <PortfolioIntro />
      <div id="portfolio-content">
        <ScrollReveal />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <SocialRail />
        <main id="main-content" tabIndex={-1} className="relative min-h-screen overflow-x-clip pt-24 outline-none">
          <Hero />
          <About />
          <Education />
          <Certificates />
          <Skills />
          <Tools />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <PortfolioChat />
      </div>
    </div>
  );
}
