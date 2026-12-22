"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { galleryItems as defaultGalleryItems, type GalleryItem } from "@/data/experiences";
import { LUXURY_EASE } from "@/lib/animations";

interface GallerySectionProps {
  items?: GalleryItem[];
}

function MarqueeRow({
  items,
  direction,
  onSelect,
}: {
  items: Array<{ item: GalleryItem; index: number }>;
  direction: "left" | "right";
  onSelect: (index: number) => void;
}) {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-track w-full overflow-hidden">
      <div
        className={`flex w-max ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {repeated.map(({ item, index }, copyIdx) => {
          const isDuplicate = copyIdx >= items.length;
          return (
            <button
              key={`${item.id}-${copyIdx}`}
              type="button"
              onClick={() => onSelect(index)}
              aria-hidden={isDuplicate}
              tabIndex={isDuplicate ? -1 : 0}
              aria-label={`View larger photo: ${item.caption}`}
              className="image-zoom-frame group relative mr-3 md:mr-4 h-[210px] w-[210px] sm:h-[250px] sm:w-[250px] lg:h-[285px] lg:w-[285px] shrink-0 overflow-hidden bg-[var(--color-sand)] text-left cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 210px, (max-width: 1024px) 250px, 285px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4 text-white opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                <div className="min-w-0 pr-2">
                  <span className="block text-[0.58rem] uppercase tracking-[0.22em] text-[var(--color-gold-light)]">
                    {item.category}
                  </span>
                  <span className="block truncate font-display text-base">
                    {item.caption}
                  </span>
                </div>
                <Expand className="h-4 w-4 shrink-0 text-white/85" strokeWidth={1.5} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function GallerySection({ items }: GallerySectionProps) {
  const imageItems = useMemo(() => {
    const source = items && items.length > 0 ? items : defaultGalleryItems;
    const onlyImages = source.filter((item) => item.type !== "video");
    return onlyImages.length > 0 ? onlyImages : defaultGalleryItems;
  }, [items]);

  const { topRow, bottomRow } = useMemo(() => {
    const indexed = imageItems.map((item, index) => ({ item, index }));
    const mid = Math.ceil(indexed.length / 2);
    const first = indexed.slice(0, mid);
    const second = indexed.slice(mid);
    return {
      topRow: first,
      bottomRow: second.length > 0 ? second : first,
    };
  }, [imageItems]);

  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % imageItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + imageItems.length) % imageItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIdx, imageItems.length]);

  const activeItem = activeIdx !== null ? imageItems[activeIdx] : null;

  return (
    <section
      id="gallery"
      className="section-space bg-[var(--color-sand-light)] overflow-hidden"
    >
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Visual Journal"
          title="Moments Across the Estate"
          description="A curated glimpse into the golden light, lakeside architecture, and unhurried serenity that define Jalashay Resort."
        />
      </div>

      {/* Two-row auto-scrolling full-bleed photo marquee */}
      <div className="mt-10 md:mt-12 flex flex-col gap-3 md:gap-4">
        <MarqueeRow items={topRow} direction="left" onSelect={setActiveIdx} />
        <MarqueeRow items={bottomRow} direction="right" onSelect={setActiveIdx} />
      </div>

      {/* Explore full photo & video gallery CTA */}
      <div className="editorial-container mt-10 md:mt-12 flex justify-center">
        <Link href="/gallery" className="btn-luxury">
          <span>Explore Gallery</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>

      {/* Lightbox Modal rendered in a portal so it escapes sticky section stacking contexts */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeItem && activeIdx !== null && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.caption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveIdx(null)}
                className="lightbox-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 md:p-10"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close gallery lightbox"
                  className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] cursor-pointer"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(
                      (activeIdx - 1 + imageItems.length) % imageItems.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 md:left-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((activeIdx + 1) % imageItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 md:right-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                </button>

                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={activeItem.src}
                      alt={activeItem.alt}
                      fill
                      sizes="92vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-white">
                    <div>
                      <span className="text-[0.62rem] uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
                        {activeItem.category}
                      </span>
                      <p className="font-display text-xl">{activeItem.caption}</p>
                    </div>
                    <span className="text-xs text-white/55 tabular-nums">
                      {activeIdx + 1} / {imageItems.length}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
