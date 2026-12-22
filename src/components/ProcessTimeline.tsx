"use client";

import React, { useEffect, useRef } from "react";
import { PROCESS_STAGES } from "@/data/stillformData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Clock, ShieldCheck, Cpu, Mountain, Key } from "lucide-react";

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".process-step-card");

      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Mountain className="w-5 h-5 text-amber-600" />;
      case 1:
        return <Cpu className="w-5 h-5 text-amber-600" />;
      case 2:
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 3:
        return <Key className="w-5 h-5 text-amber-600" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10"
    >
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
          03 // METHODOLOGY & RIGOR
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-light tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          The 14-Week Journey,
          <br />
          <span className="italic">From LiDAR to Handover</span>
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 font-light">
          From 3D LiDAR topography scans to Passivhaus Blower-Door airtightness certification.
          A seamless off-site process with zero construction chaos on your land.
        </p>
      </div>

      {/* Process Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STAGES.map((stage, i) => (
          <div
            key={stage.step}
            className="process-step-card flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/70 border border-black/10 dark:border-white/10 relative group hover:border-black/30 dark:hover:border-white/30 transition-all duration-300"
          >
            {/* Top Step Number & Icon */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10 mb-6">
                <span className="text-2xl font-light font-mono text-neutral-400 group-hover:text-amber-700 transition-colors">
                  {stage.step}
                </span>
                <div className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 shadow-sm border border-black/5 dark:border-white/5">
                  {getStepIcon(i)}
                </div>
              </div>

              {/* Title & Duration */}
              <div className="mb-4">
                <span className="text-[10px] font-mono tracking-widest uppercase text-amber-700 dark:text-amber-400 block mb-1">
                  {stage.duration}
                </span>
                <h3 className="text-lg font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
                  {stage.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mb-6">
                {stage.description}
              </p>
            </div>

            {/* Deliverables & Precision Metrics */}
            <div className="pt-4 border-t border-black/5 dark:border-white/5 space-y-3">
              <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 block">
                DELIVERABLES
              </span>
              <div className="space-y-1.5">
                {stage.deliverables.map((deliv, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-[11px] text-neutral-700 dark:text-neutral-300">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>

              {/* Technical Metric Pill */}
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-neutral-500 bg-white/60 dark:bg-black/30 p-2 rounded-lg border border-black/5 dark:border-white/5">
                <span>{stage.metrics[0].label}:</span>
                <span className="font-semibold text-neutral-900 dark:text-white">
                  {stage.metrics[0].value}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

