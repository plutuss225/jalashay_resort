"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import { galleryMedia } from "@/lib/gallery-media";
import { LazyVideo } from "@/components/ui/lazy-video";
import { useBookingModal } from "@/context/BookingModalContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export function GalleryGrid() {
  const { openBookingModal } = useBookingModal();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerRef = useRef<HTMLDivElement | null>(null);
  const selectedItem = selectedIndex !== null ? galleryMedia[selectedIndex] : null;

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!viewerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      viewerRef.current.requestFullscreen?.().catch(() => {});
    }
  };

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
          if (!open) {
            if (document.fullscreenElement) {
              document.exitFullscreen().catch(() => {});
            }
            setSelectedIndex(null);
          }
        }}
      >
        <DialogContent
          style={{ borderRadius: 0 }}
          className="max-w-6xl w-[95vw] overflow-hidden rounded-none border border-white/15 bg-black p-0 gap-0 text-white [&>button]:top-3 [&>button]:right-3 [&>button]:z-20 [&>button]:flex [&>button]:h-9 [&>button]:w-9 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:bg-black/55 [&>button]:text-white [&>button]:backdrop-blur-sm [&>button]:hover:bg-black/80"
        >
          {selectedItem && (
            <>
              <DialogTitle className="sr-only">{selectedItem.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                {(selectedIndex ?? 0) + 1} / {galleryMedia.length}
              </DialogDescription>

              <div
                ref={viewerRef}
                className="relative w-full h-[76vh] sm:h-[84vh] bg-black flex items-center justify-center overflow-hidden"
              >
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

                {/* Top-left counter pill */}
                <div
                  style={{ borderRadius: "6px" }}
                  className="absolute left-3 top-3 sm:left-4 sm:top-4 z-10 bg-black/60 px-3 py-1.5 text-xs font-medium tabular-nums text-white backdrop-blur-sm"
                >
                  {(selectedIndex ?? 0) + 1} / {galleryMedia.length}
                </div>

                {/* Prev / Next arrows overlaid on image */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous media"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next media"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Bottom subtle scrim for overlay buttons */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                />

                {/* Bottom-left Expand / Fullscreen button */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  style={{ borderRadius: "6px" }}
                  className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 inline-flex items-center gap-2 border border-white/20 bg-black/55 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {isFullscreen ? "Exit Fullscreen" : "Expand / Fullscreen"}
                  </span>
                </button>

                {/* Bottom-right Book a Tour & Inquire buttons */}
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      openBookingModal();
                    }}
                    style={{ borderRadius: "6px" }}
                    className="border border-white/20 bg-black/55 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
                  >
                    Book a Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      openBookingModal();
                    }}
                    style={{ borderRadius: "6px" }}
                    className="border border-white/20 bg-black/55 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
