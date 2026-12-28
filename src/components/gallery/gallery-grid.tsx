"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { galleryMedia } from "@/lib/gallery-media";
import { LazyVideo } from "@/components/ui/lazy-video";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export function GalleryGrid() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedItem = selectedIndex !== null ? galleryMedia[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryMedia.length,
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryMedia.length) % galleryMedia.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryMedia.length) % galleryMedia.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryMedia.length,
    );
  };

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
        {galleryMedia.map((item, i) => (
          <div
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`View ${item.alt}`}
            onClick={() => setSelectedIndex(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedIndex(i);
              }
            }}
            className="mb-4 break-inside-avoid overflow-hidden rounded-2xl relative group shadow-sm bg-secondary/30 cursor-pointer isolate transform-gpu focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)]"
          >
            {item.type === "video" ? (
              <div
                className="relative w-full"
                style={{ aspectRatio: item.aspectRatio ?? "16 / 9" }}
              >
                <LazyVideo
                  src={item.src}
                  alt={item.alt}
                  className="group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ) : typeof item.src === "string" ? (
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width ?? 900}
                height={item.height ?? 1200}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="w-full h-auto block object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="w-full h-auto block object-cover group-hover:scale-105 transition-transform duration-700"
              />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10 pointer-events-none">
              <span className="text-white text-xs uppercase tracking-widest font-medium">
                {item.alt}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Dialog
        open={selectedIndex !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <DialogContent className="max-w-5xl w-[95vw] bg-neutral-950/95 border-white/15 text-white p-4 pt-11 sm:p-6 sm:pt-12 gap-3">
          {selectedItem && (
            <>
              <div className="relative w-full h-[70vh] sm:h-[78vh] rounded-xl overflow-hidden bg-black/60 flex items-center justify-center">
                {selectedItem.type === "video" ? (
                  <video
                    key={selectedItem.src}
                    src={selectedItem.src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                    aria-label={selectedItem.alt}
                  />
                ) : (
                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.alt}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                )}

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous media"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 flex items-center justify-center text-white transition cursor-pointer z-10"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next media"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 flex items-center justify-center text-white transition cursor-pointer z-10"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 px-1">
                <DialogTitle className="font-display text-lg sm:text-xl font-normal text-white">
                  {selectedItem.alt}
                </DialogTitle>
                <DialogDescription className="text-xs uppercase tracking-[0.2em] text-white/60 shrink-0">
                  {(selectedIndex ?? 0) + 1} / {galleryMedia.length}
                </DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
