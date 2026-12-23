import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import BackgroundEffects from './components/layout/BackgroundEffects';
import Navbar from './components/layout/Navbar';
import CustomCursor from './components/common/CustomCursor';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import About from './components/sections/About';
import Contact from './components/sections/Contact';

const ResumeModal = React.lazy(() => import('./components/common/ResumeModal'));

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Initialize smooth momentum scrolling with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleOpenResume = () => setIsResumeOpen(true);
  const handleCloseResume = () => setIsResumeOpen(false);

  return (
    <div className="min-h-screen bg-[#141311] text-[#F2ECE2] relative selection:bg-[#E05A40] selection:text-[#FFFBF7] font-sans overflow-x-hidden">
      {/* 1. Custom Interactive Cursor (desktop only) */}
      <CustomCursor />

      {/* 2. Atmospheric Ambient Lighting */}
      <BackgroundEffects />

      {/* 3. Navigation Header */}
      <Navbar onOpenResume={handleOpenResume} />

      {/* 4. Streamlined Main Content */}
      <main className="relative z-10">
        {/* Section 1: Home / Hero */}
        <Hero onOpenResume={handleOpenResume} />

        {/* Section 2: Projects (Projects First) */}
        <Projects />

        {/* Section 3: Skills */}
        <Skills />

        {/* Section 4: About & Education (Merged) */}
        <About onOpenResume={handleOpenResume} />

        {/* Section 5: Contact */}
        <Contact onOpenResume={handleOpenResume} />
      </main>

      {/* 5. In-Browser Resume Modal */}
      {isResumeOpen && (
        <React.Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        </React.Suspense>
      )}
    </div>
  );
}

export default App;