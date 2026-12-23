import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * SpotlightCard
 * Tactile off-white studio card with:
 * - Soft sage sheen following the cursor
 * - Hairline sage border that deepens on hover
 * - Gentle 3D perspective tilt (disabled for reduced motion)
 */
export default function SpotlightCard({
  children,
  className = '',
  tilt = true,
  spotlightColor = 'rgba(224, 155, 110, 0.13)',
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false, rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let rx = 0;
    let ry = 0;
    if (tilt && !shouldReduceMotion) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rx = -py * 4.2;
      ry = px * 4.2;
    }

    setCoords({ x, y, active: true, rx, ry });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false, rx: 0, ry: 0 }));
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          tilt && !shouldReduceMotion && coords.active
            ? `perspective(950px) rotateX(${coords.rx.toFixed(2)}deg) rotateY(${coords.ry.toFixed(2)}deg) translateZ(0)`
            : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0)',
        transition: coords.active
          ? 'transform 120ms ease-out, border-color 220ms ease, box-shadow 220ms ease'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease',
      }}
      className={`relative overflow-hidden rounded-2xl bg-[#1F1C19]/92 backdrop-blur-sm border border-[#342F2A] hover:border-[#6E6256] shadow-[0_8px_28px_rgba(0,0,0,0.4)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.55)] ${className}`}
      {...props}
    >
      {/* Subtle cursor-following sage sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />

      {/* Card content */}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
