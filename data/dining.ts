export interface DiningVenue {
  id: string;
  name: string;
  cuisine: string;
  setting: string;
  hours: string;
  description: string;
  image: string;
  alt: string;
}

export const diningVenues: DiningVenue[] = [
  {
    id: "breakfast-buffet",
    name: "Morning Breakfast",
    cuisine: "Included with Every Stay",
    setting: "Resort Dining Area",
    hours: "8:30 AM – 10:00 AM",
    description:
      "Start your morning beside Panshet backwaters with a freshly prepared seasonal vegetarian & non-vegetarian breakfast buffet included in every cottage stay.",
    image: "/images/hero/intro-courtyard.jpg",
    alt: "Morning courtyard and dining ambiance at Jalashay Resort, Panshet",
  },
  {
    id: "high-tea",
    name: "Evening High Tea",
    cuisine: "Sunset Deck Refreshments",
    setting: "Panshet Lake View",
    hours: "5:30 PM – 6:30 PM",
    description:
      "Gather during golden hour (5:00 – 6:15 PM sunset by the lake) for warm snacks and freshly brewed tea right before Mahadev aarti at 6:30 PM.",
    image: "/images/pools/pool-infinity.jpg",
    alt: "Sunset view overlooking calm waters during evening high tea at Jalashay Resort",
  },
  {
    id: "buffet-dinner",
    name: "Buffet Dinner",
    cuisine: "Seasonal Veg & Non-Veg Buffet",
    setting: "Main Dining Area (No Pets)",
    hours: "9:00 PM – 10:30 PM",
    description:
      "Enjoy a generous evening buffet featuring comforting regional and seasonal dishes. Please note: pets are welcome on property (₹500/pet) but not allowed in the dining area.",
    image: "/images/hotels/hotel-resort.jpg",
    alt: "Evening resort dining atmosphere at Jalashay Resort, Panshet",
  },
  {
    id: "full-meal-plan",
    name: "Full Meal Plan",
    cuisine: "Lunch + High Tea + Dinner",
    setting: "₹1,500 Veg / ₹1,650 Non-Veg (+ GST)",
    hours: "Per Guest / Night",
    description:
      "Upgrade your stay with our complete dining plan covering lunch, evening high tea, and dinner buffet. Individual lunch or dinner add-on is ₹750/guest.",
    image: "/images/hero/spa-pavilion.jpg",
    alt: "Tranquil waterside dining pavilion at Jalashay Resort, Panshet",
  },
];

export interface PoolSlide {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  alt: string;
}

export const poolSlides: PoolSlide[] = [
  {
    id: "lakeside-pool",
    name: "Lakeside Pool",
    location: "Open 8:00 AM – 8:00 PM",
    description:
      "Unwind by the Panshet backwaters at our lakeside pool. Dedicated pool & leisure sessions run 3:00 – 5:00 PM every afternoon.",
    image: "/images/pools/pool-infinity.jpg",
    alt: "Lakeside swimming pool overlooking calm water at Jalashay Resort, Panshet",
  },
  {
    id: "lawns-and-grounds",
    name: "Three Lawns & Gardens",
    location: "Outdoor Leisure & Gatherings",
    description:
      "Three manicured lawns paired with cycles, golf cart transfers, playground, and lawn games offer plenty of space for families and grand celebrations.",
    image: "/images/pools/pool-river.jpg",
    alt: "Lush greenery and tranquil water views across Jalashay Resort, Panshet",
  },
  {
    id: "sunset-deck",
    name: "Sunset by the Lake",
    location: "5:00 PM – 6:15 PM Daily",
    description:
      "Watch the sky shift across the Panshet backwaters every evening, followed by high tea (5:30 – 6:30 PM) and Mahadev aarti by the lake at 6:30 PM.",
    image: "/images/hero/hero-sanctuary.jpg",
    alt: "Golden hour sunset over calm waters at Jalashay Resort, Panshet",
  },
];
