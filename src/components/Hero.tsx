"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Volume2, VolumeX, X, Compass, ArrowUpRight, Calendar, MapPin, ChevronDown, Users, Phone, User } from "lucide-react";
import { AmbientAudio } from "./AmbientAudio";

interface HeroProps {
  onExploreClick: () => void;
  onOpenCommission: () => void;
}

export function Hero({ onExploreClick, onOpenCommission }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const topNavRef = useRef<HTMLDivElement>(null);

  // Dedicated Foreground Scroll Exit Wrappers
  // (Separated from entrance animation targets to prevent GSAP property conflicts and guarantee reveal on scroll back up)
  const topNavWrapperRef = useRef<HTMLDivElement>(null);
  const mainDisplayWrapperRef = useRef<HTMLDivElement>(null);
  const ribbonWrapperRef = useRef<HTMLDivElement>(null);
  const captionWrapperRef = useRef<HTMLDivElement>(null);

  // Cloud & Mist Transition Refs
  const cloudsWrapperRef = useRef<HTMLDivElement>(null);
  const cloudLeftRef = useRef<HTMLDivElement>(null);
  const cloudRightRef = useRef<HTMLDivElement>(null);
  const cloudCenterRef = useRef<HTMLDivElement>(null);
  const cloudBaseRef = useRef<HTMLDivElement>(null);
  const cloudWispsRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [bgChoice, setBgChoice] = useState<"clean" | "ref">("clean");

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      // Initial cinematic entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Background subtle zoom stabilization
      tl.fromTo(
        bgImageRef.current,
        { scale: 1.08, opacity: 0.8 },
        { scale: 1.0, opacity: 1, duration: 1.8, ease: "power2.out" }
      );

      // Top nav entrance
      tl.from(
        topNavRef.current,
        {
          y: -25,
          opacity: 0,
          duration: 0.9,
        },
        "-=1.4"
      );

      // Main Headline "Space, Considered."
      tl.from(
        headlineRef.current,
        {
          y: 45,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
        },
        "-=1.0"
      );

      // Action Links below headline
      tl.from(
        actionsRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.7"
      );

      // Middle Ribbon
      tl.from(
        ribbonRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.9,
        },
        "-=0.6"
      );

      // Bottom Caption
      tl.from(
        captionRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 1.0,
        },
        "-=0.7"
      );

      // =========================================================================
      // SCROLL TO NEXT SECTION: STICK HERO BACKGROUND & ROLL IN CLOUD EFFECT
      // =========================================================================
      if (containerRef.current && bgImageRef.current) {
        // 1. Sticky Hero Background: sticks while scrolling into next section
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          pin: bgImageRef.current,
          pinSpacing: false,
          anticipatePin: 1,
        });

        // Subtle architectural parallax depth zoom as you scroll
        gsap.to(bgImageRef.current, {
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // 2. Hero typography smoothly slides & fades up on scroll down
        if (mainDisplayWrapperRef.current) {
          gsap.fromTo(
            mainDisplayWrapperRef.current,
            { y: 0, scale: 1, opacity: 1 },
            {
              y: -140,
              scale: 0.92,
              opacity: 0,
              ease: "power1.out",
              force3D: true,
              immediateRender: false,
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "top -45%",
                scrub: 0.35,
              },
            }
          );
        }

        if (ribbonWrapperRef.current) {
          gsap.fromTo(
            ribbonWrapperRef.current,
            { y: 0, opacity: 1 },
            {
              y: -120,
              opacity: 0,
              ease: "power1.out",
              force3D: true,
              immediateRender: false,
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "top -45%",
                scrub: 0.35,
              },
            }
          );
        }

        if (captionWrapperRef.current) {
          gsap.fromTo(
            captionWrapperRef.current,
            { y: 0, opacity: 1 },
            {
              y: -90,
              opacity: 0,
              ease: "power1.out",
              force3D: true,
              immediateRender: false,
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "top -40%",
                scrub: 0.35,
              },
            }
          );
        }

        if (topNavWrapperRef.current) {
          gsap.fromTo(
            topNavWrapperRef.current,
            { y: 0, opacity: 1 },
            {
              y: -50,
              opacity: 0,
              ease: "power1.out",
              force3D: true,
              immediateRender: false,
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "top -35%",
                scrub: 0.35,
              },
            }
          );
        }

        // 3. GPU-Composited Volumetric Cloud & Mist Transition (60fps on mobile & desktop)
        if (cloudsWrapperRef.current) {
          const isMobile = window.innerWidth < 768;
          const cloudTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.45,
            },
          });

          // Overall cloud layer fades in gently as user scrolls down
          cloudTl.fromTo(
            cloudsWrapperRef.current,
            { opacity: 0 },
            { opacity: 1, ease: "power1.out", duration: 0.4 },
            0.05
          );

          // Left cloud bank drifts inward and rises
          if (cloudLeftRef.current) {
            cloudTl.fromTo(
              cloudLeftRef.current,
              { y: isMobile ? 180 : 300, x: isMobile ? -40 : -90, scale: 0.92, opacity: 0 },
              {
                y: isMobile ? -60 : -160,
                x: isMobile ? 35 : 80,
                scale: isMobile ? 1.12 : 1.25,
                opacity: 0.98,
                ease: "power1.out",
                force3D: true,
                duration: 0.92,
              },
              0.05
            );
          }

          // Right cloud bank drifts inward and rises
          if (cloudRightRef.current) {
            cloudTl.fromTo(
              cloudRightRef.current,
              { y: isMobile ? 200 : 320, x: isMobile ? 40 : 90, scale: 0.92, opacity: 0 },
              {
                y: isMobile ? -70 : -180,
                x: isMobile ? -35 : -80,
                scale: isMobile ? 1.15 : 1.28,
                opacity: 0.98,
                ease: "power1.out",
                force3D: true,
                duration: 0.92,
              },
              0.05
            );
          }

          // Center cumulus cloud swells smoothly across horizon
          if (cloudCenterRef.current) {
            cloudTl.fromTo(
              cloudCenterRef.current,
              { y: isMobile ? 210 : 340, scale: 0.88, opacity: 0 },
              {
                y: isMobile ? -40 : -140,
                scale: isMobile ? 1.15 : 1.32,
                opacity: 1,
                ease: "power1.out",
                force3D: true,
                duration: 0.9,
              },
              0.08
            );
          }

          // Dense warm mist deck rises smoothly to blend seamlessly into #ece7df
          if (cloudBaseRef.current) {
            cloudTl.fromTo(
              cloudBaseRef.current,
              { y: isMobile ? 240 : 340, opacity: 0 },
              { y: 0, opacity: 1, ease: "power1.out", force3D: true, duration: 0.88 },
              0.1
            );
          }

          // Soft horizontal mist veil glides laterally
          if (cloudWispsRef.current) {
            cloudTl.fromTo(
              cloudWispsRef.current,
              { x: isMobile ? -60 : -140, opacity: 0 },
              {
                x: isMobile ? 60 : 140,
                opacity: 0.85,
                ease: "power1.out",
                force3D: true,
                duration: 0.88,
              },
              0.1
            );
          }
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [bgChoice]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100svh] min-h-[640px] select-none flex flex-col justify-between overflow-x-clip overflow-y-visible"
    >
      {/* Background Architectural Plate */}
      <div ref={bgImageRef} className="absolute inset-0 w-full h-full min-h-[100svh] z-0 will-change-transform">
        <div className="relative w-full h-full min-h-[100svh] overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src="/Website_01.mp4" type="video/mp4" />
          </video>

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/35 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 pointer-events-none" />
        </div>
      </div>

      {/* GPU-Composited Volumetric Cloud & Mist Transition Layer */}
      <div
        ref={cloudsWrapperRef}
        className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-0 will-change-[opacity]"
      >
        {/* Left Cloud Bank */}
        <div
          ref={cloudLeftRef}
          className="absolute -bottom-16 -left-[18vw] sm:-left-32 w-[115vw] sm:w-[1100px] lg:w-[1400px] h-[44vh] sm:h-[620px] pointer-events-none will-change-transform"
        >
          <img
            src="/images/cloud-transition.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="w-full h-full object-cover object-bottom opacity-95"
          />
        </div>

        {/* Right Cloud Bank */}
        <div
          ref={cloudRightRef}
          className="absolute -bottom-16 -right-[18vw] sm:-right-32 w-[115vw] sm:w-[1100px] lg:w-[1420px] h-[46vh] sm:h-[640px] pointer-events-none will-change-transform"
        >
          <img
            src="/images/cloud-transition.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="w-full h-full object-cover object-bottom -scale-x-100 opacity-95"
          />
        </div>

        {/* Center Cumulus Mist */}
        <div
          ref={cloudCenterRef}
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[150vw] sm:w-[1500px] lg:w-[2000px] h-[48vh] sm:h-[640px] pointer-events-none will-change-transform"
        >
          <img
            src="/images/cloud-transition.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="w-full h-full object-cover object-bottom opacity-90"
          />
        </div>

        {/* Soft Horizontal Mist Veil (zero blur-3xl filter cost on mobile) */}
        <div
          ref={cloudWispsRef}
          className="absolute bottom-24 sm:bottom-48 left-0 right-0 h-44 sm:h-56 pointer-events-none will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 60%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.35) 55%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Volumetric White Cloud Deck (Seamless Transition to #ece7df) */}
        <div
          ref={cloudBaseRef}
          className="absolute bottom-0 left-0 right-0 h-[82vh] sm:h-[88vh] lg:h-[94vh] pointer-events-none will-change-transform"
        >
          <img
            src="/images/cloud-transition.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="w-full h-48 sm:h-64 object-cover object-bottom"
          />
          <div className="absolute inset-0 top-24 sm:top-32 bg-gradient-to-t from-[#ece7df] from-25% via-[#fbf9f5]/95 via-65% to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Center Hero Editorial Title + Subtitle */}
      <div
        ref={mainDisplayWrapperRef}
        className="relative z-20 my-auto flex flex-col items-center justify-center text-center px-6 will-change-transform"
      >
        <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.35em] text-[#c8a272] mb-3 drop-shadow">
          Lakeside Luxury Sanctuary
        </span>
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-7xl font-light uppercase tracking-[0.2em] text-[#f4f1ea] drop-shadow-lg"
          style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
        >
          JALASHAY RESORT
        </h1>
        <p className="mt-4 max-w-xl text-xs sm:text-sm md:text-base font-light tracking-wide text-[#f4f1ea]/85 leading-relaxed drop-shadow">
          Where serene waterfront cottages, misty hills, and unhurried hospitality meet.
        </p>
      </div>

      {/* Bottom Luxury Pill Booking Bar (Desktop) & Book Now Button (Mobile) */}
      <div className="relative z-30 w-full px-4 sm:px-8 lg:px-12 pb-8 sm:pb-12">
        {/* Mobile: Book Now Button */}
        <div className="flex md:hidden justify-center">
          <button
            type="button"
            onClick={() => setBookingDialogOpen(true)}
            className="rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 active:scale-[0.98] px-10 py-3.5 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_14px_35px_rgba(0,0,0,0.28)] transition-all cursor-pointer"
          >
            Book Now
          </button>
        </div>

        {/* Desktop: Inline Pill Booking Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setBookingSubmitted(false);
            setBookingDialogOpen(true);
          }}
          className="hidden md:block mx-auto w-full max-w-5xl rounded-full bg-white/95 backdrop-blur-md p-2 shadow-[0_20px_50px_rgba(0,0,0,0.28)] border border-white/60"
        >
          <div className="grid grid-cols-[1fr_1fr_auto_auto_auto] items-center">
            {/* Check-in Date & Time */}
            <label className="flex flex-col px-5 py-1.5 border-r border-slate-200 cursor-pointer">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Check-in (Date &amp; Time)
              </span>
              <input
                type="datetime-local"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
              />
            </label>

            {/* Check-out Date & Time */}
            <label className="flex flex-col px-5 py-1.5 border-r border-slate-200 cursor-pointer">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Check-out (Date &amp; Time)
              </span>
              <input
                type="datetime-local"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
              />
            </label>

            {/* Adults */}
            <div className="flex flex-col px-5 py-1.5 border-r border-slate-200">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Adults
              </span>
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-800 mt-0.5">
                <button
                  type="button"
                  onClick={() => setAdults((p) => Math.max(1, p - 1))}
                  className="h-5 w-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                >
                  −
                </button>
                <span className="tabular-nums">{adults}</span>
                <button
                  type="button"
                  onClick={() => setAdults((p) => Math.min(12, p + 1))}
                  className="h-5 w-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="flex flex-col px-5 py-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Children
              </span>
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-800 mt-0.5">
                <button
                  type="button"
                  onClick={() => setChildren((p) => Math.max(0, p - 1))}
                  className="h-5 w-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                >
                  −
                </button>
                <span className="tabular-nums">{children}</span>
                <button
                  type="button"
                  onClick={() => setChildren((p) => Math.min(10, p + 1))}
                  className="h-5 w-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Book Now CTA */}
            <button
              type="submit"
              className="rounded-full bg-[#E87A24] hover:bg-[#d66b18] active:scale-[0.98] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all cursor-pointer"
            >
              Book Now
            </button>
          </div>
        </form>
      </div>

      {/* Booking Form Dialog (Desktop & Mobile) */}
      {bookingDialogOpen && (
        <div
          onClick={() => setBookingDialogOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-[11px] font-medium text-slate-400 block">
                  Jalashay Resort
                </span>
                <h3 className="text-xl font-bold text-slate-800">
                  Complete Your Reservation
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingDialogOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                aria-label="Close booking dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookingSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <p className="text-lg font-semibold text-emerald-700">
                  Thank you, {guestName || "Guest"}!
                </p>
                <p className="text-sm text-slate-600">
                  Your booking request for {adults} adult(s) and {children} child(ren) has been received. Our team will contact you at {guestPhone} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBookingSubmitted(false);
                    setBookingDialogOpen(false);
                  }}
                  className="mt-4 rounded-full bg-[#1e3528] px-8 py-2.5 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingSubmitted(true);
                }}
                className="flex flex-col gap-3.5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/60">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Check-in Date &amp; Time
                    </span>
                    <input
                      type="datetime-local"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/60">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Check-out Date &amp; Time
                    </span>
                    <input
                      type="datetime-local"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/60">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Adults
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value) || 1)}
                      className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/60">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Children
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value) || 0)}
                      className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex items-center gap-2.5 px-3.5 py-3 border border-slate-200 rounded-xl bg-slate-50/60">
                  <User className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </label>

                <label className="flex items-center gap-2.5 px-3.5 py-3 border border-slate-200 rounded-xl bg-slate-50/60">
                  <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-[#E87A24] hover:bg-[#d66b18] py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all cursor-pointer"
                >
                  Confirm Booking Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Slide-out Fullscreen Minimalist Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#121413]/95 backdrop-blur-xl text-[#f4f1ea] p-8 sm:p-16 flex flex-col justify-between animate-[fadeIn_0.3s_ease]">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <span className="text-sm font-mono tracking-[0.25em] uppercase text-[#c8a272]">
              JALASHAY RESORT // INDEX
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-[#f4f1ea]" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 sm:gap-8 my-auto max-w-2xl">
            {[
              { label: "WATERFRONT VILLAS", href: "#spaces", num: "01" },
              { label: "INFINITY POOLS & LAGOON", href: "#explorer", num: "02" },
              { label: "HOLISTIC SPA RITUALS", href: "#process", num: "03" },
              { label: "COASTAL DINING", href: "#materials", num: "04" },
              { label: "ISLAND EXPERIENCES", href: "#journal", num: "05" },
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
              <span>JALASHAY RESORT — COASTAL SANCTUARY</span>
            </div>
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenCommission();
              }}
              className="py-2.5 px-6 rounded-full bg-white text-neutral-950 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#c8a272] hover:text-white transition-colors"
            >
              RESERVE A VILLA
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
