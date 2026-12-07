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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            setIsInView(true);
            if (videoRef.current) {
              videoRef.current.play().catch(() => {});
            }
          } else {
            setIsInView(false);
            if (videoRef.current) {
              videoRef.current.pause();
            }
          }
        });
      },
      {
        rootMargin: "100px",
        threshold: 0.1,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [clickToPlay]);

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
          autoPlay={isInView}
          muted
          loop
          playsInline
          controls={clickToPlay}
          webkit-playsinline="true"
          preload="none"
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
