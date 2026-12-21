export interface ScheduleItem {
  time: string;
  activity: string;
  note: string;
}

export const dailySchedule: ScheduleItem[] = [
  { time: "7:00 AM", activity: "Sunrise Trek", note: "Guided morning walk" },
  { time: "8:30 – 10:00 AM", activity: "Breakfast", note: "Included with stay" },
  { time: "11:00 AM", activity: "Check-out", note: "Check-in begins 2:00 PM" },
  { time: "3:00 – 5:00 PM", activity: "Pool & Leisure", note: "Pool open 8 AM – 8 PM" },
  { time: "5:00 – 6:15 PM", activity: "Sunset by the Lake", note: "Panshet backwaters" },
  { time: "5:30 – 6:30 PM", activity: "High Tea", note: "Warm snacks & tea" },
  { time: "6:30 PM", activity: "Mahadev Aarti by the Lake", note: "Evening lakeside ritual" },
  { time: "7:30 – 9:00 PM", activity: "Karaoke / Live Music", note: "Live music on Saturdays (active)" },
  { time: "9:00 – 10:30 PM", activity: "Buffet Dinner", note: "Veg & non-veg seasonal menu" },
  { time: "10:30 PM – 12:00 AM", activity: "Open-Air Cinema & Bonfire", note: "Active & included in stay" },
];

export interface ExperienceItem {
  id: string;
  category: string;
  title: string;
  duration: string;
  description: string;
  image: string;
  alt: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "mahadev-aarti",
    category: "Evening Ritual",
    title: "Sunset & Mahadev Aarti by the Lake",
    duration: "5:00 – 6:30 PM Daily",
    description:
      "Take in sunset over Panshet backwaters (5:00 – 6:15 PM), enjoy high tea (5:30 – 6:30 PM), and gather for the serene Mahadev aarti by the lake at 6:30 PM.",
    image: "/images/hero/IMG_0439.jpg",
    alt: "Serene evening courtyard at Jalashay Resort, Panshet",
  },
  {
    id: "music-cinema",
    category: "Active Nights",
    title: "Live Music, Bonfire & Open-Air Cinema",
    duration: "7:30 PM – 12:00 AM",
    description:
      "Sing along at karaoke or Saturday live music (7:30 – 9:00 PM), dine at the buffet (9:00 – 10:30 PM), and unwind with open-air cinema and bonfire under the stars.",
    image: "/images/hero/IMG_0054.JPG",
    alt: "Twilight view by the water at Jalashay Resort, Panshet",
  },
  {
    id: "sunrise-trek",
    category: "Morning Outdoors",
    title: "Sunrise Trek & Pool Leisure",
    duration: "7:00 AM & 3:00 – 5:00 PM",
    description:
      "Start the day with a refreshing 7:00 AM sunrise trek, cycle across the three lawns, and spend golden afternoons by the lakeside pool (open 8:00 AM – 8:00 PM).",
    image: "/images/pools/IMG_0153.JPG",
    alt: "Lush green resort grounds and water views at Jalashay Resort, Panshet",
  },
];

export interface OfferItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  privilege: string;
  image: string;
  alt: string;
}

