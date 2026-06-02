import { notFound } from "next/navigation";
import { CollectionPageContent } from "@/components/collections/CollectionPageContent";
import {
  fetchCollectionBySlug,
  fetchDesignTokensForCollection,
  fetchProductsByCollection,
} from "@/lib/notion/queries";
import { COLLECTIONS } from "@/lib/data/seed";

export const revalidate = 3600;

export async function generateStaticParams() {
  return COLLECTIONS.filter((c) => c.slug !== "custom-builder").map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await fetchCollectionBySlug(slug);
  if (!collection) return { title: "CHAFFEINE" };
  return {
    title: `${collection.name} — CHAFFEINE`,
    description: collection.tagline,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "custom-builder") {
    notFound();
  }

  const collection = await fetchCollectionBySlug(slug);
  if (!collection) notFound();

  const [products, tokens] = await Promise.all([
    fetchProductsByCollection(slug),
    fetchDesignTokensForCollection(slug),
  ]);

  return (
    <CollectionPageContent
      collection={collection}
      products={products}
      tokens={tokens}
    />
  );
}
