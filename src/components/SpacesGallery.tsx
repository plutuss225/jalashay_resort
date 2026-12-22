"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PROJECT_WORKS } from "@/data/stillformData";
import { ProjectWork } from "@/types";
import { Compass, Maximize2, ArrowUpRight, X, Check } from "lucide-react";

export function SpacesGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);

  const categories = ["ALL", "Dwellings", "Studios", "Retreats"];

  const filteredProjects =
    activeCategory === "ALL"
      ? PROJECT_WORKS
      : PROJECT_WORKS.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="spaces" className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10">
      {/* Header and Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
        <div>
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
            01 // ARCHITECTURAL REPERTORY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-light tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            Selected Works,
            <br />
            <span className="italic">2024 — 2026</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 max-w-xl font-light">
            Each modular dwelling is tuned to its natural site—embracing topography, capturing
            ephemeral light, and resisting the harshest northern conditions.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-2 border-b border-black/10 dark:border-white/10 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-300 relative ${
                activeCategory === cat
                  ? "text-neutral-950 dark:text-white font-medium"
                  : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300"
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-900 dark:bg-white -mb-2" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group cursor-pointer flex flex-col gap-4"
          >
            {/* Card Image Wrapper */}
            <div className="relative aspect-[16/10] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-neutral-900 border border-black/10 dark:border-white/10 shadow-lg">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-60 group-hover:opacity-40 transition-opacity" />

              {/* Coordinates Pill */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-white/90 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <Compass className="w-3 h-3 text-amber-300" />
                <span>{project.coordinates}</span>
              </div>

              {/* Year & Metric Pill */}
              <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-white/90 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <span>{project.year} // {project.area}</span>
              </div>

              {/* Hover Trigger Circle */}
              <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 text-neutral-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            {/* Card Metadata */}
            <div className="flex flex-col gap-1.5 pt-1">
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-light text-neutral-900 dark:text-neutral-100 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs font-mono text-neutral-400">{project.location}</span>
              </div>

              <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed font-light">
                {project.architectNote}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.materials.map((mat) => (
                  <span
                    key={mat}
                    className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400 bg-neutral-200/60 dark:bg-neutral-800/60 px-2 py-0.5 rounded-md"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md animate-[fadeIn_0.3s_ease]">
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#f4f2ee] dark:bg-[#151817] text-neutral-900 dark:text-neutral-100 p-6 sm:p-10 border border-white/10 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-200 dark:bg-neutral-800 hover:opacity-75 transition-opacity"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative w-full h-[320px] sm:h-[420px] rounded-2xl overflow-hidden mb-8">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-xs font-mono text-amber-300 uppercase tracking-widest block mb-1">
                  {selectedProject.coordinates}
                </span>
                <h3 className="text-2xl sm:text-3xl font-light">{selectedProject.title}</h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  ARCHITECTURAL STATEMENT
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed font-light text-base">
                  {selectedProject.architectNote}
                </p>

                <div className="pt-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-3">
                    TECHNICAL MILESTONES
                  </span>
                  <div className="space-y-2">
                    {selectedProject.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar specs */}
              <div className="p-6 rounded-2xl bg-neutral-200/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 space-y-4 text-xs font-mono">
                <div>
                  <span className="text-neutral-400 block mb-0.5">LOCATION:</span>
                  <span className="text-sm font-sans">{selectedProject.location}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">COMPLETED:</span>
                  <span className="text-sm font-sans">{selectedProject.year}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">INTERNAL VOLUME:</span>
                  <span className="text-sm font-sans">{selectedProject.area}</span>
                </div>
                <div className="pt-2 border-t border-black/10 dark:border-white/10">
                  <span className="text-neutral-400 block mb-1">PRIMARY MATERIALS:</span>
                  <div className="flex flex-col gap-1">
                    {selectedProject.materials.map((m) => (
                      <span key={m} className="text-neutral-800 dark:text-neutral-200">
                        • {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

