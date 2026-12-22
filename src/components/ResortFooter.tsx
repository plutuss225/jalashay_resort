"use client";

import React from "react";
import Image from "next/image";

export function ResortFooter() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0a0c0b] text-[#f4f1ea] pt-20 sm:pt-24 pb-8 px-6 sm:px-12 lg:px-16">
      {/* Dark Atmospheric Resort Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/og/WhatsApp Image 2026-12-21 at 20.07.40.jpeg"
          alt="Jalashay Resort Evening Backdrop"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c0b]/85 via-[#0a0c0b]/35 to-[#0a0c0b]/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Centered CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.1]">
            Discover Places You&apos;ll
            <br />
            Never Want to Leave
          </h2>
          <p className="mt-4 text-xs sm:text-sm font-light text-white/65 max-w-lg mx-auto leading-relaxed">
            Your next great stay is waiting. Explore lakeside cottages, curated
            experiences, and unhurried hospitality at Jalashay Resort.
          </p>
          <div className="mt-7">
            <a
              href="#hero"
              className="inline-block rounded-full bg-[#d9822b] hover:bg-[#c47220] px-7 py-2.5 text-xs font-medium text-neutral-950 transition-colors shadow-lg"
            >
              Plan Your Stay
            </a>
          </div>
        </div>

        {/* Middle Info & Social Links */}
        <div className="mt-16 sm:mt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-8 text-xs text-white/70">
          <div className="space-y-1 leading-relaxed">
            <p className="font-semibold text-white">Jalashay Resort</p>
            <p>Lakeside Peninsula, Maharashtra, India</p>
            <p>
              Email:{" "}
              <a
                href="mailto:thejalashayresort@gmail.com"
                className="hover:text-white transition-colors"
              >
                thejalashayresort@gmail.com
              </a>
            </p>
            <p>
              Phone:{" "}
              <a
                href="tel:+917378818818"
                className="hover:text-white transition-colors"
              >
                +91 737 881 8818
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/75">
            <a
              href="https://www.facebook.com/people/Jalashay-Resort/61578448988796/?rdid=oNaznBWEbRkVib8H&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F196Yxy8Zqd%2F"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/jalashayexperiences?igsh=Y2t5ZmF3azJ6Nmpx"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="mt-8 sm:mt-10 select-none overflow-x-clip pb-3 text-center">
          <span className="block font-sans text-[18vw] sm:text-[15vw] lg:text-[13vw] font-bold tracking-tight leading-[1.05] text-white/90">
            Jalashay
          </span>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/55">
          <p>© 2026 Jalashay Resort. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#hero" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#hero" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="#hero" className="hover:text-white transition-colors">
              Legal Disclaimer
            </a>
            <a href="#hero" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
