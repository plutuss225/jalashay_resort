"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface OverlapSectionProps {
  children: ReactNode;
  zIndex: number;
  className?: string;
}

export default function OverlapSection({
  children,
  zIndex,
  className = "",
}: OverlapSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateTop = () => {
      const vh = window.innerHeight;
      const height = el.offsetHeight;
      // Pin at top if shorter than viewport; otherwise pin once bottom reaches viewport bottom
      setStickyTop(Math.min(0, Math.round(vh - height)));
    };

    updateTop();

    const ro = new ResizeObserver(updateTop);
    ro.observe(el);
    window.addEventListener("resize", updateTop, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ zIndex, top: `${stickyTop}px` }}
      className={`sticky w-full shadow-[0_-20px_50px_rgba(20,20,18,0.14)] ${className}`}
    >
      {children}
    </div>
  );
}
