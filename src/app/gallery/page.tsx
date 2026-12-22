"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Play, X } from "lucide-react";

type MediaCategory = "All" | "Resort Views" | "Rooms" | "Weddings" | "Videos";

interface MediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  title: string;
  category: Exclude<MediaCategory, "All">;
  aspectClass: string;
}

const MEDIA_ITEMS: MediaItem[] = [
  {
    id: "m1",
    type: "image",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.05.24.jpeg",
    title: "Infinity Pool at Golden Hour",
    category: "Resort Views",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "m2",
    type: "video",
    src: "/Website_01.mp4",
    title: "Jalashay Lakeside Aerial Reel",
    category: "Videos",
    aspectClass: "aspect-[9/16]",
  },
  {
    id: "m3",
    type: "image",
    src: "/images/resort/jal-vihar-suite.jpg",
    title: "Jal Vihar (Suite Cottage)",
    category: "Rooms",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "m4",
    type: "image",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.06.20.jpeg",
    title: "Waterfront Mandap Ceremony",
    category: "Weddings",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "m5",
    type: "image",
    src: "/images/resort/center-aerial.jpg",
    title: "Peninsula Aerial Sanctuary",
    category: "Resort Views",
    aspectClass: "aspect-[16/9]",
  },
  {
    id: "m6",
    type: "image",
    src: "/images/resort/jal-niwas-family.jpg",
    title: "Jal Niwas (Family Cottage)",
    category: "Rooms",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "m7",
    type: "image",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.06.49.jpeg",
    title: "Candlelit Lakeside Reception",
    category: "Weddings",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "m8",
    type: "image",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.07.04.jpeg",
    title: "Dawn & Dusk Kayaking",
    category: "Resort Views",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "m9",
    type: "image",
    src: "/images/resort/jal-vatika-duplex.jpg",
    title: "Jal Vatika (Duplex Cottage)",
    category: "Rooms",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "m10",
    type: "image",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.07.40.jpeg",
    title: "Bonfire & Stargazing Terrace",
    category: "Resort Views",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "m11",
    type: "image",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.06.09.jpeg",
    title: "Waterfront Spa & Yoga Deck",
    category: "Resort Views",
    aspectClass: "aspect-[16/9]",
  },
];

const CATEGORIES: MediaCategory[] = [
  "All",
  "Resort Views",
  "Rooms",
  "Weddings",
  "Videos",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<MediaCategory>("All");
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141715] pt-28 pb-24 px-6 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8a7552] hover:text-[#162822] transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#8a7552]">
            JALASHAY RESORT // VISUAL ARCHIVE
          </span>
          <h1
            className="mt-2 text-4xl sm:text-6xl font-light text-[#162822] tracking-tight"
            style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
          >
            Photo &amp; Video Gallery
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-light text-neutral-600">
            Explore our lakeside cottages, waterfront celebrations, and motion reels in a curated masonry archive.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#1e3528] text-white border-[#1e3528] shadow-sm"
                    : "bg-white text-neutral-700 border-[#dcd5c7] hover:border-[#1e3528]/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedMedia(item)}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-neutral-200 shadow-md cursor-pointer"
            >
              <div className={`relative w-full ${item.aspectClass}`}>
                {item.type === "video" ? (
                  <>
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-white border border-white/25">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </div>
                  </>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/80">
                  {item.category}
                </span>
                <p className="text-sm font-medium">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Images & Videos */}
      {selectedMedia && (
        <div
          onClick={() => setSelectedMedia(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setSelectedMedia(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close media preview"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl bg-black"
          >
            {selectedMedia.type === "video" ? (
              <video
                src={selectedMedia.src}
                controls
                autoPlay
                className="h-full w-full object-contain"
              />
            ) : (
              <Image
                src={selectedMedia.src}
                alt={selectedMedia.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            )}
          </div>
        </div>
      )}
    </main>
  );
}
