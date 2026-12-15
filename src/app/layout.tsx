import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fluoroplast Solutions | Precision in every micron",
  description: "High-performance fluoropolymer and ESD components engineered for demanding process environments.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
