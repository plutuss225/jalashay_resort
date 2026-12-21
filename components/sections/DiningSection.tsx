"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { diningVenues } from "@/data/dining";
import { smoothScrollTo } from "@/lib/utils";

import "swiper/css";
import "swiper/css/pagination";

const emptySubscribe = () => () => { };

export default function DiningSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  return (
    <section
      id="dining"
      className="section-space bg-[var(--color-ivory)] overflow-hidden"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Seasonal Buffet Dining"
            title="Dining & Meal Plans"
            description="Stay + Breakfast (8:30 – 10:00 AM) is included with every cottage. Upgrade to our Full Meal Plan (Lunch + High Tea + Dinner) at ₹1,500 veg / ₹1,650 non-veg per guest (+ GST)."
          />

          <div className="hidden items-center gap-3 md:flex md:self-auto">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous dining venue"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-charcoal)] transition-all hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next dining venue"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-charcoal)] transition-all hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="relative mt-10 md:mt-14">
          {isClient && (
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex aspect-[4/3] w-full items-center justify-between px-2.5 md:hidden">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous dining venue"
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/90 text-[var(--color-charcoal)] shadow-md backdrop-blur-sm transition-all active:scale-95 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next dining venue"
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/90 text-[var(--color-charcoal)] shadow-md backdrop-blur-sm transition-all active:scale-95 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          )}
          {isClient ? (
            <Swiper
              modules={[Navigation, Pagination]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 1.5, spaceBetween: 24 },
                1024: { slidesPerView: 2.35, spaceBetween: 32 },
                1440: { slidesPerView: 2.6, spaceBetween: 36 },
              }}
              className="editorial-swiper"
            >
              {diningVenues.map((venue) => (
                <SwiperSlide key={venue.id} className="h-auto">
                  <article className="group flex h-full flex-col">
                    <div className="image-zoom-frame relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-sand)]">
                      <Image
                        src={venue.image}
                        alt={venue.alt}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 60vw, 38vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-5 flex flex-1 flex-col">
                      <span className="text-[0.64rem] uppercase tracking-[0.22em] text-[var(--color-gold)]">
                        {venue.cuisine}
                      </span>
                      <h3 className="mt-2 font-display text-2xl md:text-[1.75rem] text-[var(--color-charcoal)] group-hover:text-[var(--color-gold-dark)] transition-colors">
                        {venue.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.75] font-light text-[var(--color-charcoal-soft)]">
                        {venue.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-muted)]">
                        <span>{venue.setting}</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[var(--color-gold)]" strokeWidth={1.5} />
                          {venue.hours}
                        </span>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {diningVenues.slice(0, 3).map((venue) => (
                <article key={venue.id} className="flex flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-sand)]">
                    <Image
                      src={venue.image}
                      alt={venue.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 60vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-5">
                    <span className="text-[0.64rem] uppercase tracking-[0.22em] text-[var(--color-gold)]">
                      {venue.cuisine}
                    </span>
                    <h3 className="mt-2 font-display text-2xl text-[var(--color-charcoal)]">
                      {venue.name}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-start md:justify-end">
          <button
            type="button"
            onClick={() => smoothScrollTo("offers")}
            className="btn-luxury btn-luxury-dark-outline"
          >
            <span>View Day Package & Add-ons</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
