import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import "../styles/animations.css";
import "../styles/responsive.css";
import { BookingProvider } from "@/components/common/BookingContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jalashay Resort | Lake-Touch Resort in Panshet",
  description:
    "Discover Jalashay Resort — a lake-touch resort in Panshet backwaters (~1 hr from Pune / ~3 hrs from Mumbai) featuring 23 lake-view cottages, lakeside pool, seasonal veg & non-veg buffet, and curated gatherings.",
  keywords: [
    "Jalashay Resort",
    "Panshet resort",
    "Panshet backwaters",
    "lake-touch resort near Pune",
    "Jal Kunj",
    "Jal Vatika",
    "Jal Niwas",
    "Jal Vihar",
    "weekend getaway from Pune",
    "day package Panshet",
  ],
  openGraph: {
    title: "Jalashay Resort | Lake-Touch Resort in Panshet",
    description:
      "23 lake-view cottages in Panshet (~1 hr from Pune, ~3 hrs from Mumbai) with lakeside pool, seasonal veg & non-veg buffet, Mahadev aarti, bonfire, and open-air cinema.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F6F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-[var(--color-ivory)] text-[var(--color-charcoal)] antialiased overflow-x-clip">
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
