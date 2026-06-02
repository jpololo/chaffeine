import Link from "next/link";

export function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference">
      <Link href="/" className="font-brand text-sm tracking-[0.35em] text-white">
        CHAFFEINE
      </Link>
      <nav className="font-heading flex items-center gap-8 text-xs tracking-widest text-white/80">
        <Link href="/builder" className="transition hover:text-white">
          Constructor
        </Link>
        <Link href="/#collections" className="transition hover:text-white">
          Colecciones
        </Link>
      </nav>
    </header>
  );
}
