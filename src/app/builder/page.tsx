import { BuilderExperience } from "@/components/builder/BuilderExperience";

export const metadata = {
  title: "Constructor de Frappuccino — CHAFFEINE",
  description:
    "Arma tu frappuccino en dos pasos: base personalizada y toppings premium.",
};

export default function BuilderPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <BuilderExperience />
    </div>
  );
}
