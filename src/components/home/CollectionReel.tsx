import Link from "next/link";
import type { Collection } from "@/lib/types";
import { collectionThemeStyle } from "@/lib/themes/applyCollectionTheme";

interface CollectionReelProps {
  collections: Collection[];
}

export function CollectionReel({ collections }: CollectionReelProps) {
  return (
    <div id="collections">
      {collections.map((collection) => {
        const href = collection.href ?? `/collections/${collection.slug}`;
        return (
          <section
            key={collection.slug}
            className="collection-reel-section relative flex min-h-screen flex-col justify-end px-6 pb-24 pt-32 md:px-16"
            style={collectionThemeStyle(collection)}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(ellipse at 30% 20%, ${collection.accentColor}40, transparent 60%)`,
              }}
            />
            <div className="relative z-10 max-w-3xl">
              <p className="text-xs tracking-[0.35em] text-white/50 uppercase">
                Colección {String(collection.order).padStart(2, "0")}
              </p>
              <h2 className="mt-4 text-5xl md:text-7xl">
                {collection.name}
              </h2>
              <p className="mt-4 text-lg text-white/70">{collection.tagline}</p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/50">
                {collection.heroCopy}
              </p>
              <Link
                href={href}
                className="mt-10 inline-flex items-center gap-3 border border-white/30 px-8 py-3 text-xs tracking-[0.25em] uppercase transition hover:border-[var(--collection-accent)] hover:text-[var(--collection-accent)]"
              >
                Ver lanzamiento
                <span aria-hidden>→</span>
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
