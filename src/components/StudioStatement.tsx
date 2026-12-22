"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Sparkles } from "lucide-react";

export function StudioStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        subtextRef.current,
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-24 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#ece7df] text-[#141715] border-t border-black/10 select-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Monospace Studio Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-black/10 text-[10px] font-mono tracking-widest uppercase mb-10 text-neutral-500 bg-white/50 backdrop-blur-sm">
          <Compass className="w-3 h-3 text-[#c8a272]" />
          <span>JALASHAY RESORT // PHILOSOPHY & MANIFESTO</span>
        </div>

        {/* Central Core Manifesto Headline */}
        <p
          ref={textRef}
          className="text-3xl sm:text-5xl lg:text-6xl font-editorial font-light tracking-tight text-[#171816] leading-[1.2] max-w-4xl"
          style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
        >
          &ldquo;We create residences where architecture, light, and material
          come together to shape a <span className="italic">quieter</span> way of living.&rdquo;
        </p>

        {/* Editorial Body Statement */}
        <p
          ref={subtextRef}
          className="mt-8 sm:mt-10 text-sm sm:text-base text-neutral-600 font-light max-w-2xl leading-relaxed"
        >
          Founded on the principle that the spaces we inhabit directly influence the cadence of our thoughts.
          We distill living environments to their quietest essentials—eliminating acoustic distraction,
          celebrating natural circadian daylight, and crafting timber volumes that weather with quiet dignity over generations.
        </p>

        {/* Technical Principles Datum Line */}
        <div className="mt-16 pt-10 border-t border-black/10 w-full grid grid-cols-2 md:grid-cols-4 gap-8 text-center font-mono">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block mb-1">
              ACOUSTIC BOUNDARY
            </span>
            <span className="text-xl sm:text-2xl font-light text-neutral-900 font-sans">
              Rw 49 dB
            </span>
            <span className="text-[10px] text-neutral-500 block mt-0.5">Sound Decoupling</span>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block mb-1">
              ENVELOPE EFFICIENCY
            </span>
            <span className="text-xl sm:text-2xl font-light text-neutral-900 font-sans">
              0.09 W/m²K
            </span>
            <span className="text-[10px] text-neutral-500 block mt-0.5">Passivhaus Certified</span>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block mb-1">
              STRUCTURAL CORE
            </span>
            <span className="text-xl sm:text-2xl font-light text-neutral-900 font-sans">
              100% Austrian CLT
            </span>
            <span className="text-[10px] text-neutral-500 block mt-0.5">PEFC Alpine Spruce</span>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block mb-1">
              SITE ASSEMBLY
            </span>
            <span className="text-xl sm:text-2xl font-light text-neutral-900 font-sans">
              48 Hours
            </span>
            <span className="text-[10px] text-neutral-500 block mt-0.5">Zero Soil Compaction</span>
          </div>
        </div>
      </div>
    </section>
  );
}

