"use client";

import dynamic from "next/dynamic";
import type { DrinkSceneProps } from "./DrinkScene";

const DrinkScene = dynamic(
  () => import("./DrinkScene").then((m) => m.DrinkScene),
  { ssr: false, loading: () => <div className="h-[50vh] w-full animate-pulse bg-white/5 md:h-[60vh]" /> },
);

export function SceneCanvas(props: DrinkSceneProps) {
  return <DrinkScene {...props} />;
}
