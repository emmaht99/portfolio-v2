import { Libre_Baskerville, DM_Sans } from "next/font/google";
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
// and basic punctuation, but has no digits, "é", "*", ";" or "—", so
// avoid those in notes.
export const myHandwriting = localFont({
  variable: "--font-my-handwriting",
  src: "../app/assets/fonts/MyHandwriting-Regular.ttf",
  weight: "400",
  display: "swap",
});

export const fontVariables = `${libreBaskerville.variable} ${dmSans.variable} ${myHandwriting.variable}`;
