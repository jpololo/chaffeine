"use client";

import { ContactShadows, Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ParticleField } from "./ParticleField";

export interface DrinkSceneProps {
  primaryColor: string;
  accentColor: string;
  ambient: string;
  variant?: "cup" | "matcha" | "cookie";
}

function DrinkCup({ primaryColor, accentColor }: { primaryColor: string; accentColor: string }) {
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
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.2} />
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

function SceneContent({
  primaryColor,
  accentColor,
  ambient,
  variant,
}: DrinkSceneProps) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 8, 5]} angle={0.3} penumbra={1} intensity={1.2} color={accentColor} />
      <directionalLight position={[-3, 4, -2]} intensity={0.5} />
      <ParticleField color={accentColor} ambient={ambient} />
      {variant === "matcha" ? (
        <MatchaBowl accentColor={accentColor} />
      ) : variant === "cookie" ? (
        <CookieMesh accentColor={accentColor} />
      ) : (
        <DrinkCup primaryColor={primaryColor} accentColor={accentColor} />
      )}
      <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={8} blur={2} />
      <Environment preset="city" />
    </>
  );
}

export function DrinkScene(props: DrinkSceneProps) {
  return (
    <div className="h-[50vh] w-full md:h-[60vh]">
      <Canvas camera={{ position: [0, 0.5, 3.5], fov: 45 }} gl={{ alpha: true }}>
        <SceneContent {...props} />
      </Canvas>
    </div>
  );
}
