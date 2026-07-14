"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  Lightformer,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import { Color, type Group, type Mesh } from "three";

const COUNT = 9;
const SPACING = 0.6;

// What the glass "sees" behind it — matches the page background so
// refraction reads bright instead of compositing against black.
const PAGE_BG = new Color("#f7f9fb");

type MouseRef = React.RefObject<{ x: number; y: number }>;

function Vertebra({
  index,
  meshRef,
}: {
  index: number;
  meshRef: (el: Mesh | null) => void;
}) {
  const radius = 0.3 + Math.sin((index / (COUNT - 1)) * Math.PI) * 0.16;

  return (
    <mesh ref={meshRef} position={[0, (index - (COUNT - 1) / 2) * SPACING, 0]}>
      <cylinderGeometry args={[radius, radius, 0.2, 48]} />
      {/* Tuned for a bright backdrop: clearer glass, cooler tint */}
      <MeshTransmissionMaterial
        background={PAGE_BG}
        transmission={1}
        thickness={0.55}
        roughness={0.08}
        ior={1.45}
        chromaticAberration={0.18}
        anisotropicBlur={0.25}
        distortion={0.2}
        distortionScale={0.4}
        temporalDistortion={0.08}
        color="#d7f8ff"
        resolution={128}
        samples={2}
      />
    </mesh>
  );
}

function Spine({ mouse }: { mouse: MouseRef }) {
  const group = useRef<Group>(null);
  const meshes = useRef<(Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    meshes.current.forEach((m, i) => {
      if (!m) return;
      m.position.x = Math.sin(t * 0.6 + i * 0.45) * 0.24;
      m.position.z = Math.cos(t * 0.45 + i * 0.45) * 0.16;
      m.rotation.y = Math.sin(t * 0.35 + i * 0.3) * 0.4;
      m.rotation.z = Math.sin(t * 0.55 + i * 0.4) * 0.07;
    });

    if (group.current && mouse.current) {
      group.current.rotation.y +=
        (mouse.current.x * 0.4 - group.current.rotation.y) * 0.04;
      group.current.rotation.x +=
        (-mouse.current.y * 0.25 - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: COUNT }, (_, i) => (
        <Vertebra
          key={i}
          index={i}
          meshRef={(el) => {
            meshes.current[i] = el;
          }}
        />
      ))}
    </group>
  );
}

export default function SpineCanvasLight() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 35 }}
      dpr={1}
      gl={{ antialias: true, alpha: true }}
      className="pointer-events-none"
    >
      {/* Saturated cyan orb reads as a sun-spot on the pale backdrop */}
      <mesh position={[0.9, 0.3, -3]}>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshBasicMaterial color="#3ee8ff" toneMapped={false} />
      </mesh>
      <pointLight position={[2, 1, -2]} intensity={25} color="#22d3ee" />
      <pointLight position={[-3, 2, 3]} intensity={25} color="#ffffff" />

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
        <Spine mouse={mouse} />
      </Float>

      {/* Bright studio environment for a clean, clinical sparkle */}
      <Environment resolution={256}>
        <Lightformer
          intensity={4}
          position={[0, 4, 5]}
          scale={[10, 4, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={2.5}
          position={[-5, 0, 2]}
          scale={[3, 8, 1]}
          color="#a5f3fc"
        />
        <Lightformer
          intensity={2}
          position={[5, -2, 1]}
          scale={[3, 6, 1]}
          color="#e0f7ff"
        />
      </Environment>
    </Canvas>
  );
}
