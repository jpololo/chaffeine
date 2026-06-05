export type SceneVariant =
  | "cup"
  | "matcha"
  | "cookie"
  | "bowl"
  | "panini"
  | "bottle";

export function sceneVariant(slug: string): SceneVariant {
  if (slug === "matcha") return "matcha";
  if (slug === "ny-cookies") return "cookie";
  if (slug === "premium-salads") return "bowl";
  if (slug === "focaccia-paninis") return "panini";
  if (slug === "detox") return "bottle";
  return "cup";
}
