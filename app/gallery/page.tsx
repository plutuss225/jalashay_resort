import type { Metadata } from "next";
import GalleryPageClient from "@/components/sections/GalleryPageClient";
import { getGalleryMedia } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery | Jalashay Resort, Panshet",
  description:
    "Explore photos and videos of lake-touch cottages, infinity pool, golden hour views, and resort moments at Jalashay Resort, Panshet.",
};

export default function GalleryPage() {
  const galleryMedia = getGalleryMedia();
  return <GalleryPageClient items={galleryMedia} />;
}
