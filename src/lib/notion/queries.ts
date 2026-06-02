import { enrichProduct, enrichProducts } from "@/lib/data/enrich-catalog";
import {
  COLLECTIONS,
  DESIGN_TOKENS,
  INGREDIENTS,
  NOTION_IDS,
  PRODUCTS,
} from "@/lib/data/seed";
import { getNotionClient, isNotionConfigured } from "@/lib/notion/client";
import {
  mapCollectionPage,
  mapDesignTokenPage,
  mapIngredientPage,
  mapProductPage,
} from "@/lib/notion/mappers";
import type {
  Collection,
  DesignTokens,
  Ingredient,
  Product,
} from "@/lib/types";

export const REVALIDATE_SECONDS = 3600;

function mergeCollectionSpanish(collection: Collection): Collection {
  const seed = COLLECTIONS.find((c) => c.slug === collection.slug);
  if (!seed) return collection;
  return {
    ...collection,
    name: seed.name,
    tagline: seed.tagline,
    heroCopy: seed.heroCopy,
    storySteps: seed.storySteps,
  };
}

async function queryDatabase(dataSourceId: string) {
  const notion = getNotionClient();
  if (!notion) return [];

  const results: Awaited<
    ReturnType<typeof notion.dataSources.query>
  >["results"] = [];
  let cursor: string | undefined;

  do {
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      start_cursor: cursor,
      ...(dataSourceId === NOTION_IDS.collectionsDb
        ? { sorts: [{ property: "Order", direction: "ascending" as const }] }
        : {}),
    });
    results.push(...response.results);
    cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
  } while (cursor);

  return results;
}

export async function fetchCollections(): Promise<Collection[]> {
  if (!isNotionConfigured()) {
    return [...COLLECTIONS].sort((a, b) => a.order - b.order);
  }

  try {
    const pages = await queryDatabase(NOTION_IDS.collectionsDb);
    const mapped = pages
      .map(mapCollectionPage)
      .filter((c): c is Collection => c !== null)
      .map(mergeCollectionSpanish)
      .sort((a, b) => a.order - b.order);
    return mapped.length > 0 ? mapped : COLLECTIONS;
  } catch {
    return COLLECTIONS;
  }
}

export async function fetchCollectionBySlug(
  slug: string,
): Promise<Collection | undefined> {
  const collections = await fetchCollections();
  return collections.find((c) => c.slug === slug);
}

export async function fetchProducts(): Promise<Product[]> {
  if (!isNotionConfigured()) return enrichProducts(PRODUCTS);

  try {
    const pages = await queryDatabase(NOTION_IDS.productsDb);
    const mapped = pages
      .map((p) => mapProductPage(p))
      .filter((p): p is Product => p !== null)
      .map((p) => {
        const seed = PRODUCTS.find((s) => s.slug === p.slug);
        return seed
          ? enrichProduct({
              ...p,
              collectionSlug: seed.collectionSlug,
              description: seed.description,
              name: seed.name,
              priceLabel: seed.priceLabel,
            })
          : enrichProduct(p);
      });
    return enrichProducts(mapped.length > 0 ? mapped : PRODUCTS);
  } catch {
    return enrichProducts(PRODUCTS);
  }
}

export async function fetchProductsByCollection(
  collectionSlug: string,
): Promise<Product[]> {
  const products = await fetchProducts();
  return products.filter((p) => p.collectionSlug === collectionSlug);
}

export async function fetchIngredients(scope?: string): Promise<Ingredient[]> {
  if (!isNotionConfigured()) {
    const all = INGREDIENTS;
    if (!scope) return all;
    return all.filter((i) => i.scopes.includes(scope));
  }

  try {
    const pages = await queryDatabase(NOTION_IDS.ingredientsDb);
    const mapped = pages
      .map(mapIngredientPage)
      .filter((i): i is Ingredient => i !== null);
    const list = (mapped.length > 0 ? mapped : INGREDIENTS).map((ing) => {
      const seed = INGREDIENTS.find((s) => s.id === ing.id);
      return seed ? { ...ing, name: seed.name } : ing;
    });
    if (!scope) return list;
    return list.filter((i) => i.scopes.includes(scope));
  } catch {
    const all = INGREDIENTS;
    if (!scope) return all;
    return all.filter((i) => i.scopes.includes(scope));
  }
}

export async function fetchDesignTokens(): Promise<DesignTokens[]> {
  if (!isNotionConfigured()) return DESIGN_TOKENS;

  try {
    const pages = await queryDatabase(NOTION_IDS.designTokensDb);
    const mapped = pages
      .map(mapDesignTokenPage)
      .filter((t): t is DesignTokens => t !== null);
    return mapped.length > 0 ? mapped : DESIGN_TOKENS;
  } catch {
    return DESIGN_TOKENS;
  }
}

export async function fetchDesignTokensForCollection(
  collectionSlug: string,
): Promise<DesignTokens | undefined> {
  const tokens = await fetchDesignTokens();
  return (
    tokens.find((t) => t.collectionSlug === collectionSlug) ??
    DESIGN_TOKENS.find((t) => t.collectionSlug === collectionSlug)
  );
}
