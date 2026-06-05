"use client";

import { useEffect, useRef, useState } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { sceneVariant } from "@/lib/themes/scene-variant";
import type { Collection } from "@/lib/types";

interface CollectionReelVisualProps {
  collection: Collection;
}

export function CollectionReelVisual({ collection }: CollectionReelVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { rootMargin: "120px", threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-[4/5] w-full max-w-md md:max-w-none"
    >
      <div
        className="pointer-events-none absolute -inset-6 rounded-full opacity-50 blur-3xl md:-inset-10"
        style={{
          background: `radial-gradient(circle, ${collection.accentColor}45, transparent 72%)`,
        }}
      />

      <div className="relative h-full w-full">
        {isVisible ? (
          <SceneCanvas
            className="h-full w-full touch-none"
            primaryColor={collection.primaryColor}
            accentColor={collection.accentColor}
            ambient={collection.ambient}
            variant={sceneVariant(collection.slug)}
          />
        ) : (
          <div
            className="h-full w-full opacity-30"
            style={{
              background: `radial-gradient(circle at 50% 55%, ${collection.accentColor}30, transparent 68%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
