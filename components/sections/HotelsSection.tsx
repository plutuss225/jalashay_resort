"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { hotels } from "@/data/hotels";
import { LUXURY_EASE } from "@/lib/animations";
import { smoothScrollTo } from "@/lib/utils";

export default function HotelsSection() {
  return (
    <section
      id="hotels"
      className="section-space bg-[var(--color-ivory)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="23 Lake-View Cottages · Capacity 80"
            title="Four Distinct Cottages"
            description="All rates include Stay + Breakfast + GST across three pricing tiers (Sun–Thu, Friday, and Saturday). Explore Jal Kunj, Jal Vatika, Jal Niwas, and Jal Vihar."
          />
          <button
            type="button"
            onClick={() => smoothScrollTo("offers")}
            className="luxury-link shrink-0 self-start md:self-auto text-[var(--color-charcoal)] hover:text-[var(--color-gold-dark)] transition-colors"
          >
            <span>Day Package & Policies</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* 2-Column Editorial Grid with 3-Tier Tariffs */}
        <div className="mt-14 md:mt-18 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {hotels.map((hotel, idx) => (
            <motion.article
              key={hotel.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.9,
                delay: (idx % 2) * 0.12,
                ease: LUXURY_EASE,
              }}
              className={`group flex flex-col ${idx % 2 === 1 ? "md:mt-10" : ""}`}
            >
              <Link
                href={hotel.href}
                className="image-zoom-frame relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-sand)] block"
              >
                <Image
                  src={hotel.image}
                  alt={hotel.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-5 top-5 bg-[var(--color-ivory)]/92 px-3.5 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-[var(--color-charcoal)] backdrop-blur-sm">
                  {hotel.highlight}
                </span>
              </Link>

              <div className="mt-6 flex flex-1 flex-col border-b border-[var(--color-border)] pb-7">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[0.66rem] uppercase tracking-[0.22em] text-[var(--color-gold)]">
                    {hotel.category} · {hotel.subtitle}
                  </span>
                  <span className="text-xs font-medium text-[var(--color-charcoal-soft)] shrink-0">
                    {hotel.occupancy}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-[clamp(1.75rem,2.6vw,2.4rem)] leading-tight text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-gold-dark)]">
                  <Link href={hotel.href}>{hotel.name}</Link>
                </h3>

                <p className="mt-3 text-[0.92rem] leading-[1.78] font-light text-[var(--color-charcoal-soft)]">
                  {hotel.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-[0.72rem] text-[var(--color-muted)]">
                    Full meal plan: ₹1,500 veg / ₹1,650 non-veg (+ GST)
                  </span>
                  <Link
                    href={hotel.href}
                    className="luxury-link text-[var(--color-charcoal)] group-hover:text-[var(--color-gold-dark)] transition-colors"
                  >
                    <span>Explore {hotel.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Policy Note Strip */}
        <div className="mt-12 flex flex-col gap-3 border border-[var(--color-border)] bg-[var(--color-sand-light)] px-6 py-5 text-xs sm:text-sm text-[var(--color-charcoal-soft)] md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[var(--color-gold)]" strokeWidth={1.5} />
            <span>
              <strong className="font-medium text-[var(--color-charcoal)]">Booking Policy:</strong>{" "}
              50% advance to confirm; balance at check-in (Check-in 2:00 PM · Check-out 11:00 AM).{" "}
              <strong className="font-medium text-[var(--color-charcoal)]">No refunds</strong> — postpone up to 6 months with prior notice.
            </span>
          </p>
          <span className="shrink-0 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--color-gold-dark)]">
            Pets Welcome · ₹500/pet
          </span>
        </div>
      </div>
    </section>
  );
}
