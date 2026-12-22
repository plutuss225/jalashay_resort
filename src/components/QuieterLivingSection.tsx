"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { COTTAGES } from "@/data/cottages";

interface QuieterLivingProps {
  onOpenCommission?: () => void;
}

export function QuieterLivingSection({ onOpenCommission }: QuieterLivingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const fullscreenCaptionRef = useRef<HTMLDivElement>(null);
  const bottomIndicatorRef = useRef<HTMLDivElement>(null);
  const cloudTransitionRef = useRef<HTMLDivElement>(null);

  // About Section & Inline Badge Docking Refs
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const badgePlaceholderRef = useRef<HTMLSpanElement>(null);
  const cardControlsRef = useRef<HTMLDivElement>(null);
  const mobileCottagesRef = useRef<HTMLDivElement>(null);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Side cards and title have NO entrance animation — they sit statically in place on arrival!
      //
      // =========================================================================
      // DYNAMIC COORDINATE HELPERS FOR MAIN IMAGE
      // =========================================================================
      // 1. Initial State: Main image sits perfectly at the centre of the screen
      const getCenterCardInitial = () => {
        if (typeof window === "undefined") {
          return { width: 740, height: 416, x: 350, y: 242 };
        }
        const w = Math.min(740, window.innerWidth * 0.88);
        const h = Math.min(416, window.innerHeight * 0.50);
        return {
          width: w,
          height: h,
          x: (window.innerWidth - w) / 2,
          y: (window.innerHeight - h) / 2,
        };
      };

      // 2. Target State: Dock right at the starting of the title of the next section
      const getBadgeTarget = () => {
        if (typeof window === "undefined" || !badgePlaceholderRef.current || !pinWrapperRef.current) {
          return { x: 260, y: 240, width: 215, height: 120 };
        }
        const badgeRect = badgePlaceholderRef.current.getBoundingClientRect();
        const wrapperRect = pinWrapperRef.current.getBoundingClientRect();

        return {
          x: badgeRect.left - wrapperRect.left,
          y: badgeRect.top - wrapperRect.top,
          width: badgeRect.width,
          height: badgeRect.height,
        };
      };

      // Initialize card position at centre
      gsap.set(centerCardRef.current, {
        x: () => getCenterCardInitial().x,
        y: () => getCenterCardInitial().y,
        width: () => `${getCenterCardInitial().width}px`,
        height: () => `${getCenterCardInitial().height}px`,
        borderRadius: "24px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)",
      });

      // =========================================================================
      // SEQUENTIAL PINNED SCROLL ANIMATION
      // =========================================================================
      // 1. FIRST (Scroll 0.00 -> 0.18): Side cards retreat outward ("go back") and fade out.
      // 2. THEN (Scroll 0.18 -> 0.44): Center card expands to take the WHOLE SCREEN!
      // 3. FULLSCREEN (Scroll 0.40 -> 0.54): Fullscreen immersion caption reveals.
      // 4. ABOUT SECTION & SCALE DOWN (Scroll 0.56 -> 0.88): Next section reveals,
      //    and the fullscreen center card SCALES DOWN and docks at the STARTING of the TITLE!
      if (pinWrapperRef.current && centerCardRef.current) {
        const pinTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapperRef.current,
            start: "top top",
            end: "+=160%",          // Scroll distance for fullscreen + location pins reveal
            pin: true,              // Pins in place
            scrub: true,            // Direct 1:1 scroll tracking (zero time lag!)
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // ---------------------------------------------------------------------
        // STAGE 1 (Scroll 0 -> 0.18): SIDE CARDS GO BACK
        // ---------------------------------------------------------------------
        pinTimeline.to(
          ".card-from-left",
          {
            x: -450,
            opacity: 0,
            scale: 0.75,
            ease: "none",
            duration: 0.18,
          },
          0
        );

        pinTimeline.to(
          ".card-from-right",
          {
            x: 450,
            opacity: 0,
            scale: 0.75,
            ease: "none",
            duration: 0.18,
          },
          0
        );

        pinTimeline.to(
          ".card-from-top",
          {
            y: -280,
            opacity: 0,
            scale: 0.75,
            ease: "none",
            duration: 0.18,
          },
          0
        );

        pinTimeline.to(
          ".card-from-bottom",
          {
            y: 280,
            opacity: 0,
            scale: 0.75,
            ease: "none",
            duration: 0.18,
          },
          0
        );

        // Header row, title, and bottom indicator fade out during Stage 1
        pinTimeline.to(
          [titleRef.current, headerBarRef.current, bottomIndicatorRef.current],
          {
            opacity: 0,
            y: (i) => (i === 2 ? 20 : -30),
            ease: "none",
            duration: 0.16,
          },
          0
        );

        // ---------------------------------------------------------------------
        // STAGE 2 & 3: Desktop scales center card fullscreen + pins;
        // Mobile fades out center card and reveals 4 cottage cards!
        // ---------------------------------------------------------------------
        if (window.innerWidth < 768) {
          pinTimeline.to(
            centerCardRef.current,
            {
              opacity: 0,
              scale: 0.85,
              ease: "power1.out",
              duration: 0.22,
            },
            0.18
          );
          if (mobileCottagesRef.current) {
            pinTimeline.fromTo(
              mobileCottagesRef.current,
              { opacity: 0, y: 32 },
              { opacity: 1, y: 0, ease: "power2.out", duration: 0.26 },
              0.26
            );
          }
        } else {
          pinTimeline.fromTo(
            centerCardRef.current,
            {
              x: () => getCenterCardInitial().x,
              y: () => getCenterCardInitial().y,
              width: () => `${getCenterCardInitial().width}px`,
              height: () => `${getCenterCardInitial().height}px`,
              borderRadius: "24px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)",
            },
            {
              x: 0,
              y: 0,
              width: () => `${window.innerWidth}px`,
              height: () => `${window.innerHeight}px`,
              borderRadius: "0px",
              boxShadow: "none",
              ease: "none",
              duration: 0.26,
            },
            0.18
          );

          if (fullscreenCaptionRef.current) {
            pinTimeline.fromTo(
              fullscreenCaptionRef.current,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, ease: "power1.out", duration: 0.16 },
              0.46
            );
          }
        }

        // ---------------------------------------------------------------------
        // STAGE 4: Hold fullscreen image & location pins visible (no scale-down or hide)
        // ---------------------------------------------------------------------
      }

      // =========================================================================
      // TOP CLOUD TRANSITION: Parting alpine mist as section arrives
      // =========================================================================
      if (cloudTransitionRef.current) {
        gsap.to(".section2-cloud-left", {
          x: -240,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 95%",
            end: "top 35%",
            scrub: true,
          },
        });

        gsap.to(".section2-cloud-right", {
          x: 240,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 95%",
            end: "top 35%",
            scrub: true,
          },
        });

        gsap.to(".section2-cloud-center", {
          y: -120,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            end: "top 30%",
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

  return (
    <section
      ref={containerRef}
      id="quieter-living"
      className="relative z-40 w-full bg-[#ece7df] text-[#1c1d1b] overflow-visible select-none"
    >
      {/* Pinned Wrapper Container */}
      <div
        ref={pinWrapperRef}
        className="relative w-full h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden"
      >
        {/* Mobile-Only 4 Cottages Grid (Reveals after center image hides on scroll) */}
        <div
          ref={mobileCottagesRef}
          className="md:hidden absolute inset-0 z-40 flex flex-col justify-center px-4 py-10 opacity-0 pointer-events-auto"
        >
          <div className="text-center mb-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#7c6c4e]">
              JALASHAY RESORT // COTTAGES
            </span>
            <h3
              className="mt-1 text-2xl font-light text-[#1c1d1b]"
              style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
            >
              Our Lakeside Cottages
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {COTTAGES.map((cottage) => (
              <Link
                key={cottage.slug}
                href={`/cottages/${cottage.slug}`}
                className="overflow-hidden rounded-xl bg-white border border-[#e6decb] shadow-md"
              >
                <div className="relative h-28 w-full">
                  <Image
                    src={cottage.image}
                    alt={`${cottage.name} ${cottage.category}`}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-2.5">
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-[#7c6c4e] truncate">
                    {cottage.category}
                  </span>
                  <p className="text-xs font-semibold text-[#1c1d1b] truncate">
                    {cottage.name}
                  </p>
                  <p className="text-[10px] font-mono text-[#1e3528] mt-0.5">
                    From {cottage.sunThuPrice}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        {/* Top Cloud Mist Atmospheric Bridge - High-Intensity Photorealistic Clouds */}
        <div
          ref={cloudTransitionRef}
          className="absolute top-0 left-0 right-0 h-56 sm:h-72 lg:h-88 pointer-events-none overflow-hidden z-25"
        >
          {/* Hidden SVG Cloud Filter */}
          <svg className="absolute w-0 h-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <defs>
              <filter id="section2CloudFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.016 0.024" numOctaves="4" seed="22" result="sec2Noise" />
                <feDisplacementMap in="SourceGraphic" in2="sec2Noise" scale="65" xChannelSelector="R" yChannelSelector="G" result="sec2Displaced" />
                <feGaussianBlur in="sec2Displaced" stdDeviation="4" result="sec2Soft" />
              </filter>
            </defs>
          </svg>

          {/* Left Parting Cloud Cluster */}
          <div className="section2-cloud-left absolute -top-16 -left-28 w-[600px] sm:w-[850px] lg:w-[1100px] h-[320px] will-change-transform">
            <svg viewBox="0 0 1100 320" fill="none" className="w-full h-full filter drop-shadow-xl">
              <g filter="url(#section2CloudFilter)">
                <circle cx="280" cy="140" r="150" fill="#ffffff" fillOpacity="0.96" />
                <circle cx="480" cy="110" r="160" fill="#ffffff" fillOpacity="0.94" />
                <circle cx="680" cy="150" r="140" fill="#ffffff" fillOpacity="0.92" />
                <circle cx="360" cy="60" r="130" fill="#ffffff" fillOpacity="0.98" />
                <circle cx="560" cy="50" r="120" fill="#ffffff" fillOpacity="0.95" />
                <path d="M 0,320 Q 200,160 500,150 Q 800,90 1000,240 L 1100,320 Z" fill="#ffffff" fillOpacity="0.9" />
              </g>
            </svg>
          </div>

          {/* Right Parting Cloud Cluster */}
          <div className="section2-cloud-right absolute -top-16 -right-28 w-[600px] sm:w-[850px] lg:w-[1100px] h-[320px] will-change-transform">
            <svg viewBox="0 0 1100 320" fill="none" className="w-full h-full filter drop-shadow-xl">
              <g filter="url(#section2CloudFilter)">
                <circle cx="820" cy="140" r="150" fill="#ffffff" fillOpacity="0.96" />
                <circle cx="620" cy="110" r="160" fill="#ffffff" fillOpacity="0.94" />
                <circle cx="420" cy="150" r="140" fill="#ffffff" fillOpacity="0.92" />
                <circle cx="740" cy="60" r="130" fill="#ffffff" fillOpacity="0.98" />
                <circle cx="540" cy="50" r="120" fill="#ffffff" fillOpacity="0.95" />
                <path d="M 1100,320 Q 900,160 600,150 Q 300,90 100,240 L 0,320 Z" fill="#ffffff" fillOpacity="0.9" />
              </g>
            </svg>
          </div>

          {/* Center Dissolving Fog Wisp */}
          <div className="section2-cloud-center absolute -top-12 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1200px] lg:w-[1500px] h-[260px] bg-gradient-to-b from-white/90 via-white/50 to-transparent blur-3xl will-change-transform" />
        </div>

        {/* Top Header Row Matching Stillform Screenshot */}
        <div
          ref={headerBarRef}
          className="relative z-30 max-w-7xl mx-auto w-full pt-8 sm:pt-10 px-6 sm:px-10 lg:px-14"
        >
          <div className="flex items-start justify-between">
          </div>

          {/* Headline "A quieter way to live" - Dedicated space, never obscured */}
          <div className="mt-4 lg:mt-0 lg:absolute lg:top-7 lg:left-[26%] xl:left-[28%] text-center lg:text-left pointer-events-auto">
            <h2
              ref={titleRef}
              className="text-3xl sm:text-5xl lg:text-[54px] font-editorial font-light tracking-tight text-[#1c1d1b] leading-[1.08]"
              style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
            >
              A quieter way to
              <br />
              <span className="italic">live</span>
            </h2>
          </div>
        </div>

        {/* Floating Architectural Collage Area (Full-Bleed Viewport Container) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          {/* Centered bounding frame for surrounding floating cards */}
          <div className="relative max-w-7xl mx-auto w-full h-full">
            {/* Left Side 1: Top-Left (White Villa & Lawn, tilts -2deg) */}
            <div
              className="card-from-left pointer-events-auto absolute top-[110px] sm:top-[125px] lg:top-[120px] left-2 lg:left-4 xl:left-6 w-[125px] sm:w-[200px] lg:w-[290px] xl:w-[320px] aspect-[4/3] block will-change-transform z-10"
            >
              <div
                onClick={() => setSelectedImage("/images/og/WhatsApp Image 2026-12-21 at 20.07.04.jpeg")}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-black/10 cursor-pointer transform -rotate-2 hover:rotate-0 transition-transform duration-500 group bg-neutral-900"
              >
                <Image
                  src="/images/og/WhatsApp Image 2026-12-21 at 20.07.04.jpeg"
                  alt="Mango Canopy Cottage & Garden Greenery"
                  fill
                  sizes="(max-width: 1024px) 260px, 320px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>

            {/* Left Side 2: Bottom-Left (Living lounge interior, tilts +2.5deg) */}
            <div
              className="card-from-left pointer-events-auto absolute bottom-[85px] lg:bottom-[75px] left-3 lg:left-6 xl:left-8 w-[240px] lg:w-[275px] xl:w-[305px] aspect-[16/10] block will-change-transform z-10"
            >
              <div
                onClick={() => setSelectedImage("/images/og/WhatsApp Image 2026-12-21 at 20.05.56.jpeg")}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-black/10 cursor-pointer transform rotate-[2.5deg] hover:rotate-0 transition-transform duration-500 group bg-neutral-900"
              >
                <Image
                  src="/images/og/WhatsApp Image 2026-12-21 at 20.05.56.jpeg"
                  alt="Minimalist Living Lounge"
                  fill
                  sizes="(max-width: 1024px) 240px, 305px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>

            {/* Top Side: Center-Top (Earthy stucco patio, tilts -3deg) */}
            <div
              className="card-from-top pointer-events-auto absolute top-[16px] lg:top-[20px] left-[54%] lg:left-[53%] xl:left-[52%] w-[210px] lg:w-[245px] xl:w-[270px] aspect-[16/10] hidden lg:block will-change-transform z-20"
            >
              <div
                onClick={() => setSelectedImage("/images/og/WhatsApp Image 2026-12-21 at 20.06.09.jpeg")}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-black/10 cursor-pointer transform -rotate-[3deg] hover:rotate-0 transition-transform duration-500 group bg-neutral-900"
              >
                <Image
                  src="/images/og/WhatsApp Image 2026-12-21 at 20.06.09.jpeg"
                  alt="Earthy Stucco Pavilion Patio"
                  fill
                  sizes="(max-width: 1024px) 210px, 270px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>

            {/* Bottom Side: Center-Bottom (Solid oak dining room with sunlight, tilts -1.5deg) */}
            <div
              className="card-from-bottom pointer-events-auto absolute bottom-[35px] lg:bottom-[40px] left-[22%] lg:left-[24%] xl:left-[25%] w-[260px] lg:w-[295px] xl:w-[325px] aspect-[16/10] hidden lg:block will-change-transform z-20"
            >
              <div
                onClick={() => setSelectedImage("/images/og/WhatsApp Image 2026-12-21 at 20.06.20.jpeg")}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-black/10 cursor-pointer transform -rotate-[1.5deg] hover:rotate-0 transition-transform duration-500 group bg-neutral-900"
              >
                <Image
                  src="/images/og/WhatsApp Image 2026-12-21 at 20.06.20.jpeg"
                  alt="Solid Timber Dining & Morning Light"
                  fill
                  sizes="(max-width: 1024px) 260px, 325px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>

            {/* Right Side 1: Top-Right (Aerial sunset villa looking down, tilts +3deg) */}
            <div
              className="card-from-right pointer-events-auto absolute top-[105px] lg:top-[110px] right-2 lg:right-6 xl:right-8 w-[270px] lg:w-[315px] xl:w-[345px] aspect-[16/9] block will-change-transform z-10"
            >
              <div
                onClick={() => setSelectedImage("/images/og/WhatsApp Image 2026-12-21 at 20.06.34.jpeg")}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-black/10 cursor-pointer transform rotate-[3deg] hover:rotate-0 transition-transform duration-500 group bg-neutral-900"
              >
                <Image
                  src="/images/og/WhatsApp Image 2026-12-21 at 20.06.34.jpeg"
                  alt="Aerial Sunset Villa Ridge"
                  fill
                  sizes="(max-width: 1024px) 270px, 345px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>

            {/* Right Side 2: Bottom-Right (Night/Dusk illuminated stone colonnade, tilts -2deg) */}
            <div
              className="card-from-right pointer-events-auto absolute bottom-[85px] lg:bottom-[75px] right-3 lg:right-6 xl:right-8 w-[280px] lg:w-[330px] xl:w-[360px] aspect-[16/9] block will-change-transform z-10"
            >
              <div
                onClick={() => setSelectedImage("/images/og/WhatsApp Image 2026-12-21 at 20.06.49.jpeg")}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-black/10 cursor-pointer transform -rotate-[2deg] hover:rotate-0 transition-transform duration-500 group bg-neutral-900"
              >
                <Image
                  src="/images/og/WhatsApp Image 2026-12-21 at 20.06.49.jpeg"
                  alt="Illuminated Evening Colonnade & Terrace"
                  fill
                  sizes="(max-width: 1024px) 280px, 360px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>
          </div>

          {/* Mobile-only Text Above & Below Scaled Center Image */}
          <div className="md:hidden pointer-events-none absolute inset-x-0 top-[11vh] z-20 px-6 text-center">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#7c6c4e]">
              JALASHAY RESORT // AERIAL SANCTUARY
            </span>
            <h3
              className="mt-1 text-2xl font-light text-[#1c1d1b]"
              style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
            >
              Explore Our Cottages
            </h3>
          </div>
          <div className="md:hidden pointer-events-none absolute inset-x-0 bottom-[10vh] z-20 px-6 text-center">
            <p className="text-xs font-light text-neutral-600 leading-relaxed max-w-xs mx-auto">
              Tap any cottage pin on the map above to preview Jal Vihar, Jal Niwas, and Jal Vatika.
            </p>
          </div>

          {/* ========================================================= */}
          {/* CENTER CARD: STICKS AT CENTER & EXPANDS TO FULLSCREEN */}
          {/* ========================================================= */}
          <div
            ref={centerCardRef}
            onClick={() => setSelectedImage("/images/resort/center-aerial.jpg")}
            className="absolute top-0 left-0 z-30 overflow-hidden shadow-2xl bg-neutral-950 pointer-events-auto border border-black/15 will-change-[width,height,border-radius,transform] group/card cursor-pointer"
            style={{
              width: "min(740px, 88vw)",
              height: "min(416px, 50vh)",
              transform: "translate(calc((100vw - min(740px, 88vw)) / 2), calc((100vh - min(416px, 50vh)) / 2))",
              borderRadius: "24px",
            }}
          >
            <div className="absolute inset-0">
              <Image
                src="/images/resort/center-aerial.jpg"
                alt="Jalashay Resort Aerial Lakeside Sanctuary"
                fill
                sizes="100vw"
                priority
                className="object-cover object-center brightness-125 contrast-105"
              />
              {/* Soft Subtle Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15 pointer-events-none" />
            </div>

            {/* Resort Location Pins (Reveal when image expands fullscreen) */}
            <div
              ref={fullscreenCaptionRef}
              className="absolute inset-0 z-20 pointer-events-none opacity-0"
            >
              {/* Pin 1: Jal Vihar (Suite Cottage) */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage("/images/resort/jal-vihar-suite.jpg");
                }}
                className="group/pin pointer-events-auto cursor-pointer absolute left-[35%] top-[48%] -translate-x-1/2 -translate-y-full flex flex-col items-center"
              >
                <div className="pointer-events-none group-hover/pin:pointer-events-auto mb-2.5 w-48 sm:w-56 overflow-hidden rounded-xl border border-white/30 bg-black/75 backdrop-blur-md shadow-2xl opacity-0 translate-y-2 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100 transition-all duration-300">
                  <div className="relative h-28 sm:h-32 w-full">
                    <Image
                      src="/images/resort/jal-vihar-suite.jpg"
                      unoptimized
                      alt="Jal Vihar Suite Cottage"
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2 flex justify-end">
                    <Link
                      href="/cottages/jal-vihar"
                      onClick={(e) => e.stopPropagation()}
                      className="block text-center w-full py-1.5 rounded-lg bg-white text-neutral-950 text-[10px] font-mono font-semibold uppercase tracking-widest hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/25 text-white text-[10px] sm:text-xs font-mono tracking-wider uppercase shadow-lg whitespace-nowrap group-hover/pin:bg-black/75 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>Jal Vihar (Suite Cottage)</span>
                </div>
                <div className="w-px h-8 sm:h-12 bg-white/80" />
                <span className="w-2 h-2 rounded-full bg-white ring-4 ring-white/30" />
              </div>

              {/* Pin 2: Jal Niwas (Family Cottage) */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage("/images/resort/jal-niwas-family.jpg");
                }}
                className="group/pin pointer-events-auto cursor-pointer absolute left-[58%] top-[50%] -translate-x-1/2 -translate-y-full flex flex-col items-center"
              >
                <div className="pointer-events-none group-hover/pin:pointer-events-auto mb-2.5 w-48 sm:w-56 overflow-hidden rounded-xl border border-white/30 bg-black/75 backdrop-blur-md shadow-2xl opacity-0 translate-y-2 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100 transition-all duration-300">
                  <div className="relative h-28 sm:h-32 w-full">
                    <Image
                      src="/images/resort/jal-niwas-family.jpg"
                      unoptimized
                      alt="Jal Niwas Family Cottage"
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2 flex justify-end">
                    <Link
                      href="/cottages/jal-niwas"
                      onClick={(e) => e.stopPropagation()}
                      className="block text-center w-full py-1.5 rounded-lg bg-white text-neutral-950 text-[10px] font-mono font-semibold uppercase tracking-widest hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/25 text-white text-[10px] sm:text-xs font-mono tracking-wider uppercase shadow-lg whitespace-nowrap group-hover/pin:bg-black/75 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>Jal Niwas (Family Cottage)</span>
                </div>
                <div className="w-px h-8 sm:h-12 bg-white/80" />
                <span className="w-2 h-2 rounded-full bg-white ring-4 ring-white/30" />
              </div>

              {/* Pin 3: Jal Kunj (Couple Cottage) */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage("/images/resort/jal-kunj-couple.jpg");
                }}
                className="group/pin pointer-events-auto cursor-pointer absolute left-[66%] top-[55%] -translate-x-1/2 -translate-y-full flex flex-col items-center"
              >
                <div className="pointer-events-none group-hover/pin:pointer-events-auto mb-2.5 w-48 sm:w-56 overflow-hidden rounded-xl border border-white/30 bg-black/75 backdrop-blur-md shadow-2xl opacity-0 translate-y-2 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100 transition-all duration-300">
                  <div className="relative h-28 sm:h-32 w-full">
                    <Image
                      src="/images/resort/jal-kunj-couple.jpg"
                      unoptimized
                      alt="Jal Kunj Couple Cottage"
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2 flex justify-end">
                    <Link
                      href="/cottages/jal-kunj"
                      onClick={(e) => e.stopPropagation()}
                      className="block text-center w-full py-1.5 rounded-lg bg-white text-neutral-950 text-[10px] font-mono font-semibold uppercase tracking-widest hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/25 text-white text-[10px] sm:text-xs font-mono tracking-wider uppercase shadow-lg whitespace-nowrap group-hover/pin:bg-black/75 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>Jal Kunj (Couple Cottage)</span>
                </div>
                <div className="w-px h-8 sm:h-12 bg-white/80" />
                <span className="w-2 h-2 rounded-full bg-white ring-4 ring-white/30" />
              </div>

              {/* Pin 4: Jal Vatika (Duplex Cottage) */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage("/images/resort/jal-vatika-duplex.jpg");
                }}
                className="group/pin pointer-events-auto cursor-pointer absolute left-[84%] top-[55%] -translate-x-1/2 -translate-y-full flex flex-col items-center"
              >
                <div className="pointer-events-none group-hover/pin:pointer-events-auto mb-2.5 w-48 sm:w-56 overflow-hidden rounded-xl border border-white/30 bg-black/75 backdrop-blur-md shadow-2xl opacity-0 translate-y-2 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100 transition-all duration-300">
                  <div className="relative h-28 sm:h-32 w-full">
                    <Image
                      src="/images/resort/jal-vatika-duplex.jpg"
                      unoptimized
                      alt="Jal Vatika Duplex Cottage"
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2 flex justify-end">
                    <Link
                      href="/cottages/jal-vatika"
                      onClick={(e) => e.stopPropagation()}
                      className="block text-center w-full py-1.5 rounded-lg bg-white text-neutral-950 text-[10px] font-mono font-semibold uppercase tracking-widest hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/25 text-white text-[10px] sm:text-xs font-mono tracking-wider uppercase shadow-lg whitespace-nowrap group-hover/pin:bg-black/75 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>Jal Vatika (Duplex Cottage)</span>
                </div>
                <div className="w-px h-8 sm:h-12 bg-white/80" />
                <span className="w-2 h-2 rounded-full bg-white ring-4 ring-white/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom subtle indicator line */}
        <div
          ref={bottomIndicatorRef}
          className="relative z-20 max-w-7xl mx-auto w-full flex items-center justify-between text-[11px] font-mono text-neutral-500 pb-8 px-4 sm:px-8 lg:px-14 border-t border-black/5 transition-opacity"
        >
          <span>02 // SPATIAL IMMERSION</span>
          <span className="hidden sm:inline">SCROLL TO EXPAND RESIDENCE FULLSCREEN ↓</span>
          <span>4 SELECTED PERSPECTIVES</span>
        </div>

        {/* ========================================================= */}
        {/* ABOUT SECTION VIEW: DOCKS THE SCALED-DOWN CENTER CARD */}
        {/* ========================================================= */}
        <div
          ref={aboutSectionRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-0 flex flex-col justify-between pt-8 sm:pt-10 pb-8 sm:pb-12 px-6 sm:px-10 lg:px-14 z-20 overflow-hidden bg-[#ece7df]"
        >
          {/* Main About Manifesto Layout Matching Screenshot */}
          <div className="w-full max-w-7xl mx-auto my-auto py-2 sm:py-4 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left Column: ABOUT */}
            <div className="md:col-span-2 lg:col-span-2 pt-2 sm:pt-3">
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] uppercase text-[#1c1d1b]/70 font-semibold block">
                ABOUT
              </span>
            </div>

            {/* Right Column: Headline, Divider, and Description */}
            <div className="md:col-span-10 lg:col-span-10 max-w-5xl">
              {/* Main Headline with Embedded Inline Placeholder */}
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px] font-sans font-normal tracking-[-0.035em] leading-[1.08] text-[#1c1d1b]">
                {/* Invisible badge placeholder that reserves the exact inline space for the docked card! */}
                <span
                  ref={badgePlaceholderRef}
                  className="inline-block align-middle mr-3 sm:mr-4 lg:mr-5 w-[140px] sm:w-[185px] lg:w-[215px] aspect-[18/10] rounded-xl sm:rounded-2xl shrink-0 opacity-0 pointer-events-none select-none"
                  aria-hidden="true"
                />
                <span>We create residences where architecture, light, and material come together to shape a quieter way of living.</span>
              </h2>

              {/* Horizontal Divider Line */}
              <div className="border-t border-[#1c1d1b]/20 my-6 sm:my-8 lg:my-10 w-full" />

              {/* Secondary Descriptive Paragraph */}
              <p className="text-sm sm:text-base font-light text-[#1c1d1b]/80 max-w-lg leading-relaxed">
                JALASHAY RESORT is a contemporary residential experience shaped around considered spaces, natural light, honest materials, and the feeling of living within them.
              </p>

              {/* Technical Principles Datum Line */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#1c1d1b]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 font-mono text-[#1c1d1b]">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1c1d1b]/50 block mb-1">
                    ACOUSTIC BOUNDARY
                  </span>
                  <span className="text-lg sm:text-xl font-light font-sans text-[#1c1d1b]">
                    Rw 49 dB
                  </span>
                  <span className="text-[10px] text-[#1c1d1b]/60 block mt-0.5">Sound Decoupled</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1c1d1b]/50 block mb-1">
                    ENVELOPE EFFICIENCY
                  </span>
                  <span className="text-lg sm:text-xl font-light font-sans text-[#1c1d1b]">
                    0.09 W/m²K
                  </span>
                  <span className="text-[10px] text-[#1c1d1b]/60 block mt-0.5">Passivhaus Standard</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1c1d1b]/50 block mb-1">
                    STRUCTURAL CORE
                  </span>
                  <span className="text-lg sm:text-xl font-light font-sans text-[#1c1d1b]">
                    100% Austrian CLT
                  </span>
                  <span className="text-[10px] text-[#1c1d1b]/60 block mt-0.5">PEFC Alpine Timber</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1c1d1b]/50 block mb-1">
                    SITE ASSEMBLY
                  </span>
                  <span className="text-lg sm:text-xl font-light font-sans text-[#1c1d1b]">
                    48 Hours
                  </span>
                  <span className="text-[10px] text-[#1c1d1b]/60 block mt-0.5">Zero Soil Impact</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Datum Line */}
          <div className="w-full max-w-7xl mx-auto flex items-center justify-between text-[11px] font-mono text-[#1c1d1b]/40 pt-2">
            <span>03 // STUDIO MANIFESTO</span>
            <span className="hidden sm:inline">SWITZERLAND · 2026</span>
          </div>
        </div>
      </div>

      {/* Expanded Modal Lightbox Viewer */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10 bg-black/85 backdrop-blur-md animate-[fadeIn_0.3s_ease]">
          <div className="relative w-full max-w-5xl max-h-[90vh] aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors backdrop-blur-md"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <Image
              src={selectedImage}
              alt="Expanded Architectural Perspective"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      )}

      {/* Slide-out Fullscreen Minimalist Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#121413]/95 backdrop-blur-xl text-[#f4f2ee] p-8 sm:p-16 flex flex-col justify-between animate-[fadeIn_0.3s_ease]">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <span className="text-sm font-mono tracking-[0.25em] uppercase text-[#c8a272]">
              JALASHAY RESORT // INDEX
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-[#f4f2ee]" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 sm:gap-8 my-auto max-w-2xl">
            {[
              { label: "FEATURED RESIDENCES", href: "#spaces", num: "01" },
              { label: "MAKE IT YOURS EXPLORER", href: "#explorer", num: "02" },
              { label: "14-WEEK METHODOLOGY", href: "#process", num: "03" },
              { label: "MATERIALITY & CRAFT", href: "#materials", num: "04" },
              { label: "FIELD NOTES ON SILENCE", href: "#journal", num: "05" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-white/10 pb-4 text-2xl sm:text-4xl font-editorial font-light hover:text-[#c8a272] transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono text-white/40 group-hover:text-[#c8a272]">
                  {item.num}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-white/60">
            <div>
              <span>HEADQUARTERS: BRIG-GLIS, SWITZERLAND</span>
            </div>
            {onOpenCommission && (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommission();
                }}
                className="py-2.5 px-6 rounded-full bg-white text-neutral-950 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#c8a272] hover:text-white transition-colors"
              >
                REQUEST COMMISSION
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
