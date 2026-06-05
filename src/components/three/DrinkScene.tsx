"use client";

import {
  ContactShadows,
  Environment,
  Float,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { SceneVariant } from "@/lib/themes/scene-variant";
import { ParticleField } from "./ParticleField";

export interface DrinkSceneProps {
  primaryColor: string;
  accentColor: string;
  ambient: string;
  variant?: SceneVariant;
  className?: string;
}

function DrinkCup({
  primaryColor,
  accentColor,
}: {
  primaryColor: string;
  accentColor: string;
}) {
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={[0, -0.3, 0]}>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.45, 0.35, 1.2, 32]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.2}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.2}
            temporalDistortion={0.1}
            color={primaryColor}
          />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <sphereGeometry args={[0.42, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={accentColor} roughness={0.3} metalness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function MatchaBowl({ accentColor }: { accentColor: string }) {
  return (
    <Float speed={1.2} floatIntensity={0.4}>
      <mesh>
        <sphereGeometry args={[0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#14532D" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.15, 32]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

function CookieMesh({ accentColor }: { accentColor: string }) {
  return (
    <Float speed={2} rotationIntensity={0.4}>
      <mesh rotation={[0.3, 0.5, 0.2]}>
        <torusGeometry args={[0.5, 0.18, 16, 48]} />
        <meshStandardMaterial color={accentColor} roughness={0.5} />
      </mesh>
    </Float>
  );
}

function SaladBowl({
  primaryColor,
  accentColor,
}: {
  primaryColor: string;
  accentColor: string;
}) {
  return (
    <Float speed={1.1} floatIntensity={0.35}>
      <group position={[0, -0.15, 0]}>
        <mesh>
          <cylinderGeometry args={[0.65, 0.5, 0.35, 32]} />
          <meshStandardMaterial color={primaryColor} roughness={0.45} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <sphereGeometry args={[0.55, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={accentColor} roughness={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

function PaniniMesh({
  primaryColor,
  accentColor,
}: {
  primaryColor: string;
  accentColor: string;
}) {
  return (
    <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.4}>
      <group rotation={[0.2, -0.35, 0.1]} position={[0, -0.1, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.28, 0.85]} />
          <meshStandardMaterial color={primaryColor} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[1.05, 0.12, 0.8]} />
          <meshStandardMaterial color={accentColor} roughness={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

function DetoxBottle({
  primaryColor,
  accentColor,
}: {
  primaryColor: string;
  accentColor: string;
}) {
  return (
    <Float speed={1.4} floatIntensity={0.35}>
      <group position={[0, -0.35, 0]}>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.28, 0.32, 1.1, 24]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.15}
            color={primaryColor}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.2, 16]} />
          <meshStandardMaterial color={accentColor} metalness={0.3} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function SceneMesh({
  variant,
  primaryColor,
  accentColor,
}: {
  variant: SceneVariant;
  primaryColor: string;
  accentColor: string;
}) {
  switch (variant) {
    case "matcha":
      return <MatchaBowl accentColor={accentColor} />;
    case "cookie":
      return <CookieMesh accentColor={accentColor} />;
    case "bowl":
      return <SaladBowl primaryColor={primaryColor} accentColor={accentColor} />;
    case "panini":
      return <PaniniMesh primaryColor={primaryColor} accentColor={accentColor} />;
    case "bottle":
      return <DetoxBottle primaryColor={primaryColor} accentColor={accentColor} />;
    default:
      return <DrinkCup primaryColor={primaryColor} accentColor={accentColor} />;
  }
}

function SceneContent({
  primaryColor,
  accentColor,
  ambient,
  variant = "cup",
}: DrinkSceneProps) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <spotLight
        position={[5, 8, 5]}
        angle={0.3}
        penumbra={1}
        intensity={1.2}
        color={accentColor}
      />
      <directionalLight position={[-3, 4, -2]} intensity={0.5} />
      <ParticleField color={accentColor} ambient={ambient} count={80} />
      <SceneMesh
        variant={variant}
        primaryColor={primaryColor}
        accentColor={accentColor}
      />
      <ContactShadows position={[0, -1, 0]} opacity={0.35} scale={8} blur={2} />
      <Environment preset="city" />
    </>
  );
}

export function DrinkScene({
  className,
  primaryColor,
  accentColor,
  ambient,
  variant = "cup",
}: DrinkSceneProps) {
  return (
    <div
      className={
        className ??
        "h-[36dvh] min-h-[220px] w-full touch-none sm:h-[42dvh] md:h-[60vh]"
      }
    >
      <Canvas
        className="h-full w-full"
        camera={{ position: [0, 0.5, 3.5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <SceneContent
          primaryColor={primaryColor}
          accentColor={accentColor}
          ambient={ambient}
          variant={variant}
        />
      </Canvas>
    </div>
  );
}
