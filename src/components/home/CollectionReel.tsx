import Link from "next/link";
import type { Collection } from "@/lib/types";
import { collectionThemeStyle } from "@/lib/themes/applyCollectionTheme";
import { CollectionReelVisual } from "./CollectionReelVisual";

interface CollectionReelProps {
  collections: Collection[];
}

function CollectionCopy({
  collection,
  href,
}: {
  collection: Collection;
  href: string;
}) {
  return (
    <div className="max-w-xl md:max-w-none">
      <p className="text-xs tracking-[0.35em] text-white/50 uppercase">
        Colección {String(collection.order).padStart(2, "0")}
      </p>
      <h2 className="mt-3 text-balance text-3xl leading-tight sm:text-4xl md:mt-4 md:text-5xl lg:text-6xl">
        {collection.name}
      </h2>
      <p className="mt-4 text-base text-white/70 sm:text-lg">{collection.tagline}</p>
      <p className="mt-4 text-sm leading-relaxed text-white/50 sm:mt-6">
        {collection.heroCopy}
      </p>
      <Link
        href={href}
        className="mt-8 inline-flex min-h-11 items-center gap-3 border border-white/30 px-6 py-3 text-xs tracking-[0.25em] uppercase transition hover:border-[var(--collection-accent)] hover:text-[var(--collection-accent)] sm:mt-10 sm:px-8"
      >
        Ver lanzamiento
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

export function CollectionReel({ collections }: CollectionReelProps) {
  return (
    <div id="collections">
      {collections.map((collection) => {
        const href = collection.href ?? `/collections/${collection.slug}`;
        const visualFirst = collection.order % 2 === 1;

        return (
          <section
            key={collection.slug}
            className="collection-reel-section relative flex min-h-dvh items-center px-6 py-24 sm:py-28 md:px-16 md:py-32"
            style={collectionThemeStyle(collection)}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background: `radial-gradient(ellipse at ${visualFirst ? "22%" : "78%"} 38%, ${collection.accentColor}35, transparent 68%)`,
              }}
            />

            <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
              <div className={visualFirst ? "" : "md:order-2"}>
                <CollectionReelVisual collection={collection} />
              </div>
              <div className={visualFirst ? "" : "md:order-1"}>
                <CollectionCopy collection={collection} href={href} />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
