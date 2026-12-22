"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { Hero } from "@/components/Hero";
import { QuieterLivingSection } from "@/components/QuieterLivingSection";
import { ProjectShowcaseMarquee } from "@/components/ProjectShowcaseMarquee";
import { VerticalVideosSection } from "@/components/VerticalVideosSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ResortGallerySection } from "@/components/ResortGallerySection";
import { StudyInFormSection } from "@/components/StudyInFormSection";
import { ArchitecturalMarquee } from "@/components/ArchitecturalMarquee";
import { SpacesGallery } from "@/components/SpacesGallery";
import { MakeItYours } from "@/components/MakeItYours";
import { AcousticSimulator } from "@/components/AcousticSimulator";
import { SiteFeasibilityTool } from "@/components/SiteFeasibilityTool";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { MaterialsCraft } from "@/components/MaterialsCraft";
import { EngineeringFAQ } from "@/components/EngineeringFAQ";
import { JournalEditorial } from "@/components/JournalEditorial";
import { Footer } from "@/components/Footer";
import { CommissionModal } from "@/components/CommissionModal";
import { ArchitecturalModel, FinishOption } from "@/types";
import { ARCHITECTURAL_MODELS, FINISH_OPTIONS } from "@/data/stillformData";

export default function Home() {
  const [isCommissionOpen, setIsCommissionOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<{
    model?: ArchitecturalModel;
    finish?: FinishOption;
    offGrid?: boolean;
  }>({
    model: ARCHITECTURAL_MODELS[0],
    finish: FINISH_OPTIONS[0],
    offGrid: true,
  });

  const handleOpenCommission = () => {
    setIsCommissionOpen(true);
  };

  const handleSelectFromExplorer = (
    model: ArchitecturalModel,
    finish: FinishOption,
    offGrid: boolean
  ) => {
    setSelectedConfig({ model, finish, offGrid });
    setIsCommissionOpen(true);
  };

  const handleExploreScroll = () => {
    const explorerEl = document.getElementById("explorer");
    if (explorerEl) {
      explorerEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScroll>
      <CustomCursor />

      <main className="min-h-screen bg-[#f4f2ee] dark:bg-[#111312] text-[#141715] dark:text-[#f4f2ee] relative overflow-hidden transition-colors duration-500">
        {/* Architectural Background Subtle Grid Overlay */}
        <div className="fixed inset-0 pointer-events-none architectural-grid opacity-60 z-0" />

        {/* Cinematic Hero */}
        <div className="relative z-10">
          <Hero
            onExploreClick={handleExploreScroll}
            onOpenCommission={handleOpenCommission}
          />
        </div>

        {/* Section 2: "A quieter way to live" Collage & Scale-down into About Manifesto */}
        <div className="relative z-10">
          <QuieterLivingSection onOpenCommission={handleOpenCommission} />
        </div>

        {/* Section 3: Project Showcase with Giant Background Marquee & Fullscreen Scroll Expansion */}
        <div className="relative z-10">
          <ProjectShowcaseMarquee onOpenCommission={handleOpenCommission} />
        <VerticalVideosSection />
        <ResortGallerySection />
        <TestimonialsSection />
        </div>

        {/* Commission Application Flyout */}
        <CommissionModal
          isOpen={isCommissionOpen}
          onClose={() => setIsCommissionOpen(false)}
          initialModel={selectedConfig.model}
          initialFinish={selectedConfig.finish}
          initialOffGrid={selectedConfig.offGrid}
        />
      </main>
    </SmoothScroll>
  );
}
