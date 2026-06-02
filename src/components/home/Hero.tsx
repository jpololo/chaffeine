export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-[#030712] px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#6B21A830_0%,_transparent_70%)]" />
      <p className="relative text-xs tracking-[0.4em] text-purple-300/80 uppercase">
        Bebidas de lujo y alimentos de especialidad
      </p>
      <h1 className="relative mt-6 max-w-4xl text-6xl text-white md:text-8xl">
        CHAFFEINE
      </h1>
      <p className="relative mt-8 max-w-lg text-sm leading-relaxed text-white/50">
        Nueve lanzamientos de producto. Cada colección su propio universo cinematográfico — no una cafetería,
        un ecosistema premium.
      </p>
      <a
        href="#collections"
        className="relative mt-16 text-xs tracking-[0.3em] text-white/40 uppercase transition hover:text-white"
      >
        Desplázate para explorar
      </a>
    </section>
  );
}
