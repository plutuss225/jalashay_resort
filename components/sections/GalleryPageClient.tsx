"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/common/ScrollProgress";
import CustomCursor from "@/components/common/CustomCursor";
import BackToTop from "@/components/common/BackToTop";
import SectionHeading from "@/components/common/SectionHeading";
import { galleryItems as defaultGalleryItems, type GalleryItem } from "@/data/experiences";
import { LUXURY_EASE } from "@/lib/animations";

interface GalleryPageClientProps {
  items?: GalleryItem[];
}

type MediaFilter = "all" | "image" | "video";

function AutoPlayVideo({ src, className }: { src: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;

    const tryPlay = () => {
      video.play().catch(() => {
        // Ignore autoplay restrictions if browser blocks playback
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export default function GalleryPageClient({ items }: GalleryPageClientProps) {
  const allItems = useMemo(
    () => (items && items.length > 0 ? items : defaultGalleryItems),
    [items]
  );

  const [filter, setFilter] = useState<MediaFilter>("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const photoCount = useMemo(
    () => allItems.filter((item) => item.type !== "video").length,
    [allItems]
  );
  const videoCount = useMemo(
    () => allItems.filter((item) => item.type === "video").length,
    [allItems]
  );

  const filteredItems = useMemo(() => {
    if (filter === "all") return allItems;
    if (filter === "video") return allItems.filter((item) => item.type === "video");
    return allItems.filter((item) => item.type !== "video");
  }, [allItems, filter]);

  useEffect(() => {
    if (activeIdx === null) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIdx, filteredItems.length]);

  const activeItem = activeIdx !== null ? filteredItems[activeIdx] : null;

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main className="min-h-screen bg-[var(--color-ivory)] pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="editorial-container">
          <Link
            href="/"
            className="luxury-link mb-8 inline-flex text-[var(--color-charcoal-soft)] hover:text-[var(--color-gold-dark)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Visual Journal"
              title="Moments Across the Estate"
              description="Explore our complete collection of lakeside photographs and resort videos captured across Jalashay Resort, Panshet."
            />

            {/* Media filter pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: `All (${allItems.length})` },
                  { id: "image", label: `Photos (${photoCount})` },
                  { id: "video", label: `Videos (${videoCount})` },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilter(tab.id);
                      setActiveIdx(null);
                    }}
                    className={`px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer border ${
                      isActive
                        ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-white"
                        : "border-[var(--color-border)] bg-transparent text-[var(--color-charcoal)] hover:border-[var(--color-gold)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unified Asymmetric Editorial Grid (Photos & Videos Combined) */}
          <div className="mt-12 md:mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {filteredItems.map((item, idx) => {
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
                      <AutoPlayVideo
                        src={item.src}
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

        {/* Lightbox Modal rendered in a portal */}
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
                        (activeIdx - 1 + filteredItems.length) % filteredItems.length
                      );
                    }}
                    aria-label="Previous media"
                    className="absolute left-4 md:left-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx((activeIdx + 1) % filteredItems.length);
                    }}
                    aria-label="Next media"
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
                          controls
                          autoPlay
                          playsInline
                          className="h-full w-full object-contain"
                        >
                          <source src={activeItem.src} type="video/mp4" />
                          <source src={activeItem.src} type="video/quicktime" />
                        </video>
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
                        {activeIdx + 1} / {filteredItems.length}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
