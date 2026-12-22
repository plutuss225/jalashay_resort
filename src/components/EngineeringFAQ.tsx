"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

export function EngineeringFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do helical ground pin piles eliminate traditional concrete pouring?",
      a: "Instead of digging deep trenches and pouring massive concrete footings that suffocate tree root systems and permanently disrupt soil biology, we install high-tensile galvanized steel helical pin piles. These are mechanically torqued deep into bedrock or stable subsoil in less than 4 hours with zero vibration. If you ever decide to relocate the structure 50 years from now, the piles can be unscrewed, leaving the terrain virtually untouched.",
    },
    {
      q: "Can JALASHAY RESORT structures operate 100% off-grid through sub-zero alpine winters?",
      a: "Yes. Every module can be equipped with an integrated solar array (up to 12kW peak), paired with a 15–30kWh lithium iron phosphate (LFP) energy storage system and a high-efficiency Zehnder ERV heat recovery ventilation unit. Because the thermal envelope achieves an ultra-low U-Value of 0.09 W/m²K, human metabolic heat and daylight provide a substantial fraction of internal thermal needs.",
    },
    {
      q: "How does cross-laminated timber (CLT) achieve superior fire resistance compared to steel?",
      a: "When exposed to intense heat, thick solid CLT timber forms an outer char layer at a predictable rate of approximately 0.65mm per minute. This carbonized layer acts as a natural thermal insulator, protecting the structural inner wood core from oxygen and heat. Unlike structural steel, which abruptly loses up to 50% of its load-bearing capacity when heated to 550°C, CLT maintains its structural integrity for well over 90 minutes.",
    },
    {
      q: "What is the typical planning permission and zoning timeline?",
      a: "For our smaller garden studios (under 30 m² in most European and North American jurisdictions), permitted development rights often apply without full planning permission. For larger residential dwellings, our Zurich studio prepares complete digital twin BIM drawings, solar orientation studies, and acoustic impact dossiers to streamline municipal planning approvals.",
    },
    {
      q: "How are the modules transported to secluded coastal or mountain sites?",
      a: "Our modules are dimensioned strictly within standard oversized road transport envelopes. For island or cliffside locations without road access, modules can be delivered via marine barge or specialized heavy-lift Eurocopter crane. Placement takes between 36 and 72 hours.",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-10 max-w-5xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
          SPECIFICATION INQUIRIES
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-neutral-100">
          Engineering & Feasibility
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 font-light">
          Common architectural questions regarding terrain preservation, Passivhaus standards,
          and off-site modular fabrication.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIdx === i;
          return (
            <div
              key={i}
              className="rounded-2xl border border-black/10 dark:border-white/10 bg-neutral-100/60 dark:bg-neutral-900/60 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 group"
              >
                <span className="text-base sm:text-lg font-light text-neutral-900 dark:text-neutral-100 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">
                  {faq.q}
                </span>
                <span className="p-2 rounded-full bg-neutral-200/60 dark:bg-neutral-800/60 text-neutral-600 dark:text-neutral-300 shrink-0">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light border-t border-black/5 dark:border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

