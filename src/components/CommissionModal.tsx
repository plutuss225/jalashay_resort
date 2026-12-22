"use client";

import React, { useState, useEffect } from "react";
import { ARCHITECTURAL_MODELS, FINISH_OPTIONS } from "@/data/stillformData";
import { ArchitecturalModel, FinishOption, CommissionConfig } from "@/types";
import { X, Check, Sparkles, Compass, Send, CheckCircle2 } from "lucide-react";

interface CommissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialModel?: ArchitecturalModel;
  initialFinish?: FinishOption;
  initialOffGrid?: boolean;
}

export function CommissionModal({
  isOpen,
  onClose,
  initialModel,
  initialFinish,
  initialOffGrid = false,
}: CommissionModalProps) {
  const [modelId, setModelId] = useState(initialModel?.id || ARCHITECTURAL_MODELS[0].id);
  const [finishId, setFinishId] = useState(initialFinish?.id || FINISH_OPTIONS[0].id);
  const [glazingType, setGlazingType] = useState<"Triple Low-E Acoustic" | "Quadruple Alpine Passiv">(
    "Triple Low-E Acoustic"
  );
  const [foundationType, setFoundationType] = useState<
    "Helical Ground Piles (Low Impact)" | "Recycled Concrete Slab"
  >("Helical Ground Piles (Low Impact)");
  const [offGridEnergy, setOffGridEnergy] = useState(initialOffGrid);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    siteLocation: "",
    targetTimeline: "Autumn 2026",
    notes: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    if (initialModel) setModelId(initialModel.id);
    if (initialFinish) setFinishId(initialFinish.id);
    if (initialOffGrid !== undefined) setOffGridEnergy(initialOffGrid);
  }, [initialModel, initialFinish, initialOffGrid]);

  if (!isOpen) return null;

  const currentModel = ARCHITECTURAL_MODELS.find((m) => m.id === modelId) || ARCHITECTURAL_MODELS[0];
  const currentFinish = FINISH_OPTIONS.find((f) => f.id === finishId) || FINISH_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate architectural dossier compilation
    setTimeout(() => {
      const generatedRef = `STILL-${Math.floor(1000 + Math.random() * 9000)}-2026`;
      setReferenceId(generatedRef);
      setStatus("success");
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-[fadeIn_0.3s_ease]">
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#f4f2ee] dark:bg-[#151817] text-neutral-900 dark:text-neutral-100 p-6 sm:p-10 border border-white/10 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-neutral-200 dark:bg-neutral-800 hover:opacity-75 transition-opacity"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {status === "success" ? (
          /* Confirmation Screen */
          <div className="py-8 text-center space-y-5 animate-[scaleUp_0.4s_ease]">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-700 dark:text-amber-400 block mb-1">
                DOSSIER LOGGED // REF: {referenceId}
              </span>
              <h3 className="text-3xl font-light">Commission Enquiry Received</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto mt-2 font-light">
                Our lead architectural team in Zurich has reserved your configuration slot for{" "}
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {currentModel.name}
                </span>{" "}
                with {currentFinish.name}. We will review your site coordinates and reach out within 48 hours.
              </p>
            </div>

            {/* Architectural Summary Receipt */}
            <div className="p-6 rounded-2xl bg-neutral-200/50 dark:bg-neutral-800/50 text-left text-xs font-mono max-w-md mx-auto border border-black/5 dark:border-white/5 space-y-2">
              <div className="flex justify-between border-b border-black/10 dark:border-white/10 pb-2">
                <span className="text-neutral-500">CLIENT:</span>
                <span className="font-sans font-medium">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">SPECIFIED MODEL:</span>
                <span>{currentModel.name} ({currentModel.footprintM2} m²)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">EXTERIOR CLADDING:</span>
                <span>{currentFinish.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">FOUNDATION:</span>
                <span>{foundationType.split(" ")[0]} System</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">SITE TARGET:</span>
                <span>{formData.siteLocation || "Coordinates Pending"}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-black/10 dark:border-white/10">
                <span className="text-neutral-500">ESTIMATED PRODUCTION:</span>
                <span className="text-amber-700 dark:text-amber-400 font-bold">{currentModel.fabricationWeeks} Weeks</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="py-3 px-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-widest"
            >
              RETURN TO EXPLORER
            </button>
          </div>
        ) : (
          /* Commission Form */
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-700 dark:text-amber-400 block mb-1">
                COMMISSION APPLICATION // 2026-2027
              </span>
              <h3 className="text-2xl sm:text-3xl font-light">Request Studio Consultation</h3>
              <p className="text-xs text-neutral-500 font-light mt-1">
                Specify your desired architectural module, site location, and environmental preferences.
              </p>
            </div>

            {/* Model & Finish Pre-Selection Toggles */}
            <div className="p-4 rounded-2xl bg-neutral-200/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                01 // CURRENT SPECIFICATION
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-neutral-500 block mb-1 font-mono text-[10px]">ARCHITECTURAL MODEL</label>
                  <select
                    value={modelId}
                    onChange={(e) => setModelId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 font-mono"
                  >
                    {ARCHITECTURAL_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.footprintM2} m²) — {m.basePrice}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-neutral-500 block mb-1 font-mono text-[10px]">FACADE FINISH</label>
                  <select
                    value={finishId}
                    onChange={(e) => setFinishId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 font-mono"
                  >
                    {FINISH_OPTIONS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name} ({f.tone})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Envelope and Foundation Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div>
                  <label className="text-neutral-500 block mb-1 font-mono text-[10px]">FOUNDATION PREFERENCE</label>
                  <select
                    value={foundationType}
                    onChange={(e) => setFoundationType(e.target.value as typeof foundationType)}
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 font-mono text-xs"
                  >
                    <option value="Helical Ground Piles (Low Impact)">Helical Ground Piles (Low Impact)</option>
                    <option value="Recycled Concrete Slab">Recycled Concrete Slab</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-500 block mb-1 font-mono text-[10px]">GLAZING SPEC</label>
                  <select
                    value={glazingType}
                    onChange={(e) => setGlazingType(e.target.value as typeof glazingType)}
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 font-mono text-xs"
                  >
                    <option value="Triple Low-E Acoustic">Triple Low-E Acoustic (Ug 0.5)</option>
                    <option value="Quadruple Alpine Passiv">Quadruple Alpine Passiv (Ug 0.3)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Personal and Site Information */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                02 // YOUR DETAILS & SITE CONTEXT
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">FULL NAME *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Henrik Larsson"
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. henrik@studio.com"
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">SITE LOCATION / COORDINATES</label>
                  <input
                    type="text"
                    value={formData.siteLocation}
                    onChange={(e) => setFormData({ ...formData, siteLocation: e.target.value })}
                    placeholder="e.g. Gotland, Sweden or 57°38' N"
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">TARGET INSTALLATION SEASON</label>
                  <select
                    value={formData.targetTimeline}
                    onChange={(e) => setFormData({ ...formData, targetTimeline: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 text-sm font-mono"
                  >
                    <option value="Summer 2026">Summer 2026</option>
                    <option value="Autumn 2026">Autumn 2026</option>
                    <option value="Spring 2027">Spring 2027</option>
                    <option value="Autumn 2027">Autumn 2027</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-neutral-500 block mb-1">PROJECT NOTES & ZONING STATUS</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us about the terrain slope, tree canopy, off-grid road access, or planning permission..."
                  className="w-full p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 dark:focus:ring-white"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-widest font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-xl"
            >
              {status === "submitting" ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />
                  <span>TRANSMITTING DOSSIER...</span>
                </>
              ) : (
                <>
                  <span>SUBMIT COMMISSION SPECIFICATION</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
