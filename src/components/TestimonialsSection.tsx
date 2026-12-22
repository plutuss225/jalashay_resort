"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Users, Heart } from "lucide-react";

interface Testimonial {
  id: string;
  quote: string;
  guest: string;
  city: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "“A perfect getaway!” The ambience, food and service at Jalashay Resort were simply outstanding.",
    guest: "Rohan Deshmukh",
    city: "Pune",
    avatar: "/images/resort/jal-vihar-suite.jpg",
  },
  {
    id: "t2",
    quote:
      "“Beautiful location and very relaxing environment. A must-visit for family and friends!”",
    guest: "Sneha Patil",
    city: "Mumbai",
    avatar: "/images/og/WhatsApp Image 2026-12-21 at 20.05.56.jpeg",
  },
  {
    id: "t3",
    quote:
      "“Our family had an amazing time at Jalashay Resort. The hospitality was top-notch!”",
    guest: "Amit Kulkarni",
    city: "Pune",
    avatar: "/images/resort/jal-niwas-family.jpg",
  },
  {
    id: "t4",
    quote:
      "“We hosted our lakeside wedding here and every single guest was mesmerized by the sunset mandap.”",
    guest: "Meera & Aarav Joshi",
    city: "Nashik",
    avatar: "/images/wedding/WhatsApp Image 2026-12-21 at 20.15.17.jpeg",
  },
];

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const visibleTestimonials = [
    TESTIMONIALS[startIndex % TESTIMONIALS.length],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(startIndex + 2) % TESTIMONIALS.length],
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-[#faf8f4] text-[#141715] py-20 sm:py-28 px-4 sm:px-10 lg:px-16"
    >
      {/* Softly Blurred Resort Pool Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/og/WhatsApp Image 2026-12-21 at 20.05.24.jpeg"
          alt="Jalashay Resort Poolside Backdrop"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75 blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f4] via-[#faf8f4]/20 to-[#faf8f4]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="flex items-center justify-center gap-3 text-[11px] font-mono uppercase tracking-[0.28em] text-[#8a7552]">
            <span className="h-px w-8 bg-[#c8a272]/60" />
            <span>GUEST REVIEWS</span>
            <span className="h-px w-8 bg-[#c8a272]/60" />
          </div>
          <h2
            className="mt-2 text-4xl sm:text-5xl md:text-6xl font-light text-[#162822] tracking-tight"
            style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
          >
            What Our Guests Say
          </h2>
          <p className="mt-3 text-xs sm:text-sm font-light text-neutral-700">
            Memories made, experiences cherished — hear it from our happy guests.
          </p>
          <div className="mt-3 mx-auto h-0.5 w-16 rounded-full bg-gradient-to-r from-transparent via-[#c8a272] to-transparent" />
        </div>

        {/* 3-Card Carousel with Left/Right Arrows */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative flex items-center"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous reviews"
            className="hidden md:flex absolute -left-5 lg:-left-7 z-20 h-10 w-10 rounded-full bg-white/95 hover:bg-white text-neutral-700 shadow-lg border border-black/5 items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {visibleTestimonials.map((item, idx) => (
              <article
                key={item.id}
                className={`relative flex-col justify-between rounded-2xl bg-white/95 backdrop-blur-md p-6 sm:p-7 shadow-[0_14px_35px_rgba(0,0,0,0.08)] border border-white ${
                  idx > 0 ? "hidden md:flex" : "flex"
                }`}
              >
                {/* Top Row: Avatar + Quote + Decorative Quote Mark */}
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 shrink-0 rounded-full overflow-hidden border-2 border-[#e6decb] shadow-sm">
                    <Image
                      src={item.avatar}
                      alt={item.guest}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 pt-1">
                    <span className="block text-right text-2xl leading-none font-serif text-[#d8c49e] select-none">
                      &ldquo;
                    </span>
                    <p className="text-xs sm:text-sm font-light text-neutral-700 leading-relaxed">
                      {item.quote}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Stars + Divider + Name & City */}
                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center gap-1 text-[#e5a93b] mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="h-px w-full bg-[#eee7d8] mb-3" />
                  <p className="text-sm font-semibold text-[#162822]">{item.guest}</p>
                  <p className="text-[11px] text-neutral-500">{item.city}</p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next reviews"
            className="hidden md:flex absolute -right-5 lg:-right-7 z-20 h-10 w-10 rounded-full bg-white/95 hover:bg-white text-neutral-700 shadow-lg border border-black/5 items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Slider Controls */}
        <div className="mt-5 flex md:hidden items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review"
            className="h-9 w-9 rounded-full bg-white/95 text-neutral-700 shadow-md border border-black/5 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setStartIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  startIndex === i ? "w-5 bg-[#162822]" : "w-1.5 bg-[#162822]/25"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review"
            className="h-9 w-9 rounded-full bg-white/95 text-neutral-700 shadow-md border border-black/5 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom Floating Stats Pill */}
        <div className="mt-10 sm:mt-12 mx-auto max-w-3xl rounded-2xl sm:rounded-full bg-[#faf8f4]/95 backdrop-blur-md px-6 sm:px-10 py-4 shadow-[0_12px_35px_rgba(0,0,0,0.08)] border border-[#e6decb]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 items-center text-center sm:text-left">
            <div className="flex items-center justify-center gap-3 sm:border-r border-[#e6decb] sm:pr-6">
              <Users className="h-6 w-6 text-[#9c7b43] shrink-0" />
              <div>
                <p className="text-lg font-semibold text-[#162822] leading-tight">1000+</p>
                <p className="text-xs text-neutral-600">Happy Guests</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 sm:border-r border-[#e6decb] sm:px-6">
              <Star className="h-6 w-6 text-[#9c7b43] shrink-0" />
              <div>
                <p className="text-lg font-semibold text-[#162822] leading-tight">4.8/5</p>
                <p className="text-xs text-neutral-600">Guest Rating</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 sm:pl-6">
              <Heart className="h-6 w-6 text-[#9c7b43] shrink-0" />
              <div>
                <p className="text-lg font-semibold text-[#162822] leading-tight">100%</p>
                <p className="text-xs text-neutral-600">Memorable Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
