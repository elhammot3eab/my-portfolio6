import { useApp } from './context/AppContext.jsx';
import usePresentation from './hooks/usePresentation.js';
import useActiveSection from './hooks/useActiveSection.js';
import Background from './components/Background.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import SoftSkills from './components/SoftSkills.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import PresentationControls from './components/PresentationControls.jsx';

export default function App() {
  const { t } = useApp();
  const pres = usePresentation();
  const active = useActiveSection();

  return (
    <div className="relative isolate min-h-screen">
      <a href="#main" className="skip-link">
        {t.ui.skip}
      </a>
      <ScrollProgress />
      <Background />
      <Navbar pres={pres} active={active} />
      <main id="main">
        <Hero pres={pres} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <SoftSkills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <PresentationControls pres={pres} />
    </div>
  );
}
