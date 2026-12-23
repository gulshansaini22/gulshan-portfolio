import React, { useMemo, useRef, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Decal } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Clean, self-contained inline SVG logo definitions (zero network / CORS issues)
 * Rendered directly onto high-res CanvasTextures for crisp ceramic decals.
 */
const TECH_ICON_SVGS = {
  java: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#c96b17" d="M47 93s-6 3 4 4c12 1 18 1 32-1 0 0 4 2 8 4-29 12-65-1-44-7zM43 79s-7 5 3 6c13 1 23 1 40-2 0 0 2 2 6 4-33 10-70 1-49-8z"/>
    <path fill="#c96b17" d="M68 58c7 8-2 15-2 15s18-9 10-21c-8-11-14-16 18-34 0 0-50 12-26 40z"/>
    <path fill="#476c84" d="M100 105s4 4-5 6c-17 5-72 7-87 0-5-2 5-6 8-6 3-1 5-1 5-1-6-4-39 9-17 12 60 10 109-4 96-11z"/>
    <path fill="#476c84" d="M51 67s-26 6-9 8c7 1 21 1 34-1 11-1 22-3 22-3s-4 2-7 4c-27 7-79 4-64-3 13-6 24-5 24-5z"/>
    <path fill="#476c84" d="M98 85c27-14 14-28 6-26-2 0-3 1-3 1s1-1 2-2c17-6 30 18-5 27 0 0 0 0 0 0z"/>
    <path fill="#c96b17" d="M77 14s15 15-14 38c-23 18-5 29 0 41-13-12-23-23-16-33 10-14 37-21 30-46z"/>
  </svg>`,
  python: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#3776ab" d="M63 14c-25 0-23 11-23 11v11h24v4H31s-16-2-16 24 14 23 14 23h8V75s0-14 13-14h24s13 0 13-13V28s2-14-24-14zM49 24a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/>
    <path fill="#e3a920" d="M65 114c25 0 23-11 23-11V92H64v-4h33s16 2 16-24-14-23-14-23h-8v12s0 14-13 14H54s-13 0-13 13v20s-2 14 24 14zm14-10a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
  </svg>`,
  cpp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#00599c" d="M64 12 18 39v50l46 27 46-27V39L64 12z"/>
    <path fill="#659ad2" d="M64 12 18 39l46 27 46-27L64 12z" opacity=".28"/>
    <path fill="#ffffff" d="M64 89c-14 0-25-11-25-25s11-25 25-25c9 0 17 5 21 12l-10 6c-2-4-6-6-11-6-8 0-14 6-14 13s6 13 14 13c5 0 9-2 11-6l10 6c-4 7-12 12-21 12z"/>
    <path fill="#ffffff" d="M90 58h4v4h4v4h-4v4h-4v-4h-4v-4h4v-4zm15 0h4v4h4v4h-4v4h-4v-4h-4v-4h4v-4z"/>
  </svg>`,
  c: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#4b6378" d="M64 12 18 39v50l46 27 46-27V39L64 12z"/>
    <path fill="#ffffff" d="M65 90c-15 0-26-11-26-26s11-26 26-26c10 0 19 5 23 13l-11 6c-3-4-7-7-12-7-8 0-14 6-14 14s6 14 14 14c5 0 9-3 12-7l11 6c-4 8-13 13-23 13z"/>
  </svg>`,
  javascript: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <rect x="16" y="16" width="96" height="96" rx="14" fill="#ecd12c"/>
    <path fill="#20261F" d="M44 92l8-5c2 3 3 6 7 6 3 0 5-1 5-6V55h10v32c0 10-6 15-14 15-8 0-13-4-16-10zm34-1 8-5c2 4 5 7 10 7 4 0 7-2 7-5 0-3-3-5-8-7l-3-1c-7-3-12-7-12-15 0-7 6-13 15-13 7 0 11 2 15 8l-8 5c-2-3-4-4-7-4s-5 2-5 4c0 3 2 4 7 6l3 1c8 4 13 7 13 16 0 9-7 14-17 14-9 0-15-5-18-11z"/>
  </svg>`,
  react: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <circle cx="64" cy="64" r="10" fill="#189ab4"/>
    <g fill="none" stroke="#189ab4" stroke-width="6.5">
      <ellipse cx="64" cy="64" rx="48" ry="18"/>
      <ellipse cx="64" cy="64" rx="48" ry="18" transform="rotate(60 64 64)"/>
      <ellipse cx="64" cy="64" rx="48" ry="18" transform="rotate(120 64 64)"/>
    </g>
  </svg>`,
  tailwind: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#149cb3" d="M64 34c-15 0-24 7-28 22 6-7 12-10 19-8 4 1 7 4 10 8 5 5 11 11 24 11 15 0 24-7 28-22-6 7-12 10-19 8-4-1-7-4-10-8-5-5-11-11-24-11zM36 67c-15 0-24 7-28 22 6-7 12-10 19-8 4 1 7 4 10 8 5 5 11 11 24 11 15 0 24-7 28-22-6 7-12 10-19 8-4-1-7-4-10-8-5-5-11-11-24-11z"/>
  </svg>`,
  html5: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#d94b34" d="M22 14h84l-8 87-34 10-34-10-8-87z"/>
    <path fill="#ec654d" d="M64 22v81l27-8 7-73H64z"/>
    <path fill="#fbfaf6" d="M64 56H48l-1-12h17V33H35l3 34h26V56zm0 29-14-4-1-10H38l2 19 24 7V85z"/>
    <path fill="#e8e4da" d="M64 56v11h14l-1 14-13 4v12l24-7 3-34H64zm0-23v11h28l1-11H64z"/>
  </svg>`,
  css3: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#26649c" d="M22 14h84l-8 87-34 10-34-10-8-87z"/>
    <path fill="#3880bf" d="M64 22v81l27-8 7-73H64z"/>
    <path fill="#fbfaf6" d="M64 56H46l-1-11h19V33H33l2 23h29zm0 29-14-4-1-10H38l2 19 24 7V85z"/>
    <path fill="#e3ecf4" d="M64 33v12h18l-1 11H64v11h16l-1 14-15 4v12l25-7 4-57H64z"/>
  </svg>`,
  mysql: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <ellipse cx="64" cy="34" rx="34" ry="14" fill="#00758f"/>
    <path fill="#00758f" d="M30 34v22c0 8 15 14 34 14s34-6 34-14V34c0 8-15 14-34 14S30 42 30 34z" opacity=".88"/>
    <path fill="#00758f" d="M30 60v22c0 8 15 14 34 14s34-6 34-14V60c0 8-15 14-34 14S30 68 30 60z" opacity=".76"/>
    <text x="64" y="114" font-family="Inter, sans-serif" font-size="22" font-weight="700" text-anchor="middle" fill="#c97d1d">SQL</text>
  </svg>`,
  git: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <rect x="26" y="26" width="76" height="76" rx="12" transform="rotate(45 64 64)" fill="#d94b34"/>
    <g fill="none" stroke="#fbfaf6" stroke-width="6.5" stroke-linecap="round">
      <path d="M51 34l30 30"/>
      <path d="M64 47v38"/>
    </g>
    <circle cx="64" cy="47" r="7.5" fill="#fbfaf6"/>
    <circle cx="81" cy="64" r="7.5" fill="#fbfaf6"/>
    <circle cx="64" cy="85" r="7.5" fill="#fbfaf6"/>
  </svg>`,
  github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#20261F" d="M64 16a48 48 0 0 0-15 94c2 0 3-1 3-2v-9c-13 3-16-6-16-6-2-5-5-7-5-7-4-3 0-3 0-3 5 0 7 5 7 5 4 7 11 5 14 4 0-3 2-5 3-6-11-1-22-5-22-24 0-5 2-10 5-13 0-1-2-6 1-13 0 0 4-1 13 5a46 46 0 0 1 24 0c9-6 13-5 13-5 3 7 1 12 1 13 3 3 5 8 5 13 0 19-11 23-22 24 2 2 3 5 3 9v14c0 1 1 2 3 2a48 48 0 0 0-15-94z"/>
  </svg>`,
  vscode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <path fill="#007acc" d="M90 16 42 62 24 48l-8 5 18 11-18 11 8 5 18-14 48 46 22-10V26L90 16zm0 26v44L60 64l30-22z"/>
  </svg>`,
};

/**
 * Create a crisp Three.js CanvasTexture from an inline SVG string.
 */
function useSvgTexture(id) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const svg = TECH_ICON_SVGS[id];
    if (!svg) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      if (cancelled) {
        URL.revokeObjectURL(url);
        return;
      }
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, 24, 24, size - 48, size - 48);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      setTexture(tex);
      URL.revokeObjectURL(url);
    };

    img.src = url;

    return () => {
      cancelled = true;
      URL.revokeObjectURL(url);
    };
  }, [id]);

  return texture;
}

/**
 * Create a soft radial floor shadow texture (lightweight & works on every GPU).
 */
function useShadowTexture() {
  return useMemo(() => {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.2)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

/**
 * Single tactile matte-ceramic faceted polyhedron with drag-to-spin & spring return.
 */
function CeramicBall({ skill, position, index, shadowTex, isSelected, onSelect, onHoverChange }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const tex = useSvgTexture(skill.id);

  const isHovered = useRef(false);
  const dragState = useRef({ active: false, lastX: 0, lastY: 0, velX: 0, velY: 0 });
  const rot = useRef({ x: 0, y: 0 });

  const baseColor = index % 2 === 0 ? '#EAE3D6' : '#DCD5C6';
  const activeColor = '#F3DDD6';

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    // Gentle organic vertical float
    const bob = Math.sin(t * 1.45 + index * 0.72) * 0.1;
    const hoverLift = isHovered.current || isSelected ? 0.16 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      position[1] + bob + hoverLift,
      0.12
    );

    // Smooth scale response
    const targetScale = isHovered.current || isSelected ? 1.13 : 1;
    const currentScale = groupRef.current.scale.x;
    const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.14);
    groupRef.current.scale.setScalar(nextScale);

    // Drag momentum or subtle idle sway
    if (!dragState.current.active) {
      dragState.current.velX *= 0.92;
      dragState.current.velY *= 0.92;
      rot.current.x += dragState.current.velX;
      rot.current.y += dragState.current.velY;

      // Gently pull back toward front face when idle so logos remain readable
      const idleSwayX = Math.sin(t * 0.65 + index) * 0.08;
      const idleSwayY = Math.cos(t * 0.55 + index * 1.1) * 0.12;
      if (Math.abs(dragState.current.velX) < 0.002 && Math.abs(dragState.current.velY) < 0.002) {
        rot.current.x = THREE.MathUtils.lerp(rot.current.x, idleSwayX, 0.025);
        rot.current.y = THREE.MathUtils.lerp(rot.current.y, idleSwayY, 0.025);
      }
    }

    meshRef.current.rotation.x = rot.current.x;
    meshRef.current.rotation.y = rot.current.y;
    void dt;
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    e.target.setPointerCapture?.(e.pointerId);
    dragState.current.active = true;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    onSelect(skill);
    document.body.style.cursor = 'grabbing';
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    e.stopPropagation();
    const dx = e.clientX - dragState.current.lastX;
    const dy = e.clientY - dragState.current.lastY;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    rot.current.y += dx * 0.014;
    rot.current.x += dy * 0.014;
    dragState.current.velY = dx * 0.008;
    dragState.current.velX = dy * 0.008;
  };

  const handlePointerUp = (e) => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    e.target.releasePointerCapture?.(e.pointerId);
    document.body.style.cursor = isHovered.current ? 'grab' : 'auto';
  };

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Soft grounded shadow disc */}
      <mesh position={[0, position[1] - 1.15, -0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.0, 1.4]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.85} />
      </mesh>

      <group ref={groupRef} position={[0, position[1], 0]}>
        <mesh
          ref={meshRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            isHovered.current = true;
            onHoverChange(skill);
            document.body.style.cursor = 'grab';
          }}
          onPointerOut={() => {
            isHovered.current = false;
            onHoverChange(null);
            if (!dragState.current.active) {
              document.body.style.cursor = 'auto';
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color={isSelected ? activeColor : baseColor}
            flatShading
            roughness={0.58}
            metalness={0.08}
          />
          {tex && (
            <Decal
              position={[0, 0, 0.92]}
              rotation={[0, 0, 0]}
              scale={1.18}
              map={tex}
              polygonOffsetFactor={-4}
            />
          )}
        </mesh>
      </group>
    </group>
  );
}

/**
 * Shared single-canvas scene arranging ceramic balls cleanly in 2 rows.
 */
function TechScene({ skills, selectedSkill, onSelect, onHoverChange }) {
  const shadowTex = useShadowTexture();
  const cols = 6;
  const xGap = 2.62;
  const yGap = 2.65;

  return (
    <>
      <ambientLight intensity={0.75} color="#f5efe4" />
      <directionalLight position={[6, 9, 8]} intensity={1.75} color="#fff2de" />
      <directionalLight position={[-6, -2, 5]} intensity={0.65} color="#b7c4b1" />
      <pointLight position={[0, 1.5, 6.5]} intensity={0.85} color="#f0cfc4" distance={18} />

      {skills.map((skill, idx) => {
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const totalRows = Math.ceil(skills.length / cols);
        const rowCount = row === totalRows - 1 ? skills.length - row * cols : cols;
        const x = (col - (rowCount - 1) / 2) * xGap;
        const y = ((totalRows - 1) / 2 - row) * yGap;

        return (
          <CeramicBall
            key={skill.id}
            skill={skill}
            position={[x, y, 0]}
            index={idx}
            shadowTex={shadowTex}
            isSelected={selectedSkill?.id === skill.id}
            onSelect={onSelect}
            onHoverChange={onHoverChange}
          />
        );
      })}
    </>
  );
}

/**
 * Simple error boundary so environments without WebGL gracefully fall back.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function TechStack3D({ skills, fallback = null }) {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) setCanRenderWebGL(false);
    } catch {
      setCanRenderWebGL(false);
    }

    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const active = hovered || selected;

  if (!canRenderWebGL) {
    return fallback;
  }

  return (
    <div className="w-full space-y-4">
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-3xl bg-[#1A1714]/85 border border-[#342F2A] overflow-hidden shadow-[inset_0_1px_0_rgba(242,236,226,0.06),0_18px_50px_rgba(0,0,0,0.45)]">
        {/* Subtle studio label */}
        <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#A89F92]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E05A40]" />
          <span>Drag any tile to spin</span>
        </div>

        <WebGLErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.25, 11.2], fov: 35 }}
            gl={{ antialias: true, alpha: true }}
            style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
          >
            <TechScene
              skills={skills}
              selectedSkill={selected}
              onSelect={setSelected}
              onHoverChange={setHovered}
            />
          </Canvas>
        </WebGLErrorBoundary>

        {/* Bottom inline readout for active skill */}
        <div className="pointer-events-none absolute bottom-3.5 inset-x-4 z-10 flex justify-center">
          <div className="px-4 py-1.5 rounded-full bg-[#141311]/90 backdrop-blur-md border border-[#3A342E] shadow-lg text-xs flex items-center gap-2.5 max-w-full">
            {active ? (
              <>
                <span className="font-semibold text-[#F2ECE2] whitespace-nowrap">{active.name}</span>
                <span className="text-[#544B42]">•</span>
                <span className="text-[#C6BEB2] font-mono text-[11px] truncate">{active.note}</span>
              </>
            ) : (
              <span className="text-[#A89F92] font-mono text-[11px]">
                Hover or drag any ceramic tile to inspect
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Compact accessible label directory underneath */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {skills.map((skill) => {
          const isAct = active?.id === skill.id;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setSelected(skill)}
              onMouseEnter={() => setHovered(skill)}
              onMouseLeave={() => setHovered(null)}
              className={`px-3 py-1 rounded-full text-xs font-mono border transition-colors ${
                isAct
                  ? 'bg-[#E05A40]/15 border-[#E05A40]/60 text-[#F48C77] font-medium'
                  : 'bg-[#1F1C19] border-[#342F2A] text-[#C6BEB2] hover:border-[#6A5E52] hover:text-[#F2ECE2]'
              }`}
            >
              {skill.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
