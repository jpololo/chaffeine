interface ScrollStoryProps {
  steps: string[];
  collectionName: string;
}

/** Historia en lista vertical — scroll nativo, sin Lenis ni ScrollTrigger */
export function ScrollStory({ steps, collectionName }: ScrollStoryProps) {
  if (steps.length === 0) return null;

  return (
    <section
      className="border-t border-white/10 px-4 py-16 sm:px-6 sm:py-20 md:px-16 md:py-28"
      aria-label={`Historia: ${collectionName}`}
    >
      <p className="text-xs tracking-[0.3em] text-white/50 uppercase">
        {collectionName} — Historia
      </p>
      <ol className="mt-12 space-y-0">
        {steps.map((step, i) => (
          <li
            key={step}
            className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 border-b border-white/10 py-6 sm:grid-cols-[3rem_1fr] sm:gap-x-6 sm:py-8 md:grid-cols-[4rem_1fr] md:py-10"
          >
            <span
              className="font-heading text-sm text-[var(--collection-accent)] md:text-base"
              aria-hidden
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="text-balance text-xl sm:text-2xl md:text-4xl">{step}</h2>
          </li>
        ))}
      </ol>
    </section>
  );
}
