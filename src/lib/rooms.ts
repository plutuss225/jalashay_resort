export interface RoomData {
  slug: string;
  name: string;
  category: string;
  price: string;
  sunThuPrice: string;
  fridayPrice: string;
  saturdayPrice: string;
  desc: string;
  tag: string;
  mainImage: string;
  longDesc: string;
  size: string;
  occupancy: string;
  amenities: string[];
  gallery: string[];
}

export const roomsData: Record<string, RoomData> = {
  "couple-cottage": {
    slug: "couple-cottage",
    name: "Jal Kunj",
    category: "Couple Cottage",
    price: "₹6,499",
    sunThuPrice: "₹6,499",
    fridayPrice: "₹6,999",
    saturdayPrice: "₹7,499",
    desc: "Sun–Thu tariff per night for 2 adults",
    tag: "Couple Cottage · Balcony · Lake View",
    mainImage: "/jalkunj/jalkunj.webp",
    longDesc:
      "Elegantly finished with local teak and featuring a private balcony that opens directly to views of the Panshet backwaters. This room blends quiet comfort with all modern luxury essentials.",
    size: "450 sq ft",
    occupancy: "2 Adults",
    amenities: [
      "Private Balcony with Lake View",
      "King-size Posturepedic Bed",
      "Flat-screen TV with streaming",
      "Mini Bar & Gourmet Coffee Maker",
      "Air Conditioning with Climate Control",
      "Premium bath amenities & rain shower",
      "In-room Electronic Safe",
    ],
    gallery: [
      "/jalkunj/jalkunj.webp",
      "/jalkunj/WhatsApp Image 2026-12-22 at 16.10.09.webp",
      "/jalkunj/WhatsApp Image 2026-12-22 at 16.10.09 (1).webp",
      "/jalkunj/WhatsApp Image 2026-12-22 at 16.10.09 (2).webp",
      "/jalkunj/JV_08056.avif",
      "/jalkunj/JV_08059.avif",
      "/jalkunj/jalkunj-detail-1.webp",
    ],
  },
  "duplex": {
    slug: "duplex",
    name: "Jal Vatika",
    category: "Duplex Cottage",
    price: "₹8,500",
    sunThuPrice: "₹8,500",
    fridayPrice: "₹8,500",
    saturdayPrice: "₹10,000",
    desc: "Sun–Thu tariff per night for 4 adults",
    tag: "Duplex Cottage · Lake View Loft",
    mainImage: "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02.webp",
    longDesc:
      "A modern two-level lake-view duplex loft crafted for families and groups of four. Features a spacious ground-floor living and bedroom area with a king-size bed, plus an elevated mezzanine loft with two single beds and panoramic views of the Panshet backwaters.",
    size: "580 sq ft",
    occupancy: "4 Adults",
    amenities: [
      "1 King-size Bed + 2 Single Beds (Duplex Loft)",
      "Private Lake-View Sitout / Balcony",
      "Modern Two-Level Loft Layout",
      "Air Conditioning",
      "Mini Bar & Electric Kettle",
      "Modern Enclosed Rain Shower",
      "Premium organic bath toiletries",
    ],
    gallery: [
      "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02.webp",
      "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02 (1).webp",
      "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02 (2).webp",
      "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02 (3).webp",
    ],
  },
  "family-room": {
    slug: "family-room",
    name: "Jal Niwas",
    category: "Family Cottage",
    price: "₹8,500",
    sunThuPrice: "₹8,500",
    fridayPrice: "₹9,500",
    saturdayPrice: "₹11,000",
    desc: "Sun–Thu tariff per night for up to 4 adults",
    tag: "Family Cottage · Single-Level · Lake View",
    mainImage: "/jalnivas/jalaniwas.webp",
    longDesc:
      "Our most spacious lake-view cottage, thoughtfully designed all on one level for comfortable family stays overlooking the Panshet backwaters. Features generous sleeping and living space so up to four adults can unwind together effortlessly.",
    size: "820 sq ft",
    occupancy: "Up to 4 Adults",
    amenities: [
      "Spacious Single-Level Layout",
      "Lake View Sitout & Living Area",
      "Comfortable Bedding for Up to 4 Adults",
      "Air Conditioning",
      "Electric Kettle & Tea/Coffee Setup",
      "Modern Bathroom with Rain Shower",
      "Premium Bath Amenities",
    ],
    gallery: [
      "/jalnivas/jalaniwas.webp",
      "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44.webp",
      "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44 (1).webp",
      "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44 (2).webp",
      "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44 (3).webp",
      "/jalnivas/jalnivas-detail-2.jpg",
      "/jalnivas/jalnivas-detail-3.jpg",
      "/jalnivas/jalnivas-detail-6.jpg",
    ],
  },
  "suite": {
    slug: "suite",
    name: "Jal Vihar",
    category: "Suite Cottage",
    price: "₹9,000",
    sunThuPrice: "₹9,000",
    fridayPrice: "₹10,000",
    saturdayPrice: "₹11,000",
    desc: "Sun–Thu tariff per night for 2 adults",
    tag: "Suite Cottage · Bathtub · Private Garden",
    mainImage: "/jalvihar/jalavihar.webp",
    longDesc:
      "Completely secluded suite cottages nestled underneath mature mango trees in our signature Aamrai grove. Perfect for honeymoons or couples seeking unmatched privacy and natural tranquility.",
    size: "1,100 sq ft",
    occupancy: "2 Adults",
    amenities: [
      "Sprawling private garden & sun loungers",
      "Outdoor luxury bathtub under a mango canopy",
      "Grand master bedroom and living area",
      "Walk-in wardrobe and dressing space",
      "Premium sound system & Smart TV",
      "Complimentary chef-curated evening treats",
      "Espresso machine & fully stocked mini bar",
      "Valet and laundry services",
    ],
    gallery: [
      "/jalvihar/jalavihar.webp",
      "/jalvihar/WhatsApp Image 2026-12-22 at 16.11.10.webp",
      "/jalvihar/WhatsApp Image 2026-12-22 at 16.11.10 (1).webp",
      "/jalvihar/jalvihar-detail-1.webp",
      "/jalvihar/jalvihar-detail-2.webp",
      "/jalvihar/jalvihar-detail-5.jpg",
    ],
  },
};
