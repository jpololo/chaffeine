import type {
  Collection,
  DesignTokens,
  Ingredient,
  MotionProfile,
  Product,
} from "@/lib/types";

function getRichText(prop: { rich_text?: { plain_text: string }[] } | undefined): string {
  return prop?.rich_text?.map((t) => t.plain_text).join("") ?? "";
}

function getTitle(prop: { title?: { plain_text: string }[] } | undefined): string {
  return prop?.title?.map((t) => t.plain_text).join("") ?? "";
}

function getNumber(prop: { number?: number | null } | undefined): number {
  return prop?.number ?? 0;
}

function getCheckbox(prop: { checkbox?: boolean } | undefined): boolean {
  return prop?.checkbox ?? false;
}

function getSelect(prop: { select?: { name: string } | null } | undefined): string {
  return prop?.select?.name ?? "";
}

function parsePipeList(value: string): string[] {
  return value.split("|").map((s) => s.trim()).filter(Boolean);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapCollectionPage(page: any): Collection | null {
  const props = page.properties ?? {};
  const slug = getRichText(props.Slug);
  if (!slug) return null;

  const storyRaw = getRichText(props["Story Steps"]);
  const tier =
    slug === "signature-frappuccinos" ||
    slug === "matcha" ||
    slug === "custom-builder"
      ? "A"
      : "B";

  return {
    id: page.id,
    slug,
    name: getTitle(props.Name),
    order: getNumber(props.Order),
    tagline: getRichText(props.Tagline),
    heroCopy: getRichText(props["Hero Copy"]),
    storySteps: parsePipeList(storyRaw),
    primaryColor: getRichText(props["Primary Color"]) || "#6B21A8",
    accentColor: getRichText(props["Accent Color"]) || "#C084FC",
    backgroundColor: getRichText(props["Background Color"]) || "#0F0518",
    ambient: (getSelect(props.Ambient) || "purple") as Collection["ambient"],
    featured: getCheckbox(props.Featured),
    tier,
    href: slug === "custom-builder" ? "/builder" : undefined,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapProductPage(page: any, collectionSlug?: string): Product | null {
  const props = page.properties ?? {};
  const slug = getRichText(props.Slug);
  const name = getTitle(props.Name);
  if (!slug || !name) return null;

  return {
    id: page.id,
    slug,
    name,
    collectionSlug: collectionSlug ?? "",
    description: getRichText(props.Description),
    featured: getCheckbox(props.Featured),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapIngredientPage(page: any): Ingredient | null {
  const props = page.properties ?? {};
  const name = getTitle(props.Name);
  if (!name) return null;

  const id = name.toLowerCase().replace(/\s+/g, "-").replace(/'/g, "");
  const scopeRaw = getRichText(props["Collection Scope"]);
  let scopes: string[] = ["builder"];
  try {
    scopes = JSON.parse(scopeRaw) as string[];
  } catch {
    scopes = scopeRaw ? [scopeRaw.replace(/[\[\]"]/g, "")] : ["builder"];
  }

  return {
    id,
    name,
    category: (getSelect(props.Category) || "flavor") as Ingredient["category"],
    color: getRichText(props.Color) || "#888888",
    scopes,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapDesignTokenPage(page: any): DesignTokens | null {
  const props = page.properties ?? {};
  const name = getTitle(props.Name);
  if (!name) return null;

  const slugGuess = name
    .toLowerCase()
    .replace(/\s+tokens$/i, "")
    .replace(/\s+/g, "-")
    .replace("signature-frappuccinos", "signature-frappuccinos")
    .replace("builder", "custom-builder");

  const labels = parsePipeList(getRichText(props["Scroll Story Labels"]));

  return {
    collectionSlug: slugGuess.includes("matcha")
      ? "matcha"
      : slugGuess.includes("builder")
        ? "custom-builder"
        : slugGuess.includes("signature")
          ? "signature-frappuccinos"
          : slugGuess,
    cssPrefix: getRichText(props["CSS Prefix"]) || `--ch-${slugGuess}`,
    typographyScale: getRichText(props["Typography Scale"]) || "display-lg",
    motionProfile: (getSelect(props["Motion Profile"]) || "soft") as MotionProfile,
    particleType: getRichText(props["Particle Type"]) || "ambient",
    scrollStoryLabels: labels,
  };
}
