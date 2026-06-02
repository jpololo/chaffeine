import Link from "next/link";
import { ScrollStory } from "@/components/scroll/ScrollStory";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { ProductGrid } from "@/components/product/ProductGrid";
import {
  collectionThemeClassName,
  collectionThemeStyle,
} from "@/lib/themes/applyCollectionTheme";
import type { Collection, DesignTokens, Product } from "@/lib/types";

interface CollectionPageContentProps {
  collection: Collection;
  products: Product[];
  tokens?: DesignTokens;
}

function sceneVariant(slug: string): "cup" | "matcha" | "cookie" {
  if (slug === "matcha") return "matcha";
  if (slug === "ny-cookies") return "cookie";
  return "cup";
}

export function CollectionPageContent({
  collection,
  products,
  tokens,
}: CollectionPageContentProps) {
  const storySteps =
    tokens?.scrollStoryLabels?.length ? tokens.scrollStoryLabels : collection.storySteps;
  const show3D =
    collection.tier === "A" ||
    collection.slug === "ny-cookies" ||
    collection.slug === "signature-frappuccinos" ||
    collection.slug === "matcha";

  return (
    <div
      className={collectionThemeClassName(collection.slug)}
      style={collectionThemeStyle(collection, tokens)}
    >
      <section className="relative min-h-screen px-6 pt-28 pb-16 md:px-16">
        <Link href="/" className="text-xs tracking-[0.25em] text-white/40 uppercase hover:text-white">
          ← Ecosistema
        </Link>
        <p className="mt-8 text-xs tracking-[0.35em] text-white/50 uppercase">
          Colección {String(collection.order).padStart(2, "0")}
        </p>
        <h1 className="font-heading mt-4 max-w-3xl text-5xl md:text-7xl">
          {collection.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/70">{collection.tagline}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50">
          {collection.heroCopy}
        </p>
        {show3D && (
          <div className="mt-12">
            <SceneCanvas
              primaryColor={collection.primaryColor}
              accentColor={collection.accentColor}
              ambient={collection.ambient}
              variant={sceneVariant(collection.slug)}
            />
          </div>
        )}
      </section>

      {storySteps.length > 0 && (
        <ScrollStory steps={storySteps} collectionName={collection.name} />
      )}

      <ProductGrid products={products} />
    </div>
  );
}