export const offers: OfferItem[] = [
  {
    id: "day-package",
    tag: "Day Outing",
    title: "Jalashay Day Package",
    subtitle: "₹1,800 Veg / ₹2,000 Non-Veg per guest (+ GST)",
    description:
      "Experience Panshet backwaters for the day — includes breakfast, lunch, high tea, access to the lakeside pool, cycles, and indoor/outdoor games.",
    privilege: "Add-ons: Dinner ₹750/guest · Room (up to 6 hrs) ₹5,000",
    image: "/images/pools/pool-infinity.jpg",
    alt: "Lakeside pool view for day package guests at Jalashay Resort, Panshet",
  },
  {
    id: "full-meal-plan",
    tag: "Dining Upgrade",
    title: "Full Meal Plan",
    subtitle: "₹1,500 Veg / ₹1,650 Non-Veg per guest (+ GST)",
    description:
      "Pair your Stay + Breakfast cottage booking with Lunch, Evening High Tea (5:30 – 6:30 PM), and seasonal Buffet Dinner (9:00 – 10:30 PM).",
    privilege: "Includes morning breakfast (8:30 – 10:00 AM) with room stay",
    image: "/images/hotels/hotel-resort.jpg",
    alt: "Resort dining and garden setting at Jalashay Resort, Panshet",
  },
  {
    id: "group-getaway",
    tag: "Booking Policy",
    title: "Advance & Rescheduling",
    subtitle: "50% Advance · Balance at Check-in",
    description:
      "Confirm your dates with 50% advance payment and settle the balance at check-in (2:00 PM; check-out 11:00 AM). Pets welcome at ₹500/pet (not allowed in dining area).",
    privilege: "No refunds · Postpone up to 6 months with prior notice",
    image: "/images/hero/estate-lagoon.jpg",
    alt: "Serene water and mountain backdrop near Jalashay Resort, Panshet",
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span: "large" | "tall" | "wide" | "normal";
  type?: "image" | "video";
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/hero/hero-sanctuary.jpg",
    alt: "Lakeside infinity view at dusk at Jalashay Resort, Panshet",
    caption: "Evening Light by the Water",
    category: "Lakeside",
    span: "large",
  },
  {
    id: "g2",
    src: "/images/hero/estate-lagoon.jpg",
    alt: "Calm waters and green hills surrounding Jalashay Resort",
    caption: "Panshet Backwaters Horizon",
    category: "Views",
    span: "normal",
  },
  {
    id: "g3",
    src: "/images/pools/pool-river.jpg",
    alt: "Lush greenery and tranquil water views at Jalashay Resort",
    caption: "Lush Gardens & Grounds",
    category: "Grounds",
    span: "normal",
  },
  {
    id: "g4",
    src: "/images/hotels/hotel-resort.jpg",
    alt: "Classic resort cottage architecture overlooking gardens and pool",
    caption: "Jal Vatika & Resort Lawns",
    category: "Cottages",
    span: "wide",
  },
  {
    id: "g5",
    src: "/images/hero/intro-courtyard.jpg",
    alt: "Peaceful arrival courtyard and reflecting water garden",
    caption: "Morning Courtyard Calm",
    category: "Resort",
    span: "normal",
  },
  {
    id: "g6",
    src: "/images/pools/pool-infinity.jpg",
    alt: "Lakeside pool open 8 AM to 8 PM at Jalashay Resort",
    caption: "Lakeside Pool Deck",
    category: "Pool",
    span: "normal",
  },
];

export const practicalAmenities = [
  {
    title: "Lakeside Pool",
    detail: "Open daily 8:00 AM – 8:00 PM with pool & leisure hours from 3:00 – 5:00 PM.",
  },
  {
    title: "Cycles & Golf Cart",
    detail: "Complimentary cycles to explore the grounds and convenient golf cart support.",
  },
  {
    title: "Lawns, Playground & Games",
    detail: "Three manicured lawns, kids' playground, and indoor/outdoor family games.",
  },
  {
    title: "Family Support",
    detail: "Baby chairs & high chairs available; dedicated nanny service at ₹1,000/day.",
  },
  {
    title: "Pet Friendly",
    detail: "Pets are welcome at ₹500 / pet (not permitted inside the dining area).",
  },
  {
    title: "24×7 Security & CCTV",
    detail: "Round-the-clock on-property security and CCTV coverage for complete peace of mind.",
  },
  {
    title: "Wi-Fi & Mobile Signal",
    detail: "Wi-Fi available on property. Jio & Vi work well; Airtel signal is weak.",
  },
  {
    title: "Policies & Timings",
    detail: "Check-in 2:00 PM (early check-in subject to availability) · Check-out 11:00 AM · 50% advance; no refunds (postpone up to 6 months).",
  },
];
