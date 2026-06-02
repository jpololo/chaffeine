"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { Ingredient } from "@/lib/types";
import { BuilderDrinkModel } from "./BuilderDrinkModel";

interface BuilderPreviewProps {
  selectedFlavors: Ingredient[];
  selectedToppings: Ingredient[];
}

export function BuilderPreview({
  selectedFlavors,
  selectedToppings,
}: BuilderPreviewProps) {
  return (
    <div className="h-full min-h-[400px] w-full rounded-2xl border border-white/10 bg-[#030712]">
      <Canvas camera={{ position: [0, 0.8, 2.8], fov: 42 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[4, 6, 4]} intensity={1.2} color="#818CF8" />
        <BuilderDrinkModel flavors={selectedFlavors} toppings={selectedToppings} />
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
