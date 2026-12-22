export interface CottageData {
  slug: string;
  name: string;
  category: string;
  occupancy: string;
  sunThuPrice: string;
  fridayPrice: string;
  saturdayPrice: string;
  image: string;
  tagline: string;
  description: string;
  amenities: string[];
}

export const COTTAGES: CottageData[] = [
  {
    slug: "jal-kunj",
    name: "Jal Kunj",
    category: "Couple Cottage",
    occupancy: "2 Adults",
    sunThuPrice: "₹6,499",
    fridayPrice: "₹6,999",
    saturdayPrice: "₹7,499",
    image: "/images/resort/jal-kunj-couple.jpg",
    tagline: "Intimate lakeside retreat crafted for two.",
    description:
      "Designed for quiet mornings and golden-hour views, Jal Kunj features a plush king bed, warm teak interiors, and a private sit-out overlooking the tranquil waters of Jalashay.",
    amenities: [
      "King-size bed with organic linen",
      "Private lakeside sit-out",
      "Rain shower & artisan bath amenities",
      "Complimentary breakfast for 2",
      "Access to infinity pool & kayaking",
    ],
  },
  {
    slug: "jal-vatika",
    name: "Jal Vatika",
    category: "Duplex Cottage",
    occupancy: "4 Adults",
    sunThuPrice: "₹8,500",
    fridayPrice: "₹8,500",
    saturdayPrice: "₹10,000",
    image: "/images/resort/jal-vatika-duplex.jpg",
    tagline: "Two-level timber sanctuary with mezzanine loft.",
    description:
      "Featuring a double-height timber ceiling, an open wooden staircase leading to a mezzanine loft bedroom, and tall glass windows framing the lake and forested hills.",
    amenities: [
      "Double-height duplex layout",
      "Mezzanine loft + ground bedroom",
      "Private garden & lake-view veranda",
      "Complimentary breakfast for 4",
      "Access to infinity pool & bonfire lounge",
    ],
  },
  {
    slug: "jal-niwas",
    name: "Jal Niwas",
    category: "Family Cottage",
    occupancy: "Up to 4 Adults",
    sunThuPrice: "₹8,500",
    fridayPrice: "₹9,500",
    saturdayPrice: "₹11,000",
    image: "/images/resort/jal-niwas-family.jpg",
    tagline: "Spacious waterfront living for families & small groups.",
    description:
      "Thoughtfully arranged with a cozy linen-upholstered living lounge, an adjoining four-poster bedroom, and expansive sliding glass doors opening onto a shaded deck.",
    amenities: [
      "Spacious living lounge + bedroom",
      "Shaded waterfront deck",
      "Ideal for families up to 4 adults",
      "Complimentary breakfast included",
      "Access to infinity pool & spa deck",
    ],
  },
  {
    slug: "jal-vihar",
    name: "Jal Vihar",
    category: "Suite Cottage",
    occupancy: "2 Adults",
    sunThuPrice: "₹9,000",
    fridayPrice: "₹10,000",
    saturdayPrice: "₹11,000",
    image: "/images/resort/jal-vihar-suite.jpg",
    tagline: "Our signature waterfront suite with panoramic lake views.",
    description:
      "Perched along the quietest edge of the peninsula, Jal Vihar offers a plush king suite, warm teak beams, floor-to-ceiling sliding doors, and a private waterfront deck.",
    amenities: [
      "Panoramic waterfront suite",
      "Private sunset deck",
      "15-minute welcome spa ritual",
      "Complimentary breakfast for 2",
      "Priority check-in & kayak access",
    ],
  },
];

export function getCottageBySlug(slug: string): CottageData | undefined {
  return COTTAGES.find((c) => c.slug === slug);
}
