"use client";

import React from "react";
import Image from "next/image";
import { ArchitecturalModel, FinishOption } from "@/types";
import { X, Printer, Shield, Check, Compass } from "lucide-react";

interface DossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  model: ArchitecturalModel;
  finish: FinishOption;
  offGrid: boolean;
}

export function DossierModal({
  isOpen,
  onClose,
  model,
  finish,
  offGrid,
}: DossierModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-[fadeIn_0.3s_ease]">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#fdfcf9] text-neutral-900 p-6 sm:p-12 border border-neutral-300 shadow-2xl print:p-0 print:border-none print:shadow-none print:max-h-none print:overflow-visible">
        {/* Top Controls */}
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-8 print:hidden">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>ARCHITECTURAL DOSSIER // TECHNICAL CERTIFICATION</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 text-white text-xs font-mono uppercase tracking-wider hover:bg-neutral-800 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PRINT / SAVE PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formal Architectural Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-neutral-900 pb-6 mb-8 gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-neutral-400 block mb-1">
              JALASHAY RESORT ARCHITECTURAL PRACTICE // SWITZERLAND
            </span>
            <h1 className="text-3xl sm:text-4xl font-editorial font-light tracking-tight text-neutral-950">
              Technical Specification Dossier
            </h1>
            <p className="text-xs font-mono text-neutral-500 mt-1">
              SPEC REF: SF-{model.id.toUpperCase()}-2026 // PASSIVHAUS CERTIFIED
            </p>
          </div>

          <div className="text-right text-xs font-mono text-neutral-500">
            <div>DATE: NOVEMBER 2026</div>
            <div>STATUS: PREFABRICATION READY</div>
          </div>
        </div>

        {/* Primary Model Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-neutral-200">
          <div className="md:col-span-2 space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
              01 // STRUCTURAL MODULE
            </span>
            <h2 className="text-2xl font-light">{model.name}</h2>
            <p className="text-xs text-neutral-600 leading-relaxed font-light">
              {model.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-xs font-mono">
              <div className="p-3 rounded-lg bg-neutral-100 border border-neutral-200">
                <span className="text-[9px] text-neutral-400 block">FOOTPRINT</span>
                <span className="font-semibold">{model.footprintM2} M²</span>
              </div>
              <div className="p-3 rounded-lg bg-neutral-100 border border-neutral-200">
                <span className="text-[9px] text-neutral-400 block">THERMAL U-VAL</span>
                <span className="font-semibold">{model.uValue}</span>
              </div>
              <div className="p-3 rounded-lg bg-neutral-100 border border-neutral-200">
                <span className="text-[9px] text-neutral-400 block">CLEAR HEIGHT</span>
                <span className="font-semibold">{model.ceilingHeight}</span>
              </div>
              <div className="p-3 rounded-lg bg-neutral-100 border border-neutral-200">
                <span className="text-[9px] text-neutral-400 block">FABRICATION</span>
                <span className="font-semibold">{model.fabricationWeeks} WEEKS</span>
              </div>
            </div>
          </div>

          {/* Model Visual */}
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
            <Image
              src={model.heroImage}
              alt={model.name}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Finishes & Envelope Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 pb-8 border-b border-neutral-200 text-xs font-mono">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block">
              02 // EXTERIOR FACADE & PROVENANCE
            </span>
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-500">SELECTED CLADDING:</span>
                <span className="font-bold text-neutral-900">{finish.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">BOTANICAL / MATERIAL:</span>
                <span>{finish.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">PROVENANCE:</span>
                <span>{finish.origin}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">MAINTENANCE CYCLE:</span>
                <span>{finish.maintenanceYears}</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-semibold pt-1 border-t border-neutral-200">
                <span>CARBON BALANCE:</span>
                <span>{finish.carbonScore}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 block">
              03 // PASSIVHAUS MECHANICAL CORE
            </span>
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-500">AIR EXCHANGE:</span>
                <span>Zehnder ComfoAir 70 ERV</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">ACOUSTIC RATING:</span>
                <span>Rw = 49 dB Isolation</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">GLAZING SPEC:</span>
                <span>Schüco AWS 90.SI+ Triple Low-E</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">POWER ARRAY:</span>
                <span className={offGrid ? "text-amber-800 font-bold" : "text-neutral-600"}>
                  {offGrid ? "10kW Rooftop PV + 15kWh LFP" : "Standard 400V Grid Tie"}
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-neutral-200">
                <span className="text-neutral-500">AIRTIGHTNESS:</span>
                <span className="font-semibold text-neutral-900">&lt; 0.6 ACH @ 50 Pa</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floorplan Schedule */}
        <div className="space-y-3 mb-8">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
            04 // SPATIAL ZONE BREAKDOWN
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
            {model.floorplanZones.map((zone) => (
              <div key={zone.name} className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1">
                <span className="text-[10px] text-neutral-400 block">{zone.area}</span>
                <p className="font-bold text-neutral-900">{zone.name}</p>
                <div className="pt-1 text-[10px] text-neutral-500 space-y-0.5">
                  {zone.features.slice(0, 2).map((f, i) => (
                    <div key={i}>• {f}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formal Studio Seal */}
        <div className="pt-6 border-t-2 border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            <span>JALASHAY RESORT FABRICATION ATELIER // BRIG-GLIS, SWITZERLAND</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-900 font-semibold">
            <Shield className="w-4 h-4 text-amber-700" />
            <span>25-YEAR STUDIO STRUCTURAL GUARANTEE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

