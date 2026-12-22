"use client";

import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { useBookingModal } from "@/context/BookingModalContext";
import dayOutingImg from "@/assets/sliderImage/slider-4.webp";

const inclusions = [
  "Breakfast",
  "Lunch",
  "High Tea",
  "Swimming Pool",
  "Cycles",
  "Indoor & Outdoor Games",
];

const addOns = [
  { label: "Dinner", price: "₹750 / guest" },
  { label: "Room (up to 6 hrs)", price: "₹5,000" },
];

export function DayPackage({ embedded = false }: { embedded?: boolean }) {
  const { openBookingModal } = useBookingModal();

  return (
    <section
      id="day-package"
      className={
        embedded
          ? "mt-20 pt-16 border-t border-border/60"
          : "py-28 px-6 lg:px-10 bg-background border-t border-border/30"
      }
    >
      <div className={embedded ? "grid lg:grid-cols-12 gap-12 items-center" : "max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"}>
        {/* Visual Card */}
        <div className="lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border border-border/40">
          <Image
            src={dayOutingImg}
            alt="Jalashay Resort Poolside Day Package"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--gold)]">
              Lakeside Day Outing
            </p>
            <p className="font-display text-2xl mt-1">
              A full day of calm, cuisine &amp; recreation.
            </p>
          </div>
        </div>

        {/* Details & Pricing */}
        <div className="lg:col-span-7">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[color:var(--gold)]">
            — Day Package
          </p>
          <h2 className="font-display text-5xl md:text-6xl mt-4 leading-tight text-balance">
            Spend the day by the <em>lake.</em>
          </h2>
          <p className="mt-5 text-muted-foreground font-light leading-relaxed max-w-xl">
            Experience Jalashay without an overnight stay — complete with lakeside dining, pool
            access, cycling trails, and recreational games.
          </p>

          {/* Pricing Cards */}
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[color:var(--gold)] font-medium">
                Vegetarian
              </p>
              <div className="mt-2 text-3xl font-semibold text-foreground">
                ₹1,800{" "}
                <span className="text-xs font-light text-muted-foreground">/ guest + GST</span>
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[color:var(--gold)] font-medium">
                Non-Vegetarian
              </p>
              <div className="mt-2 text-3xl font-semibold text-foreground">
                ₹2,000{" "}
                <span className="text-xs font-light text-muted-foreground">/ guest + GST</span>
              </div>
            </div>
          </div>

          {/* Inclusions & Add-ons */}
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            <div className="rounded-2xl bg-secondary/40 border border-border/50 p-6">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground mb-4">
                Package Includes
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground font-light">
                {inclusions.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[color:var(--gold)] shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-secondary/40 border border-border/50 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground mb-4">
                  Optional Add-ons
                </h3>
                <ul className="space-y-3 text-sm">
                  {addOns.map((addon) => (
                    <li
                      key={addon.label}
                      className="flex items-center justify-between gap-3 pb-3 border-b border-border/40 last:border-b-0 last:pb-0"
                    >
                      <span className="flex items-center gap-2 text-foreground/90 font-light">
                        <Plus className="w-3.5 h-3.5 text-[color:var(--gold)] shrink-0" />
                        {addon.label}
                      </span>
                      <span className="font-medium text-foreground whitespace-nowrap">
                        {addon.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[11px] text-muted-foreground mt-4">
                * Add-ons are subject to availability and GST as applicable.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => openBookingModal("Day Package")}
              className="btn-gold hover:[&]:btn-gold-hover text-xs uppercase tracking-[0.2em] px-8 py-3.5 cursor-pointer"
            >
              Book Day Package
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
