"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ARCHITECTURAL_MODELS, FINISH_OPTIONS } from "@/data/stillformData";
import { ArchitecturalModel, FinishOption } from "@/types";
import {
  ArrowRight,
  Eye,
  Layers,
  Sparkles,
  Maximize2,
  CheckCircle2,
  Shield,
  Sun,
  Flame,
  Zap,
  FileText,
} from "lucide-react";
import { DossierModal } from "./DossierModal";

interface MakeItYoursProps {
  onSelectForCommission: (model: ArchitecturalModel, finish: FinishOption, offGrid: boolean) => void;
}

export function MakeItYours({ onSelectForCommission }: MakeItYoursProps) {
  const [selectedModel, setSelectedModel] = useState<ArchitecturalModel>(ARCHITECTURAL_MODELS[0]);
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>(FINISH_OPTIONS[0]);
  const [viewMode, setViewMode] = useState<"exterior" | "interior" | "floorplan" | "material">("exterior");
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [offGridOption, setOffGridOption] = useState<boolean>(true);
  const [glazingTier, setGlazingTier] = useState<"Triple Low-E" | "Quadruple Passiv">("Triple Low-E");

  const currentZone = selectedModel.floorplanZones.find((z) => z.name === activeZone) || selectedModel.floorplanZones[0];

  const getImageForView = () => {
    switch (viewMode) {
      case "exterior":
        return selectedModel.heroImage;
      case "interior":
        return selectedModel.interiorImage;
      case "material":
        return "/images/material-craft.jpg";
      default:
        return selectedModel.heroImage;
    }
  };

  return (
    <section id="explorer" className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10 dark:border-white/10">
        <div>
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
            02 // INTERACTIVE EXPLORER
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-neutral-100">
            Make It Yours
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 max-w-xl font-light">
            Tailor structural modules, tactile timber finishes, and passive envelope specifications.
            Your choices carry directly into studio fabrication planning.
          </p>
        </div>

        {/* Model Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-neutral-200/60 dark:bg-neutral-800/60 backdrop-blur-sm border border-black/5 dark:border-white/5">
          {ARCHITECTURAL_MODELS.map((model) => {
            const isSelected = selectedModel.id === model.id;
            return (
              <button
                key={model.id}
                onClick={() => {
                  setSelectedModel(model);
                  setActiveZone(null);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  isSelected
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-md"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <span>{model.name}</span>
                <span className="ml-1.5 opacity-60 text-[10px]">({model.footprintM2}m²)</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Viewport Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Interactive Viewport (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative w-full h-[440px] sm:h-[540px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-900 shadow-xl group">
            {/* View Mode Content */}
            {viewMode === "floorplan" ? (
              /* Vector Blueprint Layout */
              <div className="w-full h-full p-8 flex flex-col justify-between bg-[#151817] text-white architectural-grid-dark">
                {/* Blueprint Top Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                      SCHEMATIC BLUEPRINT // 1:50 SCALE
                    </span>
                    <h3 className="text-xl font-light">{selectedModel.name} Spatial Layout</h3>
                  </div>
                  <div className="text-right text-xs font-mono text-neutral-400">
                    <div>TOTAL FOOTPRINT: {selectedModel.footprintM2} M²</div>
                    <div>CLEAR HEIGHT: {selectedModel.ceilingHeight}</div>
                  </div>
                </div>

                {/* SVG Interactive Floorplan */}
                <div className="relative flex-1 flex items-center justify-center py-6">
                  <svg
                    viewBox="0 0 420 200"
                    className="w-full max-h-[280px] drop-shadow-xl overflow-visible"
                  >
                    {/* Outer building perimeter */}
                    <rect
                      x="6"
                      y="6"
                      width="408"
                      height="188"
                      fill="none"
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="3"
                      strokeDasharray="4 2"
                    />

                    {/* Room Zones */}
                    {selectedModel.floorplanZones.map((zone) => {
                      const isActive = activeZone === zone.name;
                      return (
                        <g
                          key={zone.name}
                          onClick={() => setActiveZone(zone.name)}
                          className="cursor-pointer transition-all duration-300 group/zone"
                        >
                          <rect
                            x={zone.x}
                            y={zone.y}
                            width={zone.width}
                            height={zone.height}
                            fill={isActive ? "rgba(184, 151, 101, 0.25)" : "rgba(255,255,255,0.04)"}
                            stroke={isActive ? "#b89765" : "rgba(255,255,255,0.2)"}
                            strokeWidth={isActive ? "2" : "1"}
                            className="transition-colors group-hover/zone:fill-white/10"
                          />
                          <text
                            x={zone.x + zone.width / 2}
                            y={zone.y + zone.height / 2 - 6}
                            fill="#ffffff"
                            fontSize="9"
                            fontFamily="monospace"
                            textAnchor="middle"
                            className="font-medium tracking-wider"
                          >
                            {zone.name.toUpperCase()}
                          </text>
                          <text
                            x={zone.x + zone.width / 2}
                            y={zone.y + zone.height / 2 + 10}
                            fill={isActive ? "#b89765" : "rgba(255,255,255,0.5)"}
                            fontSize="8"
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            {zone.area}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Active Zone Detail Drawer */}
                {currentZone && (
                  <div className="p-4 rounded-xl bg-neutral-900/80 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                        INSPECTED ZONE: {currentZone.name} ({currentZone.area})
                      </span>
                      <div className="flex flex-wrap gap-3 text-neutral-300 mt-1">
                        {currentZone.features.map((feat, i) => (
                          <span key={i} className="flex items-center gap-1 text-[11px]">
                            <CheckCircle2 className="w-3 h-3 text-amber-400" />
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-400">
                      CLICK ANY ZONE TO INSPECT
                    </span>
                  </div>
                )}
              </div>
            ) : (
              /* High-Res Photo View (Exterior / Interior / Material) */
              <>
                <Image
                  src={getImageForView()}
                  alt={selectedModel.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

                {/* Overlay Model & Finish Badge */}
                <div className="absolute top-6 left-6 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-mono uppercase tracking-widest border border-white/15">
                    {selectedModel.name}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest border border-white/20 text-white flex items-center gap-1.5"
                    style={{ backgroundColor: `${selectedFinish.colorHex}dd` }}
                  >
                    <span
                      className="w-2 h-2 rounded-full border border-white/40"
                      style={{ backgroundColor: selectedFinish.colorHex }}
                    />
                    {selectedFinish.name}
                  </span>
                </div>

                {/* Bottom Viewport Info */}
                <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/60 block mb-1">
                      {viewMode.toUpperCase()} PERSPECTIVE
                    </span>
                    <p className="text-xl sm:text-2xl font-light">
                      {viewMode === "exterior" && `${selectedModel.name} in Twilight Calm`}
                      {viewMode === "interior" && "Minimalist Hearth & Acoustic Chamber"}
                      {viewMode === "material" && "Tactile Joinery: Shou Sugi Ban & Travertine"}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-white/80">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-white/50 block">DIMENSIONS</span>
                      <span>{selectedModel.dimensions}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-white/50 block">U-VALUE</span>
                      <span>{selectedModel.uValue}</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Perspective Viewport Switcher Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/5 dark:border-white/5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
              PERSPECTIVE:
            </span>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setViewMode("exterior")}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  viewMode === "exterior"
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Exterior Dusk</span>
              </button>

              <button
                onClick={() => setViewMode("interior")}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  viewMode === "interior"
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Interior Living</span>
              </button>

              <button
                onClick={() => setViewMode("floorplan")}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  viewMode === "floorplan"
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Blueprint Floorplan</span>
              </button>

              <button
                onClick={() => setViewMode("material")}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  viewMode === "material"
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Joinery Macro</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Configuration Controls (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Finish Selector */}
          <div className="p-6 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/70 border border-black/10 dark:border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              01 // EXTERIOR FACADE FINISH
            </span>
            <h4 className="text-lg font-light text-neutral-900 dark:text-neutral-100 mb-4">
              Select Timber & Mineral Cladding
            </h4>

            <div className="grid grid-cols-2 gap-2.5">
              {FINISH_OPTIONS.map((finish) => {
                const isSelected = selectedFinish.id === finish.id;
                return (
                  <button
                    key={finish.id}
                    onClick={() => setSelectedFinish(finish)}
                    className={`p-3 rounded-xl text-left border transition-all duration-300 flex flex-col justify-between h-24 ${
                      isSelected
                        ? "border-neutral-900 dark:border-white bg-white dark:bg-neutral-800 shadow-md ring-1 ring-neutral-900 dark:ring-white"
                        : "border-black/5 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-800/30 hover:border-black/20"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className="w-4 h-4 rounded-full border border-black/20 shadow-inner"
                        style={{ backgroundColor: finish.colorHex }}
                      />
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900 dark:text-white" />}
                    </div>

                    <div>
                      <p className="text-xs font-medium text-neutral-900 dark:text-white leading-tight">
                        {finish.name}
                      </p>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        {finish.tone}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Finish Properties */}
            <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 text-xs text-neutral-600 dark:text-neutral-400 space-y-1.5 font-light">
              <p className="italic">{selectedFinish.textureNote}</p>
              <div className="flex items-center justify-between text-[11px] font-mono pt-1 text-neutral-500">
                <span>MAINTENANCE:</span>
                <span className="text-neutral-900 dark:text-neutral-200">{selectedFinish.maintenanceYears}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                <span>CARBON SCORE:</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">{selectedFinish.carbonScore}</span>
              </div>
            </div>
          </div>

          {/* Envelope Upgrades */}
          <div className="p-6 rounded-2xl bg-neutral-100/70 dark:bg-neutral-900/70 border border-black/10 dark:border-white/10 space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">
              02 // ENVELOPE & SYSTEM CALIBRATION
            </span>

            {/* Glazing */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 block mb-2">
                Acoustic Glazing Tier
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Triple Low-E", "Quadruple Passiv"] as const).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setGlazingTier(tier)}
                    className={`py-2 px-3 rounded-lg text-xs font-mono uppercase tracking-wider border transition-all ${
                      glazingTier === tier
                        ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white"
                        : "border-black/5 dark:border-white/5 text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Off-Grid Ready */}
            <div className="pt-2 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  Off-Grid Solar & Storage
                </p>
                <span className="text-[11px] text-neutral-500">10kW PV Array + 15kWh Battery</span>
              </div>
              <button
                onClick={() => setOffGridOption(!offGridOption)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                  offGridOption ? "bg-amber-700" : "bg-neutral-300 dark:bg-neutral-700"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    offGridOption ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Pricing & Specification Summary Card */}
          <div className="p-6 rounded-2xl bg-neutral-900 text-white border border-neutral-800 shadow-xl space-y-5">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                  ESTIMATED STUDIO BASE
                </span>
                <p className="text-3xl font-light">{selectedModel.basePrice}</p>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                {selectedModel.fabricationWeeks} WKS BUILD
              </span>
            </div>

            <div className="space-y-2 text-xs font-mono text-neutral-300">
              <div className="flex justify-between">
                <span className="text-neutral-500">Selected Model:</span>
                <span>{selectedModel.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Facade Cladding:</span>
                <span>{selectedFinish.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Glazing Rating:</span>
                <span>{glazingTier}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Self-Sufficient Power:</span>
                <span className={offGridOption ? "text-amber-400" : "text-neutral-500"}>
                  {offGridOption ? "Included (10kW PV)" : "Standard Grid Tie"}
                </span>
              </div>
            </div>

            <button
              onClick={() => onSelectForCommission(selectedModel, selectedFinish, offGridOption)}
              className="w-full py-3.5 rounded-xl bg-white text-neutral-950 font-mono text-xs uppercase tracking-widest font-medium hover:bg-neutral-100 transition-all flex items-center justify-center gap-2 group shadow-lg"
            >
              <span>LOCK CONFIGURATION & ENQUIRE</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="text-[10px] font-mono text-center text-neutral-400">
              Includes 3D LiDAR site assessment and 25-year structural warranty
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

