"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { LUXURY_EASE } from "@/lib/animations";
import { smoothScrollTo } from "@/lib/utils";
import { useScrollParallax } from "@/hooks/useScrollAnimation";
import { practicalAmenities } from "@/data/experiences";

export default function SpaSection() {
  const imageRef = useScrollParallax<HTMLDivElement>({ y: 50, scale: 1.08 });

  return (
    <section
      id="spa"
      className="relative flex min-h-[78vh] w-full items-center overflow-hidden bg-[var(--color-charcoal)] py-24 md:py-28"
    >
      {/* Full-width background with subtle scroll parallax */}
      <div ref={imageRef} className="absolute -inset-y-12 inset-x-0">
        <Image
          src="/images/hero/estate-lagoon.jpg"
          alt="Serene water and hillside panorama at Jalashay Resort, Panshet"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/68 to-black/48" />
      </div>

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <span className="eyebrow eyebrow-light mb-5">
              Practical Info & Amenities
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.08] font-light text-white">
              Everything You Need for an{" "}
              <em className="italic font-normal text-[var(--color-sand)]">
                Easy Stay
              </em>
            </h2>
            <p className="mt-5 text-[0.95rem] leading-[1.82] font-light text-white/80">
              Located along the Panshet backwaters (~1 hr from Pune / ~3 hrs
              from Mumbai). Check-in is at 2:00 PM (early check-in subject to
              availability) and check-out is at 11:00 AM.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => smoothScrollTo("offers")}
                className="btn-luxury"
              >
                <span>View Day Package & Policies</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>

          {/* Right Amenities Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {practicalAmenities.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.05,
                  ease: LUXURY_EASE,
                }}
                className="border border-white/15 bg-white/8 p-5 backdrop-blur-sm"
              >
                <div className="flex items-start gap-3">
                  <Check
                    className="h-4 w-4 shrink-0 mt-1 text-[var(--color-gold-light)]"
                    strokeWidth={1.8}
                  />
                  <div>
                    <h3 className="font-display text-xl text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75 font-light">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
