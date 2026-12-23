export interface CottageAmenity {
  icon: "view" | "bed" | "wifi" | "pool" | "lawn" | "tea" | "shield" | "tv" | "ac" | "pets" | "cycle" | "family";
  label: string;
}

export interface CottageGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface HotelItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  longDescription: string;
  occupancy: string;
  occupancyDetail: string;
  bedSetup: string;
  highlight: string;
  tariffs: {
    sunThu: string;
    friday: string;
    saturday: string;
  };
  amenities: CottageAmenity[];
  gallery: CottageGalleryImage[];
  image: string;
  alt: string;
  href: string;
}

export const hotels: HotelItem[] = [
  {
    id: "jal-kunj",
    slug: "jal_kunj",
    name: "Jal Kunj",
    category: "Couple Cottage",
    subtitle: "Stay + Breakfast + GST",
    description:
      "A cozy lake-view cottage thoughtfully crafted for couples, offering quiet mornings by the Panshet backwaters and effortless access to the lawns and lakeside pool.",
    longDescription:
      "Designed for couples seeking quiet comfort by the Panshet backwaters, Jal Kunj pairs warm natural finishes with serene lake-view surroundings. Wake up to peaceful mornings just steps from our manicured lawns, seasonal buffet dining, and lakeside pool (open 8:00 AM – 8:00 PM).",
    occupancy: "Base 2 adults",
    occupancyDetail: "2 Adults (base occupancy · Stay + Breakfast + GST)",
    bedSetup: "Comfortable Couple Setup",
    highlight: "Couple Cottage",
    tariffs: {
      sunThu: "₹6,499",
      friday: "₹6,999",
      saturday: "₹7,499",
    },
    amenities: [
      { icon: "view", label: "Panshet Lake-View Cottage" },
      { icon: "bed", label: "Couple Bed Setup" },
      { icon: "wifi", label: "Wi-Fi (Jio & Vi work well)" },
      { icon: "pool", label: "Lakeside Pool (8 AM – 8 PM)" },
      { icon: "tea", label: "Breakfast Included (8:30 – 10 AM)" },
      { icon: "cycle", label: "Cycles & Golf Cart Access" },
      { icon: "pets", label: "Pet Friendly (₹500 / pet)" },
      { icon: "shield", label: "24×7 Security & CCTV" },
    ],
    gallery: [
      {
        src: "/images/jal_kunj/jalkunj1.jpeg",
        alt: "Jal Kunj couple cottage view 1",
        caption: "Jal Kunj View 1",
      },
      {
        src: "/images/jal_kunj/jalkunj2.jpeg",
        alt: "Jal Kunj couple cottage view 2",
        caption: "Jal Kunj View 2",
      },
      {
        src: "/images/jal_kunj/jalkunj3.jpeg",
        alt: "Jal Kunj couple cottage view 3",
        caption: "Jal Kunj View 3",
      },
    ],
    image: "/images/hotels/jal_kunj.jpeg",
    alt: "Exterior photo of Jal Kunj couple cottage at Jalashay Resort, Panshet",
    href: "/jal_kunj",
  },
  {
    id: "jal-vatika",
    slug: "jal_vatika",
    name: "Jal Vatika",
    category: "Duplex Cottage",
    subtitle: "Stay + Breakfast + GST",
    description:
      "A modern lake-view duplex loft featuring 1 king bed and 2 single beds, designed for small groups and families seeking space, light, and serene Panshet views.",
    longDescription:
      "Jal Vatika is a modern lake-view duplex loft thoughtfully configured with 1 king bed and 2 single beds, comfortably accommodating a base occupancy of 4 adults. Enjoy airy two-level living with easy access to Panshet backwaters, three resort lawns, evening high tea, and active nightly entertainment.",
    occupancy: "Base 4 adults",
    occupancyDetail: "4 Adults (base occupancy · 1 King + 2 Singles)",
    bedSetup: "Duplex Loft · 1 King + 2 Singles",
    highlight: "Duplex Loft · 1 King + 2 Singles",
    tariffs: {
      sunThu: "₹8,500",
      friday: "₹8,500",
      saturday: "₹10,000",
    },
    amenities: [
      { icon: "view", label: "Modern Lake-View Duplex Loft" },
      { icon: "bed", label: "1 King Bed + 2 Single Beds" },
      { icon: "wifi", label: "Wi-Fi (Jio & Vi work well)" },
      { icon: "pool", label: "Lakeside Pool (8 AM – 8 PM)" },
      { icon: "lawn", label: "Three Lawns & Playground" },
      { icon: "tea", label: "Breakfast Included (8:30 – 10 AM)" },
      { icon: "family", label: "Baby & High Chairs Available" },
      { icon: "shield", label: "24×7 Security & CCTV" },
    ],
    gallery: [
      {
        src: "/images/jal_vatika/jalvatika1.jpeg",
        alt: "Jal Vatika duplex cottage view 1",
        caption: "Jal Vatika View 1",
      },
      {
        src: "/images/jal_vatika/jalvatika2.jpeg",
        alt: "Jal Vatika duplex cottage view 2",
        caption: "Jal Vatika View 2",
      },
      {
        src: "/images/jal_vatika/jalvatika3.jpeg",
        alt: "Jal Vatika duplex cottage view 3",
        caption: "Jal Vatika View 3",
      },
      {
        src: "/images/jal_vatika/jalvatika4.jpeg",
        alt: "Jal Vatika duplex cottage view 4",
        caption: "Jal Vatika View 4",
      },
    ],
    image: "/images/hotels/jal_vatika.jpeg",
    alt: "Exterior view of Jal Vatika duplex cottage at Jalashay Resort, Panshet",
    href: "/jal_vatika",
  },
  {
    id: "jal-niwas",
    slug: "jal_niwas",
    name: "Jal Niwas",
    category: "Family Cottage",
    subtitle: "Stay + Breakfast + GST",
    description:
      "Our most spacious accommodation laid out comfortably all on one level — ideal for multi-generational family stays with easy ground-level access across the resort.",
    longDescription:
      "Our most spacious cottage category, Jal Niwas is designed comfortably all on one level — making it ideal for families with children or senior guests seeking easy ground-level access. Gather together across generous living space steps away from our three lawns, playground, and seasonal buffet dining.",
    occupancy: "Up to 4 adults",
    occupancyDetail: "Up to 4 Adults (most spacious, all on one level)",
    bedSetup: "Single-Level Spacious Family Layout",
    highlight: "Most Spacious · Single Level",
    tariffs: {
      sunThu: "₹8,500",
      friday: "₹9,500",
      saturday: "₹11,000",
    },
    amenities: [
      { icon: "view", label: "Single-Level Spacious Layout" },
      { icon: "family", label: "Ideal for Multi-Gen Families" },
      { icon: "wifi", label: "Wi-Fi (Jio & Vi work well)" },
      { icon: "pool", label: "Lakeside Pool (8 AM – 8 PM)" },
      { icon: "lawn", label: "Playground & Indoor/Outdoor Games" },
      { icon: "tea", label: "Breakfast Included (8:30 – 10 AM)" },
      { icon: "cycle", label: "Nanny Service (₹1,000 / day)" },
      { icon: "shield", label: "24×7 Security & CCTV" },
    ],
    gallery: [
      {
        src: "/images/jal_niwas/jal_niwas1.jpeg",
        alt: "Jal Niwas family cottage view 1",
        caption: "Jal Niwas View 1",
      },
      {
        src: "/images/jal_niwas/jal_niwas2.jpeg",
        alt: "Jal Niwas family cottage view 2",
        caption: "Jal Niwas View 2",
      },
      {
        src: "/images/jal_niwas/jal_niwas3.jpeg",
        alt: "Jal Niwas family cottage view 3",
        caption: "Jal Niwas View 3",
      },
      {
        src: "/images/jal_niwas/jal_niwas4.jpeg",
        alt: "Jal Niwas family cottage view 4",
        caption: "Jal Niwas View 4",
      },
    ],
    image: "/images/hotels/jal-niwas.jpeg",
    alt: "Exterior view of Jal Niwas family cottage at Jalashay Resort, Panshet",
    href: "/jal_niwas",
  },
  {
    id: "jal-vihar",
    slug: "jal_vihar",
    name: "Jal Vihar",
    category: "Suite Cottage",
    subtitle: "Stay + Breakfast + GST",
    description:
      "Showcasing the resort's best lake views along with a private lawn, Jal Vihar is tailored for unhurried celebrations and tranquil evenings by the water.",
    longDescription:
      "Featuring the finest unobstructed views of Panshet backwaters along with its own private lawn, Jal Vihar is our signature suite cottage for special occasions and serene retreats. Step outside to golden sunset hues, evening Mahadev aarti by the lake at 6:30 PM, and quiet nights under the stars.",
    occupancy: "Base 2 adults",
    occupancyDetail: "2 Adults (base occupancy · Best Lake Views & Private Lawn)",
    bedSetup: "Suite Cottage with Private Lawn",
    highlight: "Best Lake Views · Private Lawn",
    tariffs: {
      sunThu: "₹9,000",
      friday: "₹10,000",
      saturday: "₹11,000",
    },
    amenities: [
      { icon: "view", label: "Best Unobstructed Lake Views" },
      { icon: "lawn", label: "Private Lawn Attached" },
      { icon: "wifi", label: "Wi-Fi (Jio & Vi work well)" },
      { icon: "pool", label: "Lakeside Pool (8 AM – 8 PM)" },
      { icon: "tea", label: "Breakfast Included (8:30 – 10 AM)" },
      { icon: "cycle", label: "Cycles & Golf Cart Access" },
      { icon: "pets", label: "Pet Friendly (₹500 / pet)" },
      { icon: "shield", label: "24×7 Security & CCTV" },
    ],
    gallery: [
      {
        src: "/images/jal_vihar/jalvihar2.jpeg",
        alt: "Jal Vihar suite cottage view 2",
        caption: "Jal Vihar View 2",
      },
      {
        src: "/images/jal_vihar/jalvihar1.jpeg",
        alt: "Jal Vihar suite cottage view 1",
        caption: "Jal Vihar View 1",
      },
    ],
    image: "/images/hotels/jal_vihar.jpeg",
    alt: "Exterior view of Jal Vihar suite cottage at Jalashay Resort, Panshet",
    href: "/jal_vihar",
  },
];

export function getHotelBySlug(slug: string): HotelItem | undefined {
  return hotels.find((h) => h.slug === slug);
}

export interface HighlightStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const resortHighlights: HighlightStat[] = [
  {
    id: "cottages",
    value: 23,
    suffix: "",
    label: "Lake-View Cottages",
    detail: "Across Jal Kunj, Jal Vatika, Jal Niwas & Jal Vihar",
  },
  {
    id: "capacity",
    value: 80,
    suffix: "",
    label: "Guest Capacity",
    detail: "Ideal for family retreats, offsites & celebrations",
  },
  {
    id: "lawns",
    value: 3,
    suffix: "",
    label: "Event & Leisure Lawns",
    detail: "With lakeside pool, playground, cycles & golf cart",
  },
  {
    id: "drive",
    value: 1,
    suffix: " hr",
    label: "Drive from Pune",
    detail: "~3 hrs from Mumbai along Panshet backwaters",
  },
];
