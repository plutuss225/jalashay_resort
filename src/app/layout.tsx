import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ResortFooter } from "@/components/ResortFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://stillform.homes"),
  title: "JALASHAY RESORT — Prefabricated Architectural Dwellings & Studios",
  description:
    "Architecture reduced to its quietest, most essential form. Precision prefabrication in Austrian cross-laminated timber, charred Japanese cedar, and triple acoustic glazing.",
  keywords: [
    "modular architecture",
    "prefabricated home",
    "garden studio",
    "minimalist dwelling",
    "Passivhaus prefab",
    "cross-laminated timber",
    "shou sugi ban",
  ],
  authors: [{ name: "JALASHAY RESORT Architectural Practice" }],
  openGraph: {
    title: "JALASHAY RESORT — Architectural Dwellings",
    description:
      "Architecture reduced to its quietest, most essential form. Engineered in Swiss timber facilities for absolute acoustic silence.",
    images: ["/images/hero-home.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased scroll-smooth" suppressHydrationWarning>
      <body
        className="min-h-screen bg-[#f4f2ee] text-[#141715] selection:bg-neutral-900 selection:text-white font-sans"
        suppressHydrationWarning
      >
        <Navbar />
        {children}
        <ResortFooter />
      </body>
    </html>
  );
}
