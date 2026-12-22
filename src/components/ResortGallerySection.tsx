"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";

type Category = "All" | "Resort Views" | "Rooms" | "Dining" | "Events";

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: Exclude<Category, "All">;
  spanClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.05.24.jpeg",
    title: "Infinity Pool at Dusk",
    category: "Resort Views",
    spanClass: "md:col-span-1 md:row-span-2 min-h-[260px] md:min-h-[420px]",
  },
  {
    id: "g2",
    src: "/images/resort/center-aerial.jpg",
    title: "Lakeside Peninsula Aerial",
    category: "Resort Views",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g3",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.05.56.jpeg",
    title: "Waterfront Dining & Lounge",
    category: "Dining",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g4",
    src: "/images/resort/jal-vihar-suite.jpg",
    title: "Jal Vihar Suite Cottage",
    category: "Rooms",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g5",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.06.20.jpeg",
    title: "Lakeside Wedding Banquet",
    category: "Events",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g6",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.06.34.jpeg",
    title: "Sunset Mandap Lawn",
    category: "Events",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g7",
    src: "/images/resort/jal-niwas-family.jpg",
    title: "Jal Niwas Family Cottage",
    category: "Rooms",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g8",
    src: "/images/resort/jal-vatika-duplex.jpg",
    title: "Jal Vatika Duplex Cottage",
    category: "Rooms",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
  {
    id: "g9",
    src: "/images/og/WhatsApp Image 2026-12-21 at 20.07.04.jpeg",
    title: "Golden Hour Kayaking",
    category: "Resort Views",
    spanClass: "md:col-span-1 min-h-[200px]",
  },
];

const CATEGORIES: Category[] = ["All", "Resort Views", "Rooms", "Dining", "Events"];

export function ResortGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [showAll, setShowAll] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? showAll
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.slice(0, 6)
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!pinRef.current || !headerRef.current || !contentRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
        },
      });

      // Stage 1: Header starts centered in viewport, then glides up to the top
      tl.fromTo(
        headerRef.current,
        { y: "28vh", scale: 1.12 },
        { y: "0vh", scale: 1, ease: "power2.out", duration: 0.45 },
        0
      );

      // Stage 2: Filter pills & bento gallery fade and rise in underneath
      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.45 },
        0.25
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative z-30 w-full bg-[#faf8f4] text-[#1c1d1b] overflow-hidden"
    >
      <div
        ref={pinRef}
        className="relative min-h-screen w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 flex flex-col justify-start"
      >
        {/* Header: Starts centered, glides to top on scroll */}
        <div ref={headerRef} className="text-center mx-auto max-w-xl will-change-transform">
          <div className="flex items-center justify-center gap-3 text-[11px] font-mono uppercase tracking-[0.28em] text-[#8a7552]">
            <span className="h-px w-8 bg-[#c8a272]/60" />
            <span>JALASHAY RESORT</span>
            <span className="h-px w-8 bg-[#c8a272]/60" />
          </div>
          <h2
            className="mt-2 text-4xl sm:text-5xl md:text-6xl font-light text-[#1e3528] tracking-tight"
            style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
          >
            Gallery
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-light text-neutral-600 leading-relaxed">
            Explore the serene beauty and memorable moments at Jalashay Resort.
          </p>
        </div>

        {/* Filter Pills + Bento Grid (Reveals on scroll) */}
        <div ref={contentRef} className="mt-6 sm:mt-8 will-change-transform">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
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
                      : "bg-white/80 text-neutral-700 border-[#dcd5c7] hover:border-[#1e3528]/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Bento Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxSrc(item.src)}
                className={`group relative overflow-hidden rounded-2xl bg-neutral-200 shadow-md cursor-pointer ${
                  activeCategory === "All" ? item.spanClass : "min-h-[220px]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/80">
                    {item.category}
                  </span>
                  <p className="text-sm font-medium">{item.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* View More Photos CTA */}
          {activeCategory === "All" && (
            <div className="mt-7 flex justify-center">
              <Link
                href="/gallery"
                className="px-7 py-2.5 rounded-full bg-[#1e3528] hover:bg-[#16271d] text-white text-xs font-sans font-medium tracking-wider transition-colors cursor-pointer shadow-md"
              >
                View More Photos →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src={lightboxSrc}
              alt="Jalashay Resort Gallery Preview"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
