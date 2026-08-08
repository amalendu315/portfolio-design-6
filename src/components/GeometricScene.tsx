import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface ShapeProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  geometryType: 'cube' | 'sphere' | 'torus' | 'octahedron' | 'dodecahedron';
  color?: string;
  speed?: number;
}

function GlassShape({ position, rotation = [0, 0, 0], scale = 1, geometryType, color = "#38bdf8", speed = 1 }: ShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialPos = useRef(position);

  useFrame((state) => {
    if (!meshRef.current) return;

    // Gentle floating rotation
    meshRef.current.rotation.x += 0.003 * speed;
    meshRef.current.rotation.y += 0.005 * speed;

    // Subtle drift based on pointer position
    const targetX = initialPos.current[0] + state.pointer.x * 0.6;
    const targetY = initialPos.current[1] + state.pointer.y * 0.6;

    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.03);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.03);
  });

  return (
    <Float speed={1.5 * speed} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} castShadow receiveShadow>
        {geometryType === 'cube' && <boxGeometry args={[1.2, 1.2, 1.2]} />}
        {geometryType === 'sphere' && <sphereGeometry args={[0.9, 32, 32]} />}
        {geometryType === 'torus' && <torusGeometry args={[0.8, 0.3, 24, 48]} />}
        {geometryType === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        {geometryType === 'dodecahedron' && <dodecahedronGeometry args={[0.9, 0]} />}

        <meshPhysicalMaterial
          color={color}
          roughness={0.15}
          metalness={0.05}
          transmission={0.88}
          ior={1.35}
          thickness={1.5}
          transparent={true}
          opacity={0.85}
          reflectivity={0.9}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle group tilt according to pointer
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.15, 0.02);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.pointer.y * 0.15, 0.02);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Lights */}
      <ambientLight intensity={0.6} color="#0f172a" />
      <directionalLight position={[8, 12, 10]} intensity={2.2} color="#00f2fe" castShadow />
      <pointLight position={[-10, -5, -5]} intensity={1.5} color="#3b82f6" />
      <pointLight position={[10, 5, 5]} intensity={2} color="#06b6d4" />

      {/* Collection of glass shapes floating around center */}
      {/* Central-Left Torus */}
      <GlassShape position={[-3.2, 1.5, -1]} geometryType="torus" scale={1.2} color="#38bdf8" speed={0.9} />

      {/* Top-Right Refractive Sphere */}
      <GlassShape position={[3.5, 2.2, -0.5]} geometryType="sphere" scale={1.1} color="#06b6d4" speed={1.2} />

      {/* Center-Right Glass Cube */}
      <GlassShape position={[2.8, -1.8, 0.5]} geometryType="cube" scale={1.3} color="#60a5fa" speed={0.8} />

      {/* Bottom-Left Octahedron */}
      <GlassShape position={[-3.5, -2.0, 0.2]} geometryType="octahedron" scale={1.0} color="#38bdf8" speed={1.1} />

      {/* Background Floating Dodecahedron */}
      <GlassShape position={[0.2, 3.2, -3]} geometryType="dodecahedron" scale={1.4} color="#00f2fe" speed={0.6} />

      {/* Secondary Accent Small Spheres */}
      <GlassShape position={[-1.2, -2.8, -2]} geometryType="sphere" scale={0.6} color="#93c5fd" speed={1.4} />
      <GlassShape position={[1.5, 1.8, -2.5]} geometryType="cube" scale={0.7} color="#22d3ee" speed={1.0} />

      {/* Subtle floor shadow plane */}
      <ContactShadows
        position={[0, -4, 0]}
        opacity={0.4}
        scale={20}
        blur={2.5}
        far={10}
        resolution={256}
        color="#00f2fe"
      />
    </group>
  );
}

export default function GeometricScene() {
  const [webGlSupported, setWebGlSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGlSupported(false);
      }
    } catch {
      setWebGlSupported(false);
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Background Ambient Gradient Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-[150px]" />
      <div className="absolute -bottom-40 left-1/4 w-[35rem] h-[35rem] bg-indigo-900/20 rounded-full blur-[160px]" />

      {/* Grid line overlay pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* 3D R3F Canvas */}
      {webGlSupported ? (
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%' }}
        >
          <SceneContent />
        </Canvas>
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-[#030712] via-[#091328] to-[#030712] opacity-80" />
      )}
    </div>
  );
}
