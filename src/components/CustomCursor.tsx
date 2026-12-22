"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on non-touch devices
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power2.out",
      });

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest("button, a, input, select, textarea, [data-cursor]");
        if (interactive) {
          setIsPointer(true);
          const customText = interactive.getAttribute("data-cursor-text");
          if (customText) {
            setCursorText(customText);
          } else {
            setCursorText("");
          }
        } else {
          setIsPointer(false);
          setCursorText("");
        }
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Precision center dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-neutral-900 mix-blend-difference dark:bg-white pointer-events-none"
      />

      {/* Floating magnetic ring */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 flex items-center justify-center pointer-events-none rounded-full border border-neutral-900/40 dark:border-white/40 transition-all duration-300 ${
          isPointer
            ? cursorText
              ? "-ml-9 -mt-9 h-18 w-18 bg-neutral-900/90 text-white backdrop-blur-sm"
              : "-ml-6 -mt-6 h-12 w-12 bg-neutral-900/10 dark:bg-white/10"
            : "-ml-4 -mt-4 h-8 w-8"
        }`}
      >
        {cursorText && (
          <span className="text-[9px] font-mono uppercase tracking-widest text-center px-1 font-medium">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}

