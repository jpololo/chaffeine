import localFont from "next/font/local";

/** Tipografías embebidas en el PDF del menú CHAFFEINE */
export const lovelo = localFont({
  src: "../../public/fonts/lovelo-black.ttf",
  variable: "--font-lovelo",
  display: "swap",
  weight: "900",
});

export const oswald = localFont({
  src: "../../public/fonts/oswald-regular.ttf",
  variable: "--font-oswald",
  display: "swap",
  weight: "400",
});

export const roboto = localFont({
  src: [
    { path: "../../public/fonts/roboto-regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/roboto-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-roboto",
  display: "swap",
});
