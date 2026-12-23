"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/animations";

const beyondItems = [
  {
    id: "backwater-cruise",
    eyebrow: "Guided Boat Tour",
    title: "Backwater Cruise",
    description: "Explore the serene Panshet backwaters ecosystem",
    image: "/images/gallery/gallery-1.jpg",
    alt: "Serene Panshet backwaters and hillside view at Jalashay Resort",
  },
  {
    id: "historic-temples",
    eyebrow: "Cultural Heritage",
    title: "Mahadeva Temple",
    description: "Ancient architecture and local traditions",
    image: "/images/hero/IMG_0439.jpg",
    alt: "Lakeside stone temple overlooking the water at Jalashay Resort, Panshet",
  },
  {
    id: "nature-trails",
    eyebrow: "Guided Hikes",
    title: "Nature Trails",
    description: "Discover local flora and hidden viewpoints",
    image: "/images/pools/beyond-trails.webp",
    alt: "Aerial view of green resort lawns and waterfront nature trails at Jalashay Resort",
  },
];

export default function PoolsSection() {
  return (
    <section
      id="pools"
      className="section-space bg-[var(--color-ivory)]"
    >
      <div className="editorial-container">
        {/* Header Row matching reference layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <span className="eyebrow mb-3">Explore</span>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-charcoal)]">
              Beyond the{" "}
              <em className="italic font-normal text-[var(--color-gold)]">
                resort.
              </em>
            </h2>
          </div>

          <div className="md:col-span-6 md:pl-8">
            <p className="max-w-lg text-[0.95rem] md:text-[1rem] leading-[1.78] font-light text-[var(--color-charcoal-soft)]">
              Jalashay is surrounded by rich cultural heritage and pristine
              natural landscapes. Embark on curated excursions to historic
              temples, navigate the serene backwaters, or hike through lush
              forest trails.
            </p>
          </div>
        </div>

        {/* 3 Portrait Cards with Bottom Gradient Overlay */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {beyondItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.1,
                ease: LUXURY_EASE,
              }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--color-sand)]"
            >
              <Link href="/gallery" className="block h-full w-full">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Dark bottom scrim for crisp white typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
                  <span className="block text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[var(--color-gold-light)]">
                    {item.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-[clamp(1.75rem,2.4vw,2.2rem)] leading-tight font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-white/85">
                    {item.description}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
