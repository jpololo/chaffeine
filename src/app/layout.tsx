import type { Metadata } from "next";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartToast } from "@/components/cart/CartToast";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { lovelo, oswald, roboto } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHAFFEINE — Bebidas de lujo y alimentos de especialidad",
  description:
    "Lanzamientos premium en nueve colecciones. Frappuccinos signature, matcha, constructor y más.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${lovelo.variable} ${oswald.variable} ${roboto.variable} h-full`}
    >
      <body className="flex min-h-dvh flex-col antialiased font-sans">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <CartToast />
      </body>
    </html>
  );
}
