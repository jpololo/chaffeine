import type { CSSProperties } from "react";
import type { Collection, DesignTokens } from "@/lib/types";

export function collectionThemeStyle(
  collection: Collection,
  tokens?: DesignTokens,
): CSSProperties {
  const prefix = tokens?.cssPrefix ?? `--ch-${collection.slug.replace(/-/g, "")}`;

  return {
    ["--collection-primary" as string]: collection.primaryColor,
    ["--collection-accent" as string]: collection.accentColor,
    ["--collection-bg" as string]: collection.backgroundColor,
    ["--collection-prefix" as string]: prefix,
    backgroundColor: collection.backgroundColor,
    color: "#f5f5f5",
  } as CSSProperties;
}

export function collectionThemeClassName(slug: string): string {
  return `collection-theme collection-theme--${slug}`;
}
