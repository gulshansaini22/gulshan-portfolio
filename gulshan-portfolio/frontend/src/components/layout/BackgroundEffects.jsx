import React from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

/**
 * BackgroundEffects Component
 * 
 * Provides subtle ambient atmospheric glows, grid texture, and an
 * ultra-lightweight cursor spotlight that feels high-end without impacting performance.
 */
export default function BackgroundEffects() {
  const { x, y, isHovered } = useMousePosition();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 select-none" aria-hidden="true">
      {/* 1. Subtle Background Grid Texture */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* 2. Top-Left Ambient Violet Orb */}
      <div 
        className="ambient-glow w-[500px] h-[500px] bg-accent-purple/10 -top-32 -left-32 animate-pulse-subtle" 
      />

      {/* 3. Top-Right / Center Azure Glow */}
      <div 
        className="ambient-glow w-[600px] h-[600px] bg-accent-blue/10 top-1/4 -right-48 animate-pulse-subtle" 
        style={{ animationDelay: '2s' }}
      />

      {/* 4. Bottom-Center Deep Indigo Orb */}
      <div 
        className="ambient-glow w-[550px] h-[550px] bg-indigo-950/20 bottom-10 left-1/3" 
      />

      {/* 5. Interactive Mouse-Following Spotlight (Desktop only) */}
      {isHovered && (
        <div
          className="absolute inset-0 transition-opacity duration-500 hidden md:block"
          style={{
            background: `radial-gradient(650px circle at ${x}px ${y}px, rgba(139, 92, 246, 0.05), rgba(59, 130, 246, 0.02) 40%, transparent 80%)`,
          }}
        />
      )}

      {/* 6. Vignette overlay for deep focus at edges */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/40" />
    </div>
  );
}
