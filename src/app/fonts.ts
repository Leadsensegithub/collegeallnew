import { Noto_Sans_Tamil, Poppins } from "next/font/google";

/**
 * Poppins, self-hosted by next/font at build time (no runtime request to
 * Google). Exposed as the CSS variable --font-poppins, which the
 * --font-sans token in globals.css uses.
 */
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

/**
 * Noto Sans Tamil fallback loaded specifically for Tamil UI strips.
 * Self-hosted by next/font; exposed via --font-noto-sans-tamil.
 */
export const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-tamil",
});
