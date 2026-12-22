"use client";

import React, { useState } from "react";
import { Mountain, Trees, Compass, ShieldCheck, Check, ArrowRight, Truck, Anchor, Sparkles } from "lucide-react";

interface SiteFeasibilityProps {
  onOpenCommission: () => void;
}

export function SiteFeasibilityTool({ onOpenCommission }: SiteFeasibilityProps) {
  const [terrain, setTerrain] = useState<"coastal" | "forest" | "alpine" | "meadow">("coastal");
  const [access, setAccess] = useState<"paved" | "gravel" | "water" | "remote">("paved");
  const [climate, setClimate] = useState<"subzero" | "temperate" | "mediterranean">("subzero");

  const getFoundationRecommendation = () => {
    switch (terrain) {
      case "coastal":
        return {
          title: "Galvanized Bedrock Pin Piles",
          desc: "Torqued directly into granite outcrops. Zero blast excavation, zero concrete wash into coastal waters.",
          time: "4 Hours",
          impact: "< 1.5% terrain footprint",
        };
      case "forest":
        return {
          title: "Helical Tree-Root Preservation Piles",
          desc: "Slender steel screws driven between primary root zones. Preserves mature pine and oak canopy.",
          time: "6 Hours",
          impact: "Zero root damage",
        };
      case "alpine":
        return {
          title: "Diamond Pier High-Load Pin Foundations",
          desc: "Engineered for steep slope stability and heavy snow accumulation up to 3.8 kN/m².",
          time: "8 Hours",
          impact: "Extreme slope stabilization",
        };
      case "meadow":
        return {
          title: "Recycled Geopolymer Low-Profile Slab",
          desc: "Pre-insulated raft floating on crushed mineral stone with integrated hydronic piping.",
          time: "12 Hours",
          impact: "Passive thermal mass",
        };
    }
  };

  const getLogisticsMethod = () => {
    switch (access) {
      case "paved":
        return { method: "Standard Oversized Low-Bed Carrier", time: "Direct 24hr delivery" };
      case "gravel":
        return { method: "All-Terrain Steered Articulated Transporter", time: "4x4 low ground pressure" };
      case "water":
        return { method: "Marine Barge & Spud-Leg Floating Crane", time: "Delivered directly from sea" };
      case "remote":
        return { method: "Eurocopter AS332 Super Puma Heavy-Lift", time: "Precision modular placement" };
    }
  };

  const foundation = getFoundationRecommendation();
  const logistics = getLogisticsMethod();

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
            06 // SITE & TERRAIN CALIBRATOR
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-neutral-100">
            Land Feasibility Assessment
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 font-light">
            Every JALASHAY RESORT dwelling is engineered to touch the earth lightly. Calibrate your
            land parameters to see foundation recommendations, delivery methods, and environmental impact.
          </p>
        </div>

        <span className="text-xs font-mono text-neutral-400">
          AUTOMATED LIDAR & FOUNDATION ENGINE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Inputs (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Terrain */}
          <div className="p-6 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/70 border border-black/10 dark:border-white/10 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
              STEP 01 // TOPOGRAPHY & TERRAIN
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: "coastal", label: "Coastal Rock", sub: "Granite outcrop" },
                { id: "forest", label: "Pine Forest", sub: "Dense tree roots" },
                { id: "alpine", label: "Alpine Slope", sub: "Steep gradient" },
                { id: "meadow", label: "Level Meadow", sub: "Open grassland" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTerrain(t.id as typeof terrain)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    terrain === t.id
                      ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white shadow-md"
                      : "bg-white/50 dark:bg-neutral-800/40 text-neutral-700 dark:text-neutral-300 border-black/5 dark:border-white/5"
                  }`}
                >
                  <p className="text-xs font-medium">{t.label}</p>
                  <span className="text-[10px] opacity-60 font-mono block mt-0.5">{t.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Access Route */}
          <div className="p-6 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/70 border border-black/10 dark:border-white/10 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
              STEP 02 // ROAD & SITE ACCESS
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: "paved", label: "Paved Road", sub: "Standard access" },
                { id: "gravel", label: "Gravel Track", sub: "Narrow lane" },
                { id: "water", label: "Island / Sea", sub: "Waterfront dock" },
                { id: "remote", label: "No Road", sub: "Aerial crane only" },
              ].map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAccess(a.id as typeof access)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    access === a.id
                      ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white shadow-md"
                      : "bg-white/50 dark:bg-neutral-800/40 text-neutral-700 dark:text-neutral-300 border-black/5 dark:border-white/5"
                  }`}
                >
                  <p className="text-xs font-medium">{a.label}</p>
                  <span className="text-[10px] opacity-60 font-mono block mt-0.5">{a.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Climate Zone */}
          <div className="p-6 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/70 border border-black/10 dark:border-white/10 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
              STEP 03 // MICRO-CLIMATE ENVELOPE
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: "subzero", label: "Nordic Sub-Zero", sub: "-30°C Blizzard Rated" },
                { id: "temperate", label: "Temperate Maritime", sub: "High Humidity & Rain" },
                { id: "mediterranean", label: "Mediterranean Sun", sub: "High Solar Radiation" },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setClimate(c.id as typeof climate)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    climate === c.id
                      ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white shadow-md"
                      : "bg-white/50 dark:bg-neutral-800/40 text-neutral-700 dark:text-neutral-300 border-black/5 dark:border-white/5"
                  }`}
                >
                  <p className="text-xs font-medium">{c.label}</p>
                  <span className="text-[10px] opacity-60 font-mono block mt-0.5">{c.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Dossier (5 Columns) */}
        <div className="lg:col-span-5 p-8 rounded-2xl bg-neutral-900 text-white border border-neutral-800 shadow-2xl space-y-6">
          <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400">
                FEASIBILITY REPORT
              </span>
              <h3 className="text-2xl font-light">Site Engineering Summary</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> 100% FEASIBLE
            </span>
          </div>

          {/* Foundation Rec */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
              RECOMMENDED FOUNDATION SYSTEM
            </span>
            <h4 className="text-lg font-light text-amber-300">{foundation.title}</h4>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              {foundation.desc}
            </p>
            <div className="flex items-center gap-4 text-[11px] font-mono text-neutral-400 pt-1">
              <span>INSTALLATION: {foundation.time}</span>
              <span>•</span>
              <span className="text-emerald-400">{foundation.impact}</span>
            </div>
          </div>

          {/* Logistics Rec */}
          <div className="space-y-1.5 pt-4 border-t border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
              OPTIMAL TRANSPORT & PLACEMENT
            </span>
            <h4 className="text-base font-light text-white">{logistics.method}</h4>
            <span className="text-[11px] font-mono text-neutral-400 block">
              {logistics.time}
            </span>
          </div>

          {/* Environmental Rating */}
          <div className="p-4 rounded-xl bg-neutral-800/60 border border-white/10 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">ENVELOPE EFFICIENCY:</span>
              <span className="text-white font-medium">U = 0.09 W/m²K (Passivhaus)</span>
            </div>
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">SOIL COMPACTION RISK:</span>
              <span className="text-emerald-400 font-medium">0% (Zero Heavy Earthmoving)</span>
            </div>
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">ESTIMATED ON-SITE LOCK:</span>
              <span className="text-amber-400 font-medium">48 Hours</span>
            </div>
          </div>

          <button
            onClick={onOpenCommission}
            className="w-full py-3.5 rounded-xl bg-white text-neutral-950 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2"
          >
            <span>SUBMIT SITE FOR 3D LIDAR SCAN</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

