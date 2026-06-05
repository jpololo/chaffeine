export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center bg-[#030712] px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#6B21A830_0%,_transparent_70%)]" />
      <p className="relative text-xs tracking-[0.3em] text-purple-300/80 uppercase sm:tracking-[0.4em]">
        Bebidas de lujo y alimentos de especialidad
      </p>
      <h1 className="relative mt-6 max-w-4xl text-[clamp(2.75rem,14vw,4.5rem)] text-white md:text-8xl">
        CHAFFEINE
      </h1>
      <p className="relative mt-6 max-w-lg px-2 text-sm leading-relaxed text-white/50 sm:mt-8">
        Nueve lanzamientos de producto. Cada colección su propio universo cinematográfico — no una cafetería,
        un ecosistema premium.
      </p>
      <a
        href="#collections"
        className="relative mt-12 min-h-11 flex items-center text-xs tracking-[0.3em] text-white/40 uppercase transition hover:text-white sm:mt-16"
      >
        Desplázate para explorar
      </a>
    </section>
  );
}
