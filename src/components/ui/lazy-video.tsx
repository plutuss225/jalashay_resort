"use client";

import { useEffect, useRef, useState } from "react";

interface LazyVideoProps {
  src: string;
  poster?: string;
  alt?: string;
  className?: string;
  containerClassName?: string;
  clickToPlay?: boolean;
}

export function LazyVideo({
  src,
  poster,
  alt = "",
  className = "",
  containerClassName = "",
  clickToPlay = false,
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (clickToPlay) return;
    const el = containerRef.current;
    if (!el) return;

    const isBot = /bot|crawl|spider|slurp|lighthouse|headless|bingpreview|facebookexternalhit|whatsapp/i.test(
      navigator.userAgent
    );
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    const saveData = Boolean(
      conn?.saveData || conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g"
    );
    if (isBot || saveData) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            setIsInView(true);
          } else {
            setIsInView(false);
          }
        });
      },
      {
        rootMargin: "0px",
        threshold: 0.25,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [clickToPlay]);

  // Play when visible in viewport; pause when out of view or tab hidden
  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoad || !video) return;

    if (isInView && !document.hidden) {
      video.muted = true;
      video.play().catch(() => {});
    } else {
      video.pause();
    }

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else if (isInView) {
        video.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [shouldLoad, isInView]);

  const handlePlayClick = () => {
    setShouldLoad(true);
    setIsInView(true);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-muted/40 ${containerClassName}`}
    >
      {shouldLoad ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          controls={clickToPlay}
          webkit-playsinline="true"
          preload="metadata"
          controlsList="nodownload noplaybackrate nofullscreen"
          disablePictureInPicture
          disableRemotePlayback
          className={`w-full h-full object-cover ${className}`}
          aria-label={alt}
          suppressHydrationWarning
        />
      ) : (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label={`Play ${alt || "video"}`}
          className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white/80 hover:text-white transition cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full border border-white/30 bg-black/40 flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg
              className="w-5 h-5 text-[color:var(--gold)] ml-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          {alt && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/70 px-4 text-center">
              {alt}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
