import React from 'react';
import BackgroundEffects from './components/layout/BackgroundEffects';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import GithubSection from './components/sections/GithubSection';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary relative selection:bg-purple-500/30 selection:text-white font-sans">
      {/* 1. Atmospheric Ambient Background Effects */}
      <BackgroundEffects />

      {/* 2. Floating Sticky Navigation Bar */}
      <Navbar />

      {/* 3. Main Journey Content */}
      <main className="relative z-10">
        {/* 1. Hero */}
        <Hero />

        {/* 2. About / Story */}
        <About />

        {/* 3. Services / What I Build */}
        <Services />

        {/* 4. Skills / Tech Stack */}
        <Skills />

        {/* 5. Projects Case Studies */}
        <Projects />

        {/* 6. Live GitHub Repositories */}
        <GithubSection />

        {/* 7. Education & Certifications */}
        <Education />

        {/* 8. Contact & Footer */}
        <Contact />
      </main>
    </div>
  );
}

export default App;