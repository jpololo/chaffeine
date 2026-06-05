"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CartButton } from "@/components/cart/CartButton";

const navLinks = [
  { href: "/builder", label: "Constructor" },
  { href: "/#collections", label: "Colecciones" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isSolid = scrolled || menuOpen;

  return (
    <header
      className={`safe-top fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isSolid
          ? "border-b border-white/10 bg-[#030712]/95 shadow-lg shadow-black/25 backdrop-blur-md"
          : "max-md:border-b max-md:border-white/10 max-md:bg-[#030712]/95 max-md:shadow-lg max-md:shadow-black/20 max-md:backdrop-blur-md md:mix-blend-difference"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <Link
          href="/"
          className="font-brand text-xs tracking-[0.25em] text-white sm:text-sm sm:tracking-[0.35em]"
          onClick={() => setMenuOpen(false)}
        >
          CHAFFEINE
        </Link>

        <nav className="font-heading hidden items-center gap-6 text-xs tracking-widest text-white/80 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <CartButton />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <CartButton />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex min-h-11 min-w-11 items-center justify-center text-white/80 transition hover:text-white"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 px-4 pb-4 md:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center text-xs tracking-widest text-white/80 uppercase transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
