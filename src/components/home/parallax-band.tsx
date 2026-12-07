"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

// Safe parallax for all browsers including iOS Safari.
// Uses position:absolute (not fixed) so the compositor doesn't crash on iOS
// when multiple parallax sections are on the same page.
// On desktop: JS scroll drives a gentle translateY shift.
// On iOS/mobile: static fill — no compositor issues, no JS scroll needed.

function useParallax() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(true); // default true (SSR-safe)

  useEffect(() => {
    // Detect iOS / small screens once after mount
    const ua = navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua);
    const mobile = ios || window.innerWidth < 768;
    setIsMobile(mobile);
    if (mobile) return; // skip scroll listener on mobile

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const el = sectionRef.current;
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
              setOffset(rect.top * -0.18);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount to set initial position
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { sectionRef, offset, isMobile };
}

export function ParallaxBand({
  image,
  kicker,
  title,
  sub,
}: {
  image?: string | StaticImageData;
  kicker: string;
  title: string;
  sub: string;
}) {
  const { sectionRef, offset, isMobile } = useParallax();

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-40 px-6 flex items-center justify-center overflow-hidden min-h-[75vh]"
    >
      {/* Background — lazy-loaded Image with position:absolute (iOS-safe, avoids eager CSS background fetch) */}
      {image && (
        <div
          className="absolute inset-0 w-full overflow-hidden"
          style={{
            transform: isMobile ? "none" : `translateY(${offset}px) scale(1.12)`,
            height: isMobile ? "100%" : "130%",
            top: isMobile ? "0" : "-15%",
            willChange: isMobile ? "auto" : "transform",
          }}
        >
          <Image
            src={image}
            alt={title}
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/50" />

      {/* Content */}
      <div className="relative text-center text-white px-6 max-w-3xl z-10">
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--gold)]">{kicker}</p>
        <h3 className="font-display text-5xl md:text-7xl mt-4 text-balance">{title}</h3>
        <p className="mt-6 text-white/85 font-light text-lg">{sub}</p>
      </div>
    </section>
  );
}
