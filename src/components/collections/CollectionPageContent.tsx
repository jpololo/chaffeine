import Link from "next/link";
import { ScrollStory } from "@/components/scroll/ScrollStory";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { ProductGrid } from "@/components/product/ProductGrid";
import {
  collectionThemeClassName,
  collectionThemeStyle,
} from "@/lib/themes/applyCollectionTheme";
import { sceneVariant } from "@/lib/themes/scene-variant";
import type { Collection, DesignTokens, Product } from "@/lib/types";

interface CollectionPageContentProps {
  collection: Collection;
  products: Product[];
  tokens?: DesignTokens;
}

export function CollectionPageContent({
  collection,
  products,
  tokens,
}: CollectionPageContentProps) {
  const storySteps =
    tokens?.scrollStoryLabels?.length ? tokens.scrollStoryLabels : collection.storySteps;
  const show3D = true;

  return (
    <div
      className={collectionThemeClassName(collection.slug)}
      style={collectionThemeStyle(collection, tokens)}
    >
      <section className="page-top relative px-6 pb-16 md:px-16">
        <Link href="/" className="text-xs tracking-[0.25em] text-white/40 uppercase hover:text-white">
          ← Ecosistema
        </Link>
        <p className="mt-8 text-xs tracking-[0.35em] text-white/50 uppercase">
          Colección {String(collection.order).padStart(2, "0")}
        </p>
        <h1 className="font-heading mt-4 max-w-3xl text-balance text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-7xl">
          {collection.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/70">{collection.tagline}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50">
          {collection.heroCopy}
        </p>
        {show3D && (
          <div className="mt-8 sm:mt-12">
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
