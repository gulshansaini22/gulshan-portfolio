import { useState, useEffect } from 'react';

/**
 * Custom hook to track mouse position for subtle ambient spotlight effects.
 * @returns {{ x: number, y: number, isHovered: boolean }}
 */
export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000, isHovered: false });

  useEffect(() => {
    // Only attach mouse listener on devices with fine pointers (mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
        isHovered: true,
      });
    };

    const handleMouseLeave = () => {
      setMousePosition((prev) => ({ ...prev, isHovered: false }));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return mousePosition;
}
