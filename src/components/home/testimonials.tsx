"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const items = [
    {
      q: "We hosted our wedding of 180 guests at Jalashay. The lakeside lawn backdrop during sunset was magical. The rooms were luxurious and the team went above and beyond.",
      n: "Aarav & Meera",
      t: "Lakeside Wedding",
    },
    {
      q: "A stunning retreat. The serene pool, the mango orchard (aamrai), and the delicious local menu made our weekend getaway unforgettable.",
      n: "Vikram Malhotra",
      t: "Weekend Getaway",
    },
    {
      q: "Outstanding hospitality and modern amenities. The peaceful lakeside location is perfect for deep-focus workshops and team bonding. Highly recommended!",
      n: "Priya Sharma",
      t: "Corporate Retreat",
    },
  ];
  return (
    <section className="py-28 px-6 lg:px-10 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[color:var(--gold)]">
            — Guest Voices
          </p>
          <h2 className="font-display text-5xl md:text-6xl mt-4">
            Stories from our <em>guests.</em>
          </h2>
        </div>
        {/* Mobile Card Slider */}
        <div className="md:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {items.map((it) => (
                <div key={it.n} className="w-full shrink-0 px-1">
                  <blockquote className="p-8 bg-card rounded-2xl border border-border/60 h-full flex flex-col justify-between">
                    <div>
                      <div className="font-display text-6xl text-[color:var(--gold)] leading-none">&ldquo;</div>
                      <p className="mt-4 font-light leading-relaxed text-foreground/85 italic">{it.q}</p>
                    </div>
                    <footer className="mt-8 pt-6 border-t border-border">
                      <p className="font-display text-xl">{it.n}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
                        {it.t}
                      </p>
                    </footer>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + items.length) % items.length)}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="flex items-center gap-2">
              {items.map((it, idx) => (
                <button
                  key={it.n}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === active ? "w-6 bg-[color:var(--gold)]" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % items.length)}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-8">
          {items.map((it) => (
            <blockquote
              key={it.n}
              className="p-8 bg-card rounded-2xl border border-border/60"
            >
              <div className="font-display text-6xl text-[color:var(--gold)] leading-none">"</div>
              <p className="mt-4 font-light leading-relaxed text-foreground/85 italic">{it.q}</p>
              <footer className="mt-8 pt-6 border-t border-border">
                <p className="font-display text-xl">{it.n}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
                  {it.t}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
