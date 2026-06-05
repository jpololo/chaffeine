"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { BuilderBaseOption, BuilderTopping } from "@/lib/builder/config";
import { BuilderDrinkModel } from "./BuilderDrinkModel";

const MODEL_TARGET: [number, number, number] = [0, 0.55, 0];

interface BuilderPreviewProps {
  selectedBases: BuilderBaseOption[];
  selectedToppings: BuilderTopping[];
}

export function BuilderPreview({
  selectedBases,
  selectedToppings,
}: BuilderPreviewProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <div className="touch-none flex h-[38dvh] max-h-[300px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#030712] md:h-[min(60vh,520px)] md:max-h-none">
        <Canvas
          className="h-full w-full"
          camera={{ position: [0, 0.55, 3.2], fov: 42 }}
        >
          <ambientLight intensity={0.5} />
          <spotLight position={[4, 6, 4]} intensity={1.2} color="#818CF8" />
          <BuilderDrinkModel
            bases={selectedBases}
            toppings={selectedToppings}
          />
          <OrbitControls
            target={MODEL_TARGET}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
          />
          <Environment preset="night" />
        </Canvas>
      </div>
      {(selectedBases.length > 0 || selectedToppings.length > 0) && (
        <div className="mt-3 w-full space-y-1.5 text-center text-xs leading-relaxed text-white/50 md:mt-4 md:text-left">
          {selectedBases.length > 0 && (
            <p>
              <span className="text-white/30">Base: </span>
              {selectedBases.map((b) => b.name).join(", ")}
            </p>
          )}
          {selectedToppings.length > 0 && (
            <p>
              <span className="text-white/30">Toppings: </span>
              {selectedToppings.map((t) => t.name).join(", ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
