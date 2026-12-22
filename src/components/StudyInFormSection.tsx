"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface StudyInFormSectionProps {
  onOpenCommission?: () => void;
}

export function StudyInFormSection({ onOpenCommission }: StudyInFormSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);

  // Section 1 card refs
  const darkCard1Ref = useRef<HTMLDivElement>(null);
  const dayPhotoCardRef = useRef<HTMLDivElement>(null);
  const dayImageRef = useRef<HTMLDivElement>(null);

  // Section 2 card refs (Placed below Section 1)
  const eveningPhotoCardRef = useRef<HTMLDivElement>(null);
  const eveningImageRef = useRef<HTMLDivElement>(null);
  const whiteCard2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Section 1 Entrance reveal
      if (darkCard1Ref.current && dayPhotoCardRef.current) {
        gsap.fromTo(
          [darkCard1Ref.current, dayPhotoCardRef.current],
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: section1Ref.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 2. Section 2 (Below): Evening image SLIDES UP inside frame as Section 2 enters
      if (eveningImageRef.current && section2Ref.current) {
        gsap.fromTo(
          eveningImageRef.current,
          { y: "20%", scale: 1.08 },
          {
            y: "0%",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section2Ref.current,
              start: "top bottom",
              end: "top 15%",
              scrub: 0.8,
            },
          }
        );
      }

      // 3. Section 2 (Below): White Card on the right rises smoothly into place
      if (whiteCard2Ref.current && section2Ref.current) {
        gsap.fromTo(
          whiteCard2Ref.current,
          { y: 60, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section2Ref.current,
              start: "top 80%",
              end: "top 35%",
              scrub: 0.6,
            },
          }
        );
      }

      // 4. Subtle parallax on Section 1 Day photo as you scroll towards Section 2
      if (dayImageRef.current && section1Ref.current) {
        gsap.to(dayImageRef.current, {
          y: "10%",
          ease: "none",
          scrollTrigger: {
            trigger: section1Ref.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, containerRef);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  const scrollToSection = (targetSection: 1 | 2) => {
    const targetEl = targetSection === 1 ? section1Ref.current : section2Ref.current;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      ref={containerRef}
      id="study-in-form"
      className="relative w-full bg-[#ece7df] text-[#1c1d1b] select-none overflow-visible"
    >
      {/* ========================================================================= */}
      {/* SECTION 1: SLIDE 01 (Left: Dark Text Card, Right: Day Colonnade Photo) */}
      {/* ========================================================================= */}
      <section
        ref={section1Ref}
        id="study-in-form-01"
        className="relative w-full min-h-screen flex flex-col justify-between p-4 sm:p-6 lg:p-8 border-b border-[#1c1d1b]/10"
      >
        {/* Top Header */}
        {/* 2-Card Row: Left Dark Card & Right Day Photo */}
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 my-4 sm:my-6 max-w-7xl mx-auto items-stretch">
          {/* Left Card: Dark Charcoal (#1c1d1b) */}
          <div
            ref={darkCard1Ref}
            className="bg-[#1c1d1b] text-white rounded-[32px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[460px] lg:min-h-[74vh]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/15 pointer-events-none" />

            {/* Headline */}
            <div className="relative z-10 pt-2 sm:pt-4">
              <h2 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-sans font-normal tracking-[-0.035em] text-white leading-[1.06]">
                A study in
                <br />
                form, light
                <br />
                and proportion.
              </h2>
            </div>

            {/* Bottom Row */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-8">
              {/* Circular Indicators */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => scrollToSection(1)}
                  className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs border-2 border-white text-white bg-white/10 font-bold scale-105 shadow-md cursor-pointer transition-all"
                  aria-label="Current slide 01"
                >
                  01
                </button>
                <button
                  onClick={() => scrollToSection(2)}
                  className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs border border-white/30 text-white/60 hover:text-white hover:border-white/60 cursor-pointer transition-all"
                  aria-label="Scroll to next slide 02 below"
                >
                  02
                </button>
              </div>

              {/* Description */}
              <div className="max-w-[320px]">
                <p className="text-xs sm:text-[13px] font-light text-white/80 leading-relaxed">
                  A residence shaped around natural light, considered proportions, and the quiet
                  relationship between architecture and living.
                </p>
              </div>
            </div>
          </div>

          {/* Right Card: Day Colonnade Photo */}
          <div
            ref={dayPhotoCardRef}
            className="relative rounded-[32px] sm:rounded-[36px] overflow-hidden bg-neutral-900 shadow-2xl min-h-[460px] lg:min-h-[74vh] border border-black/10 group"
          >
            <div ref={dayImageRef} className="relative w-full h-full min-h-[460px] lg:min-h-full">
              <Image
                src="/images/study-in-form-colonnade.jpg"
                alt="A study in form, light and proportion - Travertine Colonnade in golden hour"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 pointer-events-none" />

              <div className="absolute bottom-5 sm:bottom-6 right-5 sm:right-6 z-10 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 text-[10px] font-mono tracking-widest uppercase text-white/90 pointer-events-none">
                TRAVERTINE COLONNADE · GOLDEN HOUR
              </div>
            </div>
          </div>
        </div>

        {/* Bottom subtle indicator */}
        <div className="relative z-30 max-w-7xl mx-auto w-full pb-1 sm:pb-2 px-2 sm:px-4 flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-[#1c1d1b]/40 pointer-events-none">
          <span>01 / ARCHITECTURE & LIGHT</span>
          <span>JALASHAY RESORT · 2026</span>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: SLIDE 02 (Placed BELOW Section 1: Left=Evening Image, Right=White Text) */}
      {/* ========================================================================= */}
      <section
        ref={section2Ref}
        id="study-in-form-02"
        className="relative w-full min-h-screen flex flex-col justify-between p-4 sm:p-6 lg:p-8"
      >
        {/* 2-Card Row: Left Evening Image (Slides Up!) & Right White Text Card */}
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 my-4 sm:my-6 max-w-7xl mx-auto items-stretch">
          {/* Left Card: Evening Villa Photo (Slides Up on Scroll!) */}
          <div
            ref={eveningPhotoCardRef}
            className="relative rounded-[32px] sm:rounded-[36px] overflow-hidden bg-neutral-900 shadow-2xl min-h-[460px] lg:min-h-[74vh] border border-black/10 group"
          >
            <div
              ref={eveningImageRef}
              className="relative w-full h-full min-h-[460px] lg:min-h-full will-change-transform"
            >
              <Image
                src="/images/study-in-form-evening.jpg"
                alt="Rooms that hold the evening light - Twilight villa with warm illumination"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

              <div className="absolute bottom-5 sm:bottom-6 right-5 sm:right-6 z-10 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 text-[10px] font-mono tracking-widest uppercase text-white/90 pointer-events-none">
                EVENING LIGHT · VILLA FACADE
              </div>
            </div>
          </div>

          {/* Right Card: Crisp White Card (#ffffff) */}
          <div
            ref={whiteCard2Ref}
            className="bg-white text-[#1c1d1b] rounded-[32px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[460px] lg:min-h-[74vh] border border-black/10"
          >
            {/* Headline */}
            <div className="relative z-10 pt-2 sm:pt-4">
              <h2 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-sans font-normal tracking-[-0.035em] text-[#1c1d1b] leading-[1.06]">
                Rooms that
                <br />
                hold the
                <br />
                evening light.
              </h2>
            </div>

            {/* Bottom Row */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-8">
              {/* Circular Indicators */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => scrollToSection(1)}
                  className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs border border-[#1c1d1b]/25 text-[#1c1d1b]/60 hover:text-[#1c1d1b] hover:border-[#1c1d1b]/60 cursor-pointer transition-all"
                  aria-label="Scroll back up to slide 01"
                >
                  01
                </button>
                <button
                  onClick={() => scrollToSection(2)}
                  className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs border-2 border-[#1c1d1b] text-[#1c1d1b] bg-black/5 font-bold scale-105 shadow-md cursor-pointer transition-all"
                  aria-label="Current slide 02"
                >
                  02
                </button>
              </div>

              {/* Description */}
              <div className="max-w-[320px]">
                <p className="text-xs sm:text-[13px] font-light text-[#1c1d1b]/80 leading-relaxed">
                  Deep windows and honest materials let each day end slowly, with warm light settling
                  into every room.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom subtle indicator */}
        <div className="relative z-30 max-w-7xl mx-auto w-full pb-1 sm:pb-2 px-2 sm:px-4 flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-[#1c1d1b]/40 pointer-events-none">
          <span>02 / EVENING LIGHT & REFLECTION</span>
          <span>JALASHAY RESORT · 2026</span>
        </div>
      </section>
    </div>
  );
}
