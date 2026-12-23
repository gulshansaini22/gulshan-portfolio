import React from 'react';

/**
 * BackgroundEffects
 * Warm Charcoal Studio backdrop: velvety matte espresso-charcoal (#141311),
 * subtle gallery tungsten & muted sage washes, faint hairline ruling,
 * and fine analog film grain. Zero cyan/purple neon clichés.
 */
export default function BackgroundEffects() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0 select-none bg-[#141311]"
      aria-hidden="true"
    >
      {/* Subtle warm tungsten gallery glow (top center) */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[150px] opacity-55"
        style={{ background: 'radial-gradient(circle, rgba(224, 155, 110, 0.13) 0%, transparent 72%)' }}
      />

      {/* Restrained muted sage depth glow (mid left) */}
      <div
        className="absolute top-[38%] -left-44 w-[620px] h-[520px] rounded-full blur-[145px] opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(130, 152, 122, 0.12) 0%, transparent 72%)' }}
      />

      {/* Subtle warm terracotta ember (bottom right) */}
      <div
        className="absolute -bottom-44 right-[10%] w-[600px] h-[440px] rounded-full blur-[150px] opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(224, 90, 64, 0.14) 0%, transparent 75%)' }}
      />

      {/* Fine subtle architectural grid faded toward edges */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(242, 236, 226, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(242, 236, 226, 0.08) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 82% 62% at 50% 28%, #000 18%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 82% 62% at 50% 28%, #000 18%, transparent 100%)',
        }}
      />

      {/* Subtle analog studio film grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Soft dark vignette for gallery focus */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, transparent 38%, rgba(10, 9, 8, 0.65) 100%)',
        }}
      />
    </div>
  );
}
