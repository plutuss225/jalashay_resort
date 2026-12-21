import type { Metadata } from "next";
import CottageDetailPage from "@/components/sections/CottageDetailPage";
import { getHotelBySlug } from "@/data/hotels";

const cottage = getHotelBySlug("jal_niwas")!;

export const metadata: Metadata = {
  title: `${cottage.name} (${cottage.category}) | Jalashay Resort, Panshet`,
  description: cottage.longDescription,
};

export default function JalNiwasPage() {
  return <CottageDetailPage cottage={cottage} />;
}
