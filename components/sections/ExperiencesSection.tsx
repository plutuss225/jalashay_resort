"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { dailySchedule, experiences } from "@/data/experiences";
import { LUXURY_EASE } from "@/lib/animations";
import { smoothScrollTo } from "@/lib/utils";

export default function ExperiencesSection() {
  return (
    <section
      id="experiences"
      className="section-space bg-[var(--color-ivory)]"
    >
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Daily Rhythm at Panshet"
          title="Activities & Daily Schedule"
          description="Both Saturday live music and open-air cinema are now active and included in your stay. Follow our daily lakeside schedule from sunrise trek to bonfire."
          align="center"
        />

        {/* Highlight Experience Cards */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          {experiences.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.12,
                ease: LUXURY_EASE,
              }}
              className="group flex flex-col"
            >
              <div className="image-zoom-frame relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-sand)]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
              </div>

              <div className="mt-6 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.64rem] uppercase tracking-[0.22em] text-[var(--color-gold)]">
                    {item.category}
                  </span>
                  <span className="text-[0.7rem] text-[var(--color-muted)]">
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl lg:text-[1.8rem] leading-snug text-[var(--color-charcoal)] group-hover:text-[var(--color-gold-dark)] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.8] font-light text-[var(--color-charcoal-soft)]">
                  {item.description}
                </p>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => smoothScrollTo("offers")}
                    className="luxury-link text-[var(--color-charcoal)] group-hover:text-[var(--color-gold-dark)] transition-colors"
                  >
                    <span>Plan Your Day</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full Daily Schedule Grid (from updated Jalashay Guest Guide PDF) */}
        <div className="mt-16 border border-[var(--color-border)] bg-[var(--color-sand-light)] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-center">
            <h3 className="font-display text-2xl sm:text-3xl text-[var(--color-charcoal)]">
              Updated Daily Schedule
            </h3>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-gold-dark)]">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
              All Timings Are Active
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {dailySchedule.map((row) => (
              <div
                key={row.activity}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)]/70 pb-3"
              >
                <div>
                  <span className="block text-sm font-medium text-[var(--color-charcoal)]">
                    {row.activity}
                  </span>
                  <span className="block text-xs text-[var(--color-muted)]">
                    {row.note}
                  </span>
                </div>
                <span className="shrink-0 font-display text-base sm:text-lg text-[var(--color-gold-dark)]">
                  {row.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
