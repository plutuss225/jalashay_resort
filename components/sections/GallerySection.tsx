"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { galleryItems as defaultGalleryItems, type GalleryItem } from "@/data/experiences";
import { LUXURY_EASE } from "@/lib/animations";

interface GallerySectionProps {
  items?: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  const galleryItems = items && items.length > 0 ? items : defaultGalleryItems;
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIdx, galleryItems.length]);

  const activeItem = activeIdx !== null ? galleryItems[activeIdx] : null;

  return (
    <section id="gallery" className="section-space bg-[var(--color-ivory)]">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Visual Journal"
            title="Moments Across the Estate"
            description="A curated glimpse into the golden light, coastal architecture, and unhurried serenity that define Jalashay Resort."
          />
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {galleryItems.map((item, idx) => {
            const spanClasses =
              item.span === "large"
                ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[280px] sm:min-h-[380px] lg:min-h-[500px]"
                : item.span === "wide"
                ? "sm:col-span-2 lg:col-span-2 aspect-[16/9]"
                : "aspect-[4/3] lg:aspect-auto lg:min-h-[240px]";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`View ${item.type === "video" ? "video" : "larger photo"}: ${item.caption}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.8,
                  delay: (idx % 3) * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={`image-zoom-frame group relative overflow-hidden bg-[var(--color-sand)] text-left cursor-pointer ${spanClasses}`}
              >
                {item.type === "video" ? (
                  <>
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
                      <Play className="h-4 w-4 fill-white ml-0.5" strokeWidth={1.5} />
                    </span>
                  </>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      item.span === "large" || item.span === "wide"
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-white opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  <div>
                    <span className="block text-[0.6rem] uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
                      {item.category}
                    </span>
                    <span className="block font-display text-lg">
                      {item.caption}
                    </span>
                  </div>
                  <Expand className="h-4 w-4 shrink-0 text-white/85" strokeWidth={1.5} />
                </div>
              </motion.button>
            );
          })}
        </div>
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
                      (activeIdx - 1 + galleryItems.length) % galleryItems.length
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
                    setActiveIdx((activeIdx + 1) % galleryItems.length);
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
                    {activeItem.type === "video" ? (
                      <video
                        src={activeItem.src}
                        controls
                        autoPlay
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Image
                        src={activeItem.src}
                        alt={activeItem.alt}
                        fill
                        sizes="92vw"
                        className="object-contain"
                      />
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-white">
                    <div>
                      <span className="text-[0.62rem] uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
                        {activeItem.category}
                      </span>
                      <p className="font-display text-xl">{activeItem.caption}</p>
                    </div>
                    <span className="text-xs text-white/55 tabular-nums">
                      {activeIdx + 1} / {galleryItems.length}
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
