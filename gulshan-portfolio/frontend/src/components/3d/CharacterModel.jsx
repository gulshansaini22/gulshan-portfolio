import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Procedural Stylized 3D Developer Avatar & Mascot Core
 * 
 * Includes cursor-tracking look-at physics, floating tech rings,
 * energy core, and an architecture ready for custom GLB model injection.
 */
export default function CharacterModel({ pose = "idle", isHovered = false }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const innerRingRef = useRef();
  const outerRingRef = useRef();
  const satelliteRef = useRef();
  const headRef = useRef();

  // Target look-at angles for smooth cursor tracking
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    // 1. Mouse cursor look-at calculation
    const mouseX = state.pointer.x * 0.45;
    const mouseY = state.pointer.y * 0.35;

    targetRotation.current.x = THREE.MathUtils.lerp(targetRotation.current.x, -mouseY, delta * 4);
    targetRotation.current.y = THREE.MathUtils.lerp(targetRotation.current.y, mouseX, delta * 4);

    if (groupRef.current) {
      groupRef.current.rotation.x = targetRotation.current.x;
      groupRef.current.rotation.y = targetRotation.current.y;
    }

    if (headRef.current) {
      headRef.current.rotation.y = targetRotation.current.y * 1.2;
      headRef.current.rotation.x = targetRotation.current.x * 1.1;
    }

    // 2. Orbital rotations
    const speedMultiplier = isHovered ? 2.2 : pose === "coding" ? 1.8 : 1.0;
    
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.6 * speedMultiplier;
      innerRingRef.current.rotation.x += delta * 0.3 * speedMultiplier;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.4 * speedMultiplier;
      outerRingRef.current.rotation.y += delta * 0.5 * speedMultiplier;
    }

    if (satelliteRef.current) {
      satelliteRef.current.rotation.y += delta * 0.8 * speedMultiplier;
    }

    // 3. Pulsing energy core
    if (coreRef.current) {
      const time = state.clock.getElapsedTime();
      const scale = 1 + Math.sin(time * 2.5) * 0.06 + (isHovered ? 0.12 : 0);
      coreRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={groupRef} position={[0, 0, 0]}>
        
        {/* ======================================================== */}
        {/* 1. DEVELOPER AVATAR BUST / HOLOGRAPHIC HEAD & VISOR      */}
        {/* ======================================================== */}
        <group ref={headRef} position={[0, 0.45, 0]}>
          {/* Head Sphere */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.62, 32, 32]} />
            <meshStandardMaterial
              color="#0d0d22"
              roughness={0.2}
              metalness={0.8}
              wireframe={false}
            />
          </mesh>

          {/* Cyber Visor / Holographic Glasses */}
          <mesh position={[0, 0.08, 0.52]}>
            <boxGeometry args={[0.74, 0.22, 0.18]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={1.8}
              roughness={0.1}
              metalness={0.9}
              transparent
              opacity={0.92}
            />
          </mesh>

          {/* Visor Glint Indicator */}
          <mesh position={[0.22, 0.12, 0.62]}>
            <boxGeometry args={[0.16, 0.04, 0.02]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          {/* Headset / Antenna Details */}
          <mesh position={[-0.64, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.64, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.6} />
          </mesh>
        </group>

        {/* ======================================================== */}
        {/* 2. CENTRAL QUANTUM CODE CORE                             */}
        {/* ======================================================== */}
        <group position={[0, -0.45, 0]}>
          {/* Glowing Icosahedron Energy Core */}
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[0.42, 1]} />
            <MeshDistortMaterial
              color="#8b5cf6"
              emissive="#8b5cf6"
              emissiveIntensity={1.2}
              roughness={0.2}
              metalness={0.5}
              distort={0.25}
              speed={2}
            />
          </mesh>

          {/* Inner Cyan Torus Ring */}
          <mesh ref={innerRingRef}>
            <torusGeometry args={[0.85, 0.025, 16, 64]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={1.4}
              roughness={0.1}
            />
          </mesh>

          {/* Outer Violet Orbital Ring */}
          <mesh ref={outerRingRef} rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[1.18, 0.02, 16, 64]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={1.0}
              roughness={0.2}
            />
          </mesh>

          {/* Orbiting Satellite Data Nodes */}
          <group ref={satelliteRef}>
            <mesh position={[1.18, 0, 0]}>
              <octahedronGeometry args={[0.09]} />
              <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.6} />
            </mesh>
            <mesh position={[-1.18, 0, 0]}>
              <octahedronGeometry args={[0.09]} />
              <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={1.6} />
            </mesh>
          </group>
        </group>

        {/* ======================================================== */}
        {/* 3. FLOATING HOLOGRAPHIC CODE RUNES                       */}
        {/* ======================================================== */}
        <group position={[0, -1.25, 0]}>
          {/* Base pedestal glow disc */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.4, 0.95, 32]} />
            <meshBasicMaterial
              color="#8b5cf6"
              transparent
              opacity={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

      </group>
    </Float>
  );
}
