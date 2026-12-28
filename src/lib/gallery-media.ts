import type { StaticImageData } from "next/image";

// Core, drone, and exterior resort assets
import droneView1 from "@/assets/jalashay-resort-drone-view-1.avif";
import droneView2 from "@/assets/jalashay-resort-drone-view-2.avif";
import exterior5885 from "@/assets/jalashay-resort-exterior-5885.avif";
import exterior6320 from "@/assets/jalashay-resort-exterior-6320.avif";
import exterior6391 from "@/assets/jalashay-resort-exterior-6391.avif";
import image020A6170Webp from "@/assets/jalashay-resort-room-vista.webp";
import lakesideCelebration from "@/assets/lakeside-celebration-deck.webp";
import lawnCeremony from "@/assets/lawn-side-ceremony.webp";

// Cottage showcase images
import jalKunj from "@/assets/cottages/jal-kunj.webp";
import jalVatika from "@/assets/cottages/jal-vatika.webp";
import jalNiwas from "@/assets/cottages/jal-niwas.webp";
import jalVihar from "@/assets/cottages/jal-vihar.webp";

// Room interior images
import room3 from "@/assets/roomImages/heritage-villa-interior-3.webp";
import room4 from "@/assets/roomImages/heritage-villa-interior-4.webp";
import roomImg1 from "@/assets/roomImages/JV_07938.webp";
import roomImg3 from "@/assets/roomImages/JV_07995.avif";
import roomImg4 from "@/assets/roomImages/JV_08023.webp";
import roomImg5 from "@/assets/roomImages/JV_08050.webp";
import roomImg6 from "@/assets/roomImages/JV_08056.avif";
import roomImg7 from "@/assets/roomImages/JV_08059.avif";

// Couple cottage images
import cottageImg1 from "@/assets/couple-cottage-images/couple-cottage-interior-1.avif";
import cottageImg2 from "@/assets/couple-cottage-images/couple-cottage-interior-2.avif";
import cottageImg4 from "@/assets/couple-cottage-images/couple-cottage-interior-4.avif";

// Home & grounds images
import home1 from "@/assets/home_images/resort-home-1.webp";
import home2 from "@/assets/home_images/resort-home-2.webp";
import home3 from "@/assets/home_images/resort-home-3.webp";
import home4 from "@/assets/home_images/resort-home-4.webp";
import home5 from "@/assets/home_images/resort-home-5.webp";
import home6 from "@/assets/home_images/resort-home-6.webp";
import home7 from "@/assets/home_images/resort-home-7.webp";
import home8 from "@/assets/home_images/resort-home-8.webp";
import home9 from "@/assets/home_images/resort-home-9.webp";

// Outdoor decks, pool, lawns & lakefront images
import outsidePalms from "@/assets/outsideImages/lakeside-palms-canopy.webp";
import outside6239 from "@/assets/outsideImages/020A6239.webp";
import outside6241 from "@/assets/outsideImages/020A6241.webp";
import outside6244 from "@/assets/outsideImages/020A6244.webp";
import outside6254 from "@/assets/outsideImages/020A6254.webp";
import outside6311 from "@/assets/outsideImages/020A6311.avif";
import outside6316 from "@/assets/outsideImages/020A6316.avif";
import outside6329 from "@/assets/outsideImages/020A6329.avif";
import outside6455 from "@/assets/outsideImages/020A6455.webp";
import outside6461 from "@/assets/outsideImages/020A6461.avif";
import outside6512 from "@/assets/outsideImages/020A6512.avif";
import outside6524 from "@/assets/outsideImages/020A6524.avif";

// Slider images
import sliderImg1 from "@/assets/sliderImage/slider-view-1.webp";
import sliderImg2 from "@/assets/sliderImage/slider-view-2.webp";
import sliderImg3 from "@/assets/sliderImage/slider-view-3.webp";
import sliderImg4 from "@/assets/sliderImage/slider-view-4.webp";
import slider1 from "@/assets/sliderImage/slider-1.webp";
import slider2 from "@/assets/sliderImage/slider-2.webp";
import slider3 from "@/assets/sliderImage/slider-3.webp";
import slider4 from "@/assets/sliderImage/slider-4.webp";
import slider5 from "@/assets/sliderImage/slider-5.webp";

