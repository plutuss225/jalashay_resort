"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { resortHighlights } from "@/data/hotels";
import { LUXURY_EASE } from "@/lib/animations";

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(id);
    }

    const duration = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function ResortHighlights() {
  return (
    <section
      id="highlights"
      className="border-y border-[var(--color-border)] bg-[var(--color-sand-light)] py-14 md:py-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[var(--color-border)]">
          {resortHighlights.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: LUXURY_EASE,
              }}
              className="flex flex-col items-center text-center px-2 sm:px-4 lg:px-8"
            >
              <span className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-light text-[var(--color-gold-dark)]">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </span>
              <h3 className="mt-3 sm:mt-4 font-sans text-[0.65rem] sm:text-[0.72rem] font-medium uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[var(--color-charcoal)]">
                {item.label}
              </h3>
              <p className="mt-1.5 sm:mt-2 max-w-[20ch] sm:max-w-[22ch] text-[0.72rem] sm:text-xs leading-relaxed text-[var(--color-muted)]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
