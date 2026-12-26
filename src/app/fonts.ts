import { Nunito, Righteous } from "next/font/google";

// Body text
export const nunito = Nunito({
  variable: "--font-nunito",
  weight: ["500", "800"],
  subsets: ["latin"],
});

// h1, dates and logo. Only weight 400 exists: never make Righteous bold.
export const righteous = Righteous({
  variable: "--font-righteous",
  weight: "400",
  subsets: ["latin"],
});
