"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { BuilderBaseOption, BuilderTopping } from "@/lib/builder/config";

interface BuilderDrinkModelProps {
  bases: BuilderBaseOption[];
  toppings: BuilderTopping[];
}

export function BuilderDrinkModel({ bases, toppings }: BuilderDrinkModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  const baseColor = bases[0]?.color ?? "#4A3728";
  const accentColor = bases[1]?.color ?? bases[0]?.color ?? "#C084FC";

  const toppingMeshes = useMemo(
    () =>
      toppings.map((t, i) => ({
        id: t.id,
        color: t.color,
        y: 1.35 + i * 0.08,
        angle: (i / Math.max(toppings.length, 1)) * Math.PI * 2,
      })),
    [toppings],
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <Float speed={1.2} floatIntensity={0.3}>
      <group ref={groupRef} position={[0, -0.35, 0]}>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.4, 0.32, 1, 32]} />
          <meshPhysicalMaterial
            color={baseColor}
            roughness={0.35}
            transmission={0.3}
            thickness={0.5}
          />
        </mesh>
        {bases.length > 1 && (
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.15, 32]} />
            <meshStandardMaterial color={accentColor} />
          </mesh>
        )}
        <mesh position={[0, 1.05, 0]}>
          <sphereGeometry args={[0.38, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#FAFAFA" roughness={0.6} />
        </mesh>
        {toppingMeshes.map((t) => (
          <mesh
            key={t.id}
            position={[
              Math.cos(t.angle) * 0.25,
              t.y,
              Math.sin(t.angle) * 0.25,
            ]}
          >
            <boxGeometry args={[0.08, 0.08, 0.08]} />
            <meshStandardMaterial color={t.color} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}
