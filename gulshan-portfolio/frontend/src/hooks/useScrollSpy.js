import { useState, useEffect } from 'react';

/**
 * Custom hook to accurately track the active section based on scroll position.
 * Uses getBoundingClientRect for reliable cross-browser positioning.
 * @param {string[]} sectionIds - Array of section IDs (without '#')
 * @param {number} offset - Pixel offset from top of viewport (e.g., navbar height + buffer)
 * @returns {string} activeId - Currently active section ID
 */
export function useScrollSpy(sectionIds = ['hero', 'projects', 'skills', 'about', 'contact'], offset = 140) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'hero');

  useEffect(() => {
    const handleScroll = () => {
      // 1. If at very top, activate first section
      if (window.scrollY < 100) {
        setActiveId(sectionIds[0] || 'hero');
        return;
      }

      // 2. If scrolled to near the bottom of document, activate last section
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isBottom && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // 3. Find which section spans the offset line
      for (let i = 0; i < sectionIds.length; i++) {
        const id = sectionIds[i];
        const element = document.getElementById(id);

        if (element) {
          const rect = element.getBoundingClientRect();
          // Element is active if its top is above the offset line and its bottom is below it
          if (rect.top <= offset && rect.bottom > offset) {
            setActiveId(id);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
