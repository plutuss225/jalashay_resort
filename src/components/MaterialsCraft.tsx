"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MATERIAL_ITEMS } from "@/data/stillformData";
import { MaterialItem } from "@/types";
import { Sparkles, Shield, Leaf, Check } from "lucide-react";

export function MaterialsCraft() {
  const [activeMaterial, setActiveMaterial] = useState<MaterialItem>(MATERIAL_ITEMS[0]);

  return (
    <section id="materials" className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
            04 // MATERIALITY & HONESTY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-light tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            Raw, Honest & Enduring,
            <br />
            <span className="italic">Materiality without compromise</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 font-light">
            We reject synthetic composites and disposable finishes. Every surface is chosen for how
            it smells, how it touches the hand, and how it weathers gracefully over a century.
          </p>
        </div>

        {/* Eco Badge */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/5 dark:border-white/5 text-xs font-mono">
          <Leaf className="w-4 h-4 text-emerald-600" />
          <span>CARBON-NEGATIVE TIMBER MATRICES</span>
        </div>
      </div>

      {/* Materials Visual Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Macro Visual Display (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl group bg-neutral-950">
            <Image
              src={activeMaterial.image}
              alt={activeMaterial.name}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

            {/* Floating Top Badge */}
            <div className="absolute top-6 left-6 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-mono uppercase tracking-widest border border-white/10">
                PROVENANCE: {activeMaterial.origin}
              </span>
            </div>

            {/* Bottom Info Overlay */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-300 block">
                {activeMaterial.grade}
              </span>
              <h3 className="text-2xl sm:text-3xl font-light">{activeMaterial.name}</h3>
              <p className="text-xs text-white/80 max-w-lg font-light leading-relaxed">
                {activeMaterial.description}
              </p>

              {/* Tactile Points */}
              <div className="flex flex-wrap gap-2 pt-2">
                {activeMaterial.tactileProperties.map((prop, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-mono text-white/90 bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1"
                  >
                    <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                    {prop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Material Selection Cards (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {MATERIAL_ITEMS.map((item) => {
            const isSelected = activeMaterial.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setActiveMaterial(item)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white shadow-xl scale-[1.01]"
                    : "bg-neutral-100/70 dark:bg-neutral-900/70 text-neutral-800 dark:text-neutral-200 border-black/10 dark:border-white/10 hover:border-black/30"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-normal tracking-tight">{item.name}</h4>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-amber-600 text-white"
                        : "bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    {item.origin}
                  </span>
                </div>

                <p
                  className={`text-xs font-light line-clamp-2 mb-3 ${
                    isSelected ? "text-neutral-300 dark:text-neutral-600" : "text-neutral-500"
                  }`}
                >
                  {item.description}
                </p>

                <div
                  className={`pt-2 border-t flex items-center justify-between text-[11px] font-mono ${
                    isSelected
                      ? "border-white/10 dark:border-black/10 text-neutral-300 dark:text-neutral-700"
                      : "border-black/5 dark:border-white/5 text-neutral-400"
                  }`}
                >
                  <span>{item.thermalScore}</span>
                  <span className="flex items-center gap-1 font-medium text-emerald-500 dark:text-emerald-700">
                    <Check className="w-3 h-3" />
                    {item.sustainability}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

