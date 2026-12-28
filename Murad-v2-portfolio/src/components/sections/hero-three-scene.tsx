"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";

function FullStackArchitecture() {
  const stackRef = useRef<Group>(null);
  const bracketsRef = useRef<Group>(null);
  const nodesRef = useRef<Group>(null);

  const flowNodes = useMemo(
    () => [
      { x: -0.65, z: 0.25, speed: 1.4, phase: 0 },
      { x: 0.0, z: -0.35, speed: 1.7, phase: 1.2 },
      { x: 0.65, z: 0.2, speed: 1.3, phase: 2.4 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (stackRef.current) {
      stackRef.current.rotation.y = Math.sin(t * 0.45) * 0.28 + t * 0.14;
      stackRef.current.position.y = Math.sin(t * 0.9) * 0.08;
    }
    if (bracketsRef.current) {
      bracketsRef.current.rotation.y -= delta * 0.22;
      bracketsRef.current.position.y = Math.cos(t * 0.8) * 0.06;
    }
    if (nodesRef.current) {
      nodesRef.current.children.forEach((child, idx) => {
        const cfg = flowNodes[idx];
        if (!cfg) return;
        // Oscillate data packets between Database (-0.95) -> API (0) -> Frontend (+0.95)
        child.position.y = Math.sin(t * cfg.speed + cfg.phase) * 0.92;
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-3, 2, 4]} intensity={1.6} color="#fbbf24" />
      <pointLight position={[3, -2, 3]} intensity={1.0} color="#f59e0b" />

      {/* 3-Tier Full-Stack Architecture: Frontend -> API -> Database */}
      <group ref={stackRef} rotation={[0.32, -0.35, 0]}>
        {/* Top Layer: Frontend UI Window */}
        <group position={[0, 0.95, 0]}>
          <mesh>
            <boxGeometry args={[2.3, 0.08, 1.45]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.35}
              metalness={0.45}
              transparent
              opacity={0.88}
            />
          </mesh>
          {/* UI Top Header Bar */}
          <mesh position={[0, 0.055, -0.48]}>
            <boxGeometry args={[2.0, 0.03, 0.22]} />
            <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
          </mesh>
          {/* UI Layout Cards */}
          <mesh position={[-0.52, 0.055, 0.16]}>
            <boxGeometry args={[0.9, 0.03, 0.72]} />
            <meshStandardMaterial color="#94a3b8" transparent opacity={0.55} />
          </mesh>
          <mesh position={[0.52, 0.055, 0.16]}>
            <boxGeometry args={[0.9, 0.03, 0.72]} />
            <meshStandardMaterial color="#fbbf24" transparent opacity={0.5} />
          </mesh>
        </group>

        {/* Middle Layer: API / Backend Services */}
        <group position={[0, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.1, 0.08, 1.3]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.3}
              metalness={0.6}
              transparent
              opacity={0.88}
            />
          </mesh>
          {/* Endpoint / Service Modules */}
          {[-0.62, 0, 0.62].map((x) => (
            <mesh key={x} position={[x, 0.06, 0]}>
              <boxGeometry args={[0.42, 0.05, 0.72]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#b45309"
                emissiveIntensity={0.35}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>

        {/* Bottom Layer: Database / Persistence */}
        <group position={[0, -0.95, 0]}>
          <mesh>
            <boxGeometry args={[2.3, 0.08, 1.45]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.35}
              metalness={0.45}
              transparent
              opacity={0.88}
            />
          </mesh>
          {/* Database Cylinders */}
          {[-0.65, 0, 0.65].map((x) => (
            <mesh key={x} position={[x, 0.11, 0]}>
              <cylinderGeometry args={[0.24, 0.24, 0.18, 24]} />
              <meshStandardMaterial
                color="#cbd5e1"
                roughness={0.3}
                metalness={0.65}
              />
            </mesh>
          ))}
        </group>

        {/* Vertical Request/Response Rails */}
        {flowNodes.map((node, idx) => (
          <mesh key={idx} position={[node.x, 0, node.z]}>
            <cylinderGeometry args={[0.012, 0.012, 1.9, 8]} />
            <meshBasicMaterial color="#94a3b8" transparent opacity={0.35} />
          </mesh>
        ))}

        {/* Moving Data Packets */}
        <group ref={nodesRef}>
          {flowNodes.map((node, idx) => (
            <mesh key={idx} position={[node.x, 0, node.z]}>
              <sphereGeometry args={[0.065, 16, 16]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={1.1}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Subtle Floating Code Brackets < /> around the stack */}
      <group ref={bracketsRef} position={[0, 0, -0.4]}>
        {/* Left "<" bracket */}
        <group position={[-2.05, 0.15, 0]} rotation={[0, 0.25, 0]}>
          <mesh position={[0, 0.16, 0]} rotation={[0, 0, 0.65]}>
            <boxGeometry args={[0.48, 0.065, 0.065]} />
            <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, -0.16, 0]} rotation={[0, 0, -0.65]}>
            <boxGeometry args={[0.48, 0.065, 0.065]} />
            <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
          </mesh>
        </group>

        {/* Right ">" bracket */}
        <group position={[2.05, -0.1, 0]} rotation={[0, -0.25, 0]}>
          <mesh position={[0, 0.16, 0]} rotation={[0, 0, -0.65]}>
            <boxGeometry args={[0.48, 0.065, 0.065]} />
            <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, -0.16, 0]} rotation={[0, 0, 0.65]}>
            <boxGeometry args={[0.48, 0.065, 0.065]} />
            <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
          </mesh>
        </group>
      </group>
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
      ).to(el, {
        opacity: 0,
        scale: 1.04,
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
        camera={{ position: [0, 0.2, 5.4], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <FullStackArchitecture />
      </Canvas>
    </div>
  );
}
