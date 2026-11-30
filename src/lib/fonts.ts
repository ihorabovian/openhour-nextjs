import { Hanken_Grotesk, Newsreader } from "next/font/google";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  fallback: ["system-ui", "Helvetica Neue", "Arial", "sans-serif"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  preload: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const FONT_VARIABLES = `${hanken.variable} ${newsreader.variable}`;
