"use client";

import dynamic from "next/dynamic";
import type { DrinkSceneProps } from "./DrinkScene";

const DrinkScene = dynamic(
  () => import("./DrinkScene").then((m) => m.DrinkScene),
  {
    ssr: false,
    loading: () => (
      <div className="h-full min-h-[220px] w-full animate-pulse bg-transparent" />
    ),
  },
);

export function SceneCanvas(props: DrinkSceneProps) {
  return <DrinkScene {...props} />;
}