export type MediaItem =
  | {
      type: "video";
      src: string;
      alt: string;
      aspectRatio?: string;
    }
  | {
      type: "image";
      src: string | StaticImageData;
      alt: string;
      width?: number;
      height?: number;
    };

export const galleryMedia: MediaItem[] = [
  // Interleaved media (lightest clip first, videos spaced apart so /gallery doesn't download all videos at once)
  { type: "video", src: "/jalashay-resort-lakeside-breeze.webm", alt: "Lakeside Breeze Video", aspectRatio: "1280 / 720" },
  { type: "image", src: droneView1, alt: "Aerial View of Jalashay Cottages" },
  { type: "image", src: jalKunj, alt: "Jal Kunj Couple Cottage" },
  { type: "image", src: exterior6320, alt: "Swimming Pool and Lakeside Deck" },
  { type: "image", src: exterior6391, alt: "Lakeside Mahadev Temple" },
  { type: "image", src: image020A6170Webp, alt: "Resort Room Vista" },
  { type: "image", src: slider5, alt: "Resort Exterior View" },

  { type: "video", src: "/jalashay-resort-pathways-walk.webm", alt: "Resort Pathways Walk", aspectRatio: "1280 / 720" },
  { type: "image", src: droneView2, alt: "Panshet Lake Aerial Peninsula View" },
  { type: "image", src: jalVatika, alt: "Jal Vatika Duplex Cottage" },
  { type: "image", src: jalNiwas, alt: "Jal Niwas Family Cottage" },
  { type: "image", src: jalVihar, alt: "Jal Vihar Suite Cottage" },
  { type: "image", src: room3, alt: "Lakeview Suite Interior" },
  { type: "image", src: room4, alt: "Aamrai Grove Cottage Interior" },
  { type: "image", src: exterior5885, alt: "Aamrai Mango Grove Orchards" },

  { type: "video", src: "/jalashay-resort-heritage-architecture-tour.webm", alt: "Resort Architecture Tour", aspectRatio: "1280 / 720" },
  { type: "image", src: roomImg1, alt: "Resort Interior View" },
  { type: "image", src: roomImg3, alt: "Premium Resort Stay" },
  { type: "image", src: roomImg4, alt: "Cottage Interior Vista" },
  { type: "image", src: roomImg5, alt: "Bedroom Setup" },
  { type: "image", src: outside6311, alt: "Infinity Pool and Sunset Hills" },
  { type: "image", src: outside6316, alt: "Poolside Terrace Dining Deck" },

  { type: "video", src: "/jalashay-resort-evening-celebrations.webm", alt: "Evening Lawn Celebrations", aspectRatio: "1280 / 720" },
  { type: "image", src: roomImg6, alt: "Resort Bedroom Styling" },
  { type: "image", src: roomImg7, alt: "Warm Cottage Lighting" },
  { type: "image", src: cottageImg1, alt: "Couple Cottage Interior" },
  { type: "image", src: cottageImg2, alt: "Couple Cottage Bed Setup" },
  { type: "image", src: cottageImg4, alt: "Cottage Amenities" },
  { type: "image", src: outside6239, alt: "Lakeside Pavilion and Pergola Deck" },

  { type: "video", src: "/jalashay-resort-lawn-sunset.webm", alt: "Lakeside Lawn Sunset", aspectRatio: "1280 / 720" },
  { type: "image", src: home1, alt: "Veranda and Lounge Area" },
  { type: "image", src: home2, alt: "Lobby Reception Entrance" },
  { type: "image", src: home3, alt: "Mango Grove Dining Setup" },
  { type: "image", src: home4, alt: "Poolside Lit Sunbeds" },
  { type: "image", src: outside6241, alt: "Panshet Backwater Lawn View" },

  { type: "video", src: "/jalashay-resort-tranquil-water-vista.webm", alt: "Tranquil Water Vista", aspectRatio: "960 / 540" },
  { type: "image", src: home5, alt: "Tall Palm Shore Path" },
  { type: "image", src: home6, alt: "Waterfront Lounge Chairs" },
  { type: "image", src: home7, alt: "Evening Walkway Lanterns" },
  { type: "image", src: home8, alt: "Lounge Seating Corner" },
  { type: "image", src: home9, alt: "Cozy Garden Bench" },
  { type: "image", src: outside6244, alt: "Waterfront Lawn and Hills" },
  { type: "image", src: outside6254, alt: "Main Pavilion Entrance" },

  { type: "video", src: "/jalashay-resort-drone-aerial-flight.webm", alt: "Resort Drone Aerial Flight", aspectRatio: "406 / 720" },
  { type: "image", src: outside6329, alt: "Upper Terrace Overlooking Panshet" },
  { type: "image", src: outside6455, alt: "Lakeside Sunset Deck Seating" },
  { type: "image", src: outside6461, alt: "Cottage Garden Pathway" },
  { type: "image", src: outside6512, alt: "Bougainvillea and Lakeside Terrace" },
  { type: "image", src: outside6524, alt: "Open Waterfront Deck" },
  { type: "image", src: lakesideCelebration, alt: "Lakeside Ceremony Setup" },
  { type: "image", src: lawnCeremony, alt: "Lawn-side Wedding Ceremony Setup" },
  { type: "image", src: outsidePalms, alt: "Cottages Amidst Mango Canopy" },

  { type: "video", src: "/jalashay-resort-lake-view.webm", alt: "Jalashay Lakeside View", aspectRatio: "720 / 406" },
  { type: "image", src: sliderImg1, alt: "Luxury Bed Setup" },
  { type: "image", src: sliderImg2, alt: "Cottage Bedroom Interior" },
  { type: "image", src: sliderImg3, alt: "Manicured Resort Lawn" },
  { type: "image", src: sliderImg4, alt: "Lakeside Sunset Deck View" },
  { type: "image", src: slider1, alt: "Main Lobby Entrance View" },
  { type: "image", src: slider2, alt: "Resort Terrace Lounge" },
  { type: "image", src: slider3, alt: "Lakeside Garden Walkway" },
  { type: "image", src: slider4, alt: "Aamrai Mango Grove Canopy" },

  { type: "video", src: "/Website_01.mp4", alt: "Jalashay Resort Aerial Film", aspectRatio: "960 / 540" },
  { type: "image", src: "/jalkunj/WhatsApp Image 2026-12-22 at 16.10.09.webp", alt: "Jal Kunj Garden Frontage", width: 900, height: 1200 },
  { type: "image", src: "/jalkunj/WhatsApp Image 2026-12-22 at 16.10.09 (1).webp", alt: "Jal Kunj Pathway View", width: 900, height: 1200 },
  { type: "image", src: "/jalkunj/WhatsApp Image 2026-12-22 at 16.10.09 (2).webp", alt: "Jal Kunj Terrace Row", width: 675, height: 1200 },
  { type: "image", src: "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02.webp", alt: "Jal Vatika Duplex Exterior", width: 900, height: 1200 },
  { type: "image", src: "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02 (2).webp", alt: "Jal Vatika Balcony Bridge", width: 675, height: 1200 },
  { type: "image", src: "/jalvatika/WhatsApp Image 2026-12-22 at 16.09.02 (3).webp", alt: "Jal Vatika Stone Garden Path", width: 675, height: 1200 },
  { type: "image", src: "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44 (1).webp", alt: "Jal Niwas Entrance Stairway", width: 675, height: 1200 },
  { type: "image", src: "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44 (2).webp", alt: "Jal Niwas Upper Veranda", width: 900, height: 1200 },
  { type: "image", src: "/jalnivas/WhatsApp Image 2026-12-22 at 16.07.44 (3).webp", alt: "Jal Niwas Courtyard Approach", width: 900, height: 1200 },
  { type: "image", src: "/jalvihar/WhatsApp Image 2026-12-22 at 16.11.10.webp", alt: "Jal Vihar Suite Golden Hour Lawn", width: 675, height: 1200 },
  { type: "image", src: "/jalvihar/WhatsApp Image 2026-12-22 at 16.11.10 (1).webp", alt: "Jal Vihar Suite Sunset Lawn", width: 675, height: 1200 },
];
