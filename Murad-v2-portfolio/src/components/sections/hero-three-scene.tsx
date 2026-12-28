"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";
import type { Group, Mesh, Points } from "three";

function GeometricCore() {
  const groupRef = useRef<Group>(null);
  const ringRef = useRef<Mesh>(null);
  const particlesRef = useRef<Points>(null);

  const particlePositions = useMemo(() => {
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic spherical distribution so renders stay pure
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.1 + (i % 5) * 0.28;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
      groupRef.current.rotation.x += delta * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.35;
      ringRef.current.rotation.x += delta * 0.12;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#fbbf24" />
      <pointLight position={[-4, -3, 2]} intensity={1.1} color="#f59e0b" />

      <group ref={groupRef}>
        {/* Outer wireframe geometry */}
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial
            color="#f59e0b"
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Inner glowing core */}
        <mesh>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#d97706"
            emissiveIntensity={0.9}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </group>

      {/* Orbiting ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.75, 0.018, 16, 90]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.45} />
      </mesh>

      {/* 360-degree ambient particle cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#fbbf24" transparent opacity={0.65} sizeAttenuation />
      </points>
    </>
  );
}

type HeroThreeSceneProps = {
  onComplete: () => void;
};

export function HeroThreeScene({ onComplete }: HeroThreeSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        el,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" }
      )
        .to(el, {
          opacity: 0,
          scale: 1.05,
          duration: 0.8,
          delay: 1.75,
          ease: "power2.inOut",
          onStart: onComplete,
        });
    }, wrapperRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-0"
    >
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <GeometricCore />
      </Canvas>
    </div>
  );
}
