import React, { useEffect } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import TechnicalSkills from "./components/TechnicalSkills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TechBackground from "./components/TechBackground";
import CursorEffect from "./components/CursorEffect";

export default function App() {
  // Let's configure custom title and tracking if desired
  useEffect(() => {
    document.title = "Saathwik R | AI, ML & Software Engineer Portfolio";
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen text-[#111827] antialiased">
      <CursorEffect />
      {/* Premium Corporate Technology Background */}
      <TechBackground />
      
      {/* Modern Premium Navbar */}
      <Navbar />

      {/* Master Content Stream */}
      <main className="w-full">
        {/* Section 1: Fullscreen Hero with abstract AI illustration & blurs */}
        <Hero />

        {/* Section 2: WHO I AM (Scannable profile cards and timeline) */}
        <About />

        {/* Section 2.5: EDUCATION */}
        <Education />

        {/* Section 3: TECHNICAL SKILLS (Animated glassmorphic category cards) */}
        <TechnicalSkills />

        {/* Section 4: EXPERIENCE (Professional timeline card & certificate showcase) */}
        <Experience />

        {/* Section 5: FEATURED PROJECTS (Apple-showcase 2-column grid of browser mockups) */}
        <Projects />

        {/* Section 5: CERTIFICATIONS (Premium certificates sitting on a visual floating shelf) */}
        <Certifications />

        {/* Section 5.5: ACHIEVEMENTS (Sports & Extra-curricular) */}
        <Achievements />

        {/* Section 6: CONTACT (Split-screen info panel and floating secure form) */}
        <Contact />
      </main>

      {/* Footer & Waves */}
      <Footer />
    </div>
    </MotionConfig>
  );
}
