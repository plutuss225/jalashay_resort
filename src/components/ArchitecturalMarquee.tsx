"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export function ArchitecturalMarquee() {
  const tickerRef = useRef<HTMLDivElement>(null);

  const partners = [
    "PASSIVHAUS INSTITUT DARMSTADT",
    "SCHÜCO AWS 90.SI+ ENVELOPE",
    "AUSTRIAN PEFC ALPINE SPRUCE",
    "ZEHNDER COMFOAIR 70 ERV",
    "SWISS 5-AXIS CNC TIMBER JOINERY",
    "TRIPLE LOW-E ARGON GLAZING",
    "DORNBRACHT MATTE FIXTURES",
    "CRADLE TO CRADLE CERTIFIED",
    "VOLA COPENHAGEN ARCHITECTURAL",
  ];

  return (
    <section className="py-7 bg-[#e7e1d8] dark:bg-neutral-900 text-[#1c1d1b]/70 dark:text-neutral-400 border-y border-[#1c1d1b]/10 dark:border-white/10 overflow-hidden select-none transition-colors duration-500">
      <div className="flex whitespace-nowrap">
        {/* Repeating marquee tracks */}
        <div className="flex animate-[marquee_30s_linear_infinite] gap-12 text-xs font-mono tracking-widest uppercase items-center">
          {partners.map((partner, idx) => (
            <div key={`p1-${idx}`} className="flex items-center gap-12">
              <span className="hover:text-[#1c1d1b] dark:hover:text-white transition-colors cursor-default font-medium">
                {partner}
              </span>
              <span className="text-[#1c1d1b]/40 dark:text-amber-500/80 text-sm">✦</span>
            </div>
          ))}
        </div>

        <div className="flex animate-[marquee_30s_linear_infinite] gap-12 text-xs font-mono tracking-widest uppercase items-center ml-12" aria-hidden="true">
          {partners.map((partner, idx) => (
            <div key={`p2-${idx}`} className="flex items-center gap-12">
              <span className="hover:text-[#1c1d1b] dark:hover:text-white transition-colors cursor-default font-medium">
                {partner}
              </span>
              <span className="text-[#1c1d1b]/40 dark:text-amber-500/80 text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

