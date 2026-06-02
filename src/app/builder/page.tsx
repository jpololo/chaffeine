import { Suspense } from "react";
import { BuilderExperience } from "@/components/builder/BuilderExperience";
import { fetchIngredients } from "@/lib/notion/queries";

export const revalidate = 3600;

export const metadata = {
  title: "Constructor de Frappuccino — CHAFFEINE",
  description: "Diseña tu frappuccino premium con vista previa 3D en tiempo real.",
};

export default async function BuilderPage() {
  const ingredients = await fetchIngredients("builder");

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <Suspense fallback={<div className="p-16 text-white/50">Cargando constructor…</div>}>
        <BuilderExperience ingredients={ingredients} />
      </Suspense>
    </div>
  );
}
