import { Libre_Baskerville, DM_Sans, Caveat } from "next/font/google";
import localFont from "next/font/local";

export const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Emma's own handwriting, used for every handwritten note. It covers A–Z, æøå
// and basic punctuation, but has no digits, semicolon or em dash.
export const myHandwriting = localFont({
  variable: "--font-my-handwriting",
  src: "../app/assets/fonts/MyHandwriting-Regular.ttf",
  weight: "400",
  display: "swap",
  adjustFontFallback: false, // let missing characters fall through to Caveat
});

// Only fills in characters missing from myHandwriting (e.g. "é", "*", digits).
// Not preloaded, so it is downloaded only on pages that need it.
export const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${libreBaskerville.variable} ${dmSans.variable} ${myHandwriting.variable} ${caveat.variable}`;
