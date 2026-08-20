import { useState, useEffect } from 'react';

/**
 * Custom hook to track the active section based on window scroll position.
 * @param {string[]} sectionIds - Array of section IDs (without '#')
 * @param {number} offset - Offset in pixels from the top of the viewport
 * @returns {string} activeId - Currently active section ID
 */
export function useScrollSpy(sectionIds = ['hero', 'about', 'skills', 'projects', 'education', 'contact'], offset = 120) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);

        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(id);
            return;
          }
        }
      }

      // Default to first section if scrolled near top
      if (window.scrollY < 200) {
        setActiveId(sectionIds[0] || 'hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
