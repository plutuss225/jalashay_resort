"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseScrollAnimationOptions {
  y?: number;
  scale?: number;
  start?: string;
  scrub?: boolean | number;
}

export function useScrollParallax<T extends HTMLElement>({
  y = 48,
  scale,
  start = "top bottom",
  scrub = 1.1,
}: UseScrollAnimationOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -y / 2, ...(scale ? { scale } : {}) },
        {
          y: y / 2,
          ...(scale ? { scale: 1 } : {}),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start,
            end: "bottom top",
            scrub,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [y, scale, start, scrub]);

  return ref;
}
