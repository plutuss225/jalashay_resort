"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { offers } from "@/data/experiences";
import { LUXURY_EASE } from "@/lib/animations";
import { useBooking } from "@/components/common/BookingContext";

export default function OffersSection() {
  const { openBooking } = useBooking();
  return (
    <section
      id="offers"
      className="section-space bg-[var(--color-sand-light)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Day Package & Policies"
            title="Packages & Booking Terms"
            description="Plan a day outing at Panshet, add our full meal plan, and review our transparent payment, check-in/out, pet, and no-refund rescheduling policies."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {offers.map((offer, idx) => {
            return (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.1,
                  ease: LUXURY_EASE,
                }}
                className="group flex flex-col bg-[var(--color-white)] border border-[var(--color-border)] overflow-hidden transition-shadow duration-500 hover:shadow-[0_24px_55px_rgba(36,36,33,0.08)]"
              >
                <div className="image-zoom-frame relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-sand)]">
                  <Image
                    src={offer.image}
                    alt={offer.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--color-charcoal)]/85 px-3 py-1 text-[0.6rem] uppercase tracking-[0.22em] text-white backdrop-blur-sm">
                    {offer.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <span className="text-[0.66rem] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                    {offer.subtitle}
                  </span>
                  <h3 className="mt-2 font-display text-2xl md:text-[1.7rem] text-[var(--color-charcoal)]">
                    {offer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.78] font-light text-[var(--color-charcoal-soft)]">
                    {offer.description}
                  </p>
                  <p className="mt-5 border-l-2 border-[var(--color-gold)]/55 pl-3 text-xs leading-relaxed text-[var(--color-muted)]">
                    {offer.privilege}
                  </p>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => openBooking(offer.title)}
                      className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[var(--color-charcoal)] hover:text-[var(--color-gold-dark)] transition-colors cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
