"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { AmbientAudio } from "./AmbientAudio";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const progress = Math.min(1, Math.max(0, (currentY - 120) / 140));
      setScrollProgress(progress);

      if (currentY <= 10) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current + 4) {
        // Scrolling down -> hide navbar
        setIsVisible(false);
      } else if (currentY < lastScrollY.current - 4) {
        // Scrolling up -> display navbar
        setIsVisible(true);
      }
      lastScrollY.current = currentY;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isScrolled = scrollProgress > 0.1;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-12 lg:px-16 py-5 sm:py-6 flex items-center justify-between transition-all duration-300 ${
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        } ${
          isScrolled || !isHome
            ? "bg-black/20 backdrop-blur-xl border-b border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/resort/primary-logo.png"
              alt="Jalashay Resort Logo"
              width={56}
              height={56}
              className="sm:hidden h-12 w-12 object-contain drop-shadow"
            />
            <span className="hidden sm:inline-block text-sm sm:text-base font-normal tracking-[0.25em] uppercase text-[#f4f1ea] font-sans">
              JALASHAY <span className="text-[#f4f1ea]/70">/</span> RESORT
            </span>
          </Link>
        </div>

        {/* Center Scrolled Navbar Logo (Desktop/Tablet) */}
        <Link
          href="/"
          style={{
            opacity: isHome ? scrollProgress : 1,
            transform: `translateX(-50%) scale(${isHome ? 0.65 + scrollProgress * 0.35 : 1})`,
            pointerEvents: isHome && scrollProgress <= 0.2 ? "none" : "auto",
          }}
          className="hidden sm:flex absolute left-1/2 items-center gap-2 transition-none will-change-transform"
        >
          <Image
            src="/images/resort/primary-logo.png"
            alt="Jalashay Resort Logo"
            width={56}
            height={56}
            className="h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow"
          />
        </Link>

        {/* Right Menu & Sound Control */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="group flex items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.2em] uppercase text-[#c8a272] hover:text-[#e4be8c] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <span className="font-semibold">MENU</span>
            <span className="text-sm font-mono tracking-tighter opacity-80 group-hover:scale-110 transition-transform">
              ::
            </span>
          </button>
        </div>
      </header>

      {/* Slide-out Fullscreen Minimalist Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#121413]/95 backdrop-blur-xl text-[#f4f1ea] p-8 sm:p-16 flex flex-col justify-between animate-[fadeIn_0.3s_ease]">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <span className="text-sm font-mono tracking-[0.25em] uppercase text-[#c8a272]">
              JALASHAY RESORT // INDEX
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-[#f4f1ea]" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 sm:gap-7 my-auto max-w-2xl">
            {[
              { label: "HOME", href: "/#hero", num: "01" },
              { label: "COTTAGES & RATES", href: "/cottages", num: "02" },
              { label: "EXPERIENCES & WEDDINGS", href: "/#quieter-living", num: "03" },
              { label: "REELS & MOMENTS", href: "/#vertical-videos", num: "04" },
              { label: "PHOTO & VIDEO GALLERY", href: "/gallery", num: "05" },
              { label: "GUEST REVIEWS", href: "/#testimonials", num: "06" },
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
            <a
              href="#hero"
              onClick={() => setMenuOpen(false)}
              className="py-2.5 px-6 rounded-full bg-white text-neutral-950 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#c8a272] hover:text-white transition-colors text-center"
            >
              RESERVE A VILLA
            </a>
          </div>
        </div>
      )}
    </>
  );
}
