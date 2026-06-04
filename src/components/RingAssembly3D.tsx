"use client";

import { useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * A scroll-driven 3D assembly: the band, prongs and gemstone start dispersed
 * and spinning, then converge into a finished ring as `progress` goes 0 → 1.
 * Progress is delivered via a ref (written by ScrollTrigger) and read in
 * useFrame, so scrubbing never triggers React re-renders.
 *
 * Reflections come from procedural Lightformers inside <Environment>, so the
 * 18K-gold shine and the gem's refraction render with no network HDRI fetch.
 */
function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.damp(current, target, lambda, dt);
}

function Scene({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const band = useRef<THREE.Mesh>(null);
  const gem = useRef<THREE.Mesh>(null);
  const prongs = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const t = state.clock.elapsedTime;

    if (group.current) {
      // Constant slow turntable, easing toward an upright presentation angle.
      group.current.rotation.y = t * 0.35;
      group.current.rotation.x = damp(group.current.rotation.x, -0.25 + (1 - p) * 0.6, 3, dt);
    }
    if (band.current) {
      // Band drifts in from the left and untilts.
      band.current.position.x = damp(band.current.position.x, (1 - p) * -3.2, 4, dt);
      band.current.rotation.z = damp(band.current.rotation.z, (1 - p) * 2.2, 4, dt);
    }
    if (prongs.current) {
      // Prong basket descends and scales up into place.
      prongs.current.position.y = damp(prongs.current.position.y, (1 - p) * 3, 4, dt);
      const s = 0.4 + p * 0.6;
      prongs.current.scale.setScalar(s);
    }
    if (gem.current) {
      // Gem falls into the setting from above and settles, spinning faster
      // while loose then slowing as it seats.
      gem.current.position.y = 0.62 + (1 - p) * 2.4;
      gem.current.position.x = damp(gem.current.position.x, (1 - p) * 2.4, 4, dt);
      gem.current.rotation.y = t * (0.4 + (1 - p) * 2.5);
    }
  });

  return (
    <group ref={group} scale={1.1}>
      {/* 18K gold band */}
      <mesh ref={band} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.16, 48, 160]} />
        <meshStandardMaterial color="#c8a24c" metalness={1} roughness={0.18} />
      </mesh>

      {/* Prong basket */}
      <group ref={prongs} position={[0, 0, 0]}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.32, 0.5, Math.sin(a) * 0.32]}
              rotation={[Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3]}
            >
              <cylinderGeometry args={[0.035, 0.05, 0.6, 16]} />
              <meshStandardMaterial color="#d8be86" metalness={1} roughness={0.2} />
            </mesh>
          );
        })}
      </group>

      {/* Gemstone — physical glass with high IOR for diamond-like refraction */}
      <mesh ref={gem} position={[0, 0.62, 0]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color="#eaf6ff"
          metalness={0}
          roughness={0}
          transmission={1}
          thickness={0.8}
          ior={2.4}
          clearcoat={1}
          clearcoatRoughness={0}
          envMapIntensity={2}
        />
      </mesh>
    </group>
  );
}

export default function RingAssembly3D({
  progressRef,
}: {
  progressRef: MutableRefObject<number>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 6, 4]} angle={0.5} penumbra={1} intensity={40} color="#fff7e6" />
      <pointLight position={[-4, -2, -3]} intensity={12} color="#c8a24c" />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[6, 3, 1]} color="#fff7e6" />
        <Lightformer form="rect" intensity={2} position={[-4, 1, 2]} scale={[3, 4, 1]} color="#d8be86" />
        <Lightformer form="circle" intensity={3} position={[3, -2, 3]} scale={3} color="#ffffff" />
      </Environment>

      <Scene progressRef={progressRef} />
    </Canvas>
  );
}
