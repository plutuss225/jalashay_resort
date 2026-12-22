"use client";

import React, { useState } from "react";
import Image from "next/image";
import { JOURNAL_ARTICLES } from "@/data/stillformData";
import { JournalArticle } from "@/types";
import { ArrowUpRight, BookOpen, Clock, X } from "lucide-react";

export function JournalEditorial() {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  return (
    <section id="journal" className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
            05 // EDITORIAL JOURNAL
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-light tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            Field Notes on Silence,
            <br />
            <span className="italic">Spatial Monographs</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 font-light">
            Essays on spatial acoustic geometry, thermal inertia, the psychology of light,
            and sustainable prefabrication from our Zurich and Stockholm studios.
          </p>
        </div>

        <span className="text-xs font-mono text-neutral-400">
          ARCHITECTURAL ESSAYS & MONOGRAPHS
        </span>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {JOURNAL_ARTICLES.map((article) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="group cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Image Preview */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-900 mb-5 border border-black/10 dark:border-white/10">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />

                <div className="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-widest text-white/90 bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10">
                  {article.category}
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 text-[11px] font-mono text-neutral-500 mb-2">
                <span>{article.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-light text-neutral-900 dark:text-neutral-100 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors leading-snug mb-2">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-xs text-neutral-500 leading-relaxed font-light line-clamp-3">
                {article.excerpt}
              </p>
            </div>

            {/* Read Arrow */}
            <div className="pt-4 mt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-900 dark:text-neutral-200">
              <span className="text-[10px] text-neutral-400">BY {article.author.split(",")[0]}</span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                READ ESSAY
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#f4f2ee] dark:bg-[#151817] text-neutral-900 dark:text-neutral-100 p-6 sm:p-12 border border-white/10 shadow-2xl">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-200 dark:bg-neutral-800 hover:opacity-75"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest block mb-2">
              {selectedArticle.category} • {selectedArticle.date}
            </span>

            <h3 className="text-2xl sm:text-4xl font-light mb-4 leading-tight">
              {selectedArticle.title}
            </h3>

            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6 pb-6 border-b border-black/10 dark:border-white/10">
              <span>{selectedArticle.author}</span>
              <span>•</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <div className="relative w-full h-[280px] sm:h-[360px] rounded-2xl overflow-hidden mb-8">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            <div className="prose dark:prose-invert max-w-none text-neutral-700 dark:text-neutral-300 font-light text-sm sm:text-base leading-relaxed space-y-4">
              <p className="font-normal text-lg italic text-neutral-800 dark:text-neutral-200">
                &ldquo;{selectedArticle.excerpt}&rdquo;
              </p>
              <p>
                In an era dominated by rapid urban noise and disposable materials, residential architecture
                must return to timeless spatial honesty. When we enter a room constructed from cross-laminated
                Austrian spruce and acoustic triple glazing, our parasympathetic nervous system responds
                almost immediately. Heart rates decelerate; speech tones soften.
              </p>
              <p>
                The calibrated dimensions of JALASHAY RESORT dwellings are derived not from speculative real estate
                trends, but from human proportions and the path of the sun. Deep cantilever eaves block excessive
                July solar radiation while welcoming the low amber sunlight of November into the white oak living core.
              </p>
              <p>
                Every joint, reveal, and recessed threshold is engineered down to ±1.5mm inside our Swiss
                manufacturing facility. When the building arrives on your land, it is not an intrusive construction
                site—it is an act of respectful placement.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

