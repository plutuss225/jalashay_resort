"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { LUXURY_EASE } from "@/lib/animations";

const STATEMENT_TEXT =
  "Jalashay Resort is a curated retreat built for the most important moments of your life. From grand weddings on manicured lawns to quiet mornings under the mango canopy of our aamrai — every detail is crafted with intention.";

const WORDS = STATEMENT_TEXT.split(" ");
const TOTAL_CHARS = STATEMENT_TEXT.length;
const WORD_ENTRIES = WORDS.reduce<Array<{ word: string; startIndex: number }>>(
  (acc, word) => {
    const prev = acc[acc.length - 1];
    const startIndex = prev ? prev.startIndex + prev.word.length + 1 : 0;
    acc.push({ word, startIndex });
    return acc;
  },
  []
);

function ScrollChar({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export default function EstateVideoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 1.04]);

  return (
    <section
      id="estate-view"
      ref={sectionRef}
      className="relative z-10 h-[220vh] w-full bg-[var(--color-charcoal)] shadow-[0_-24px_60px_rgba(0,0,0,0.35)]"
    >
      {/* Sticky full-viewport lagoon stage */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
        {/* Full-bleed tropical lagoon & mountain coastline panorama */}
        <motion.div
          style={{ scale: imageScale }}
          suppressHydrationWarning
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/hero/estate-lagoon.jpg"
            alt="Crystal turquoise tropical lagoon, white sand beach, swaying palms, and mountain coastline"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Directional left-side scrim so white serif reads crisply while palms stay vibrant */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,28,38,0.68) 0%, rgba(10,28,38,0.44) 48%, rgba(10,28,38,0.14) 82%, rgba(10,28,38,0.08) 100%)",
            }}
          />

          {/* Soft bottom transition into the warm ivory introduction section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
            style={{
              background:
                "linear-gradient(to top, rgba(20,24,22,0.52) 0%, rgba(20,24,22,0.16) 50%, rgba(20,24,22,0) 100%)",
            }}
          />
        </motion.div>

        {/* Top spacer for balanced vertical framing below navbar */}
        <div className="h-24" aria-hidden="true" />

        {/* Left-Aligned Scroll-Linked Letter-by-Letter Reveal H1 */}
        <div className="editorial-container relative z-10 py-10">
          <h1
            aria-label={STATEMENT_TEXT}
            className="max-w-4xl text-left font-display text-[clamp(2rem,4.1vw,3.65rem)] leading-[1.24] font-light tracking-[-0.015em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
          >
            {WORD_ENTRIES.map(({ word, startIndex }, wordIdx) => (
              <span
                key={`w-${wordIdx}`}
                aria-hidden="true"
                className="inline-block whitespace-nowrap mr-[0.26em]"
              >
                {word.split("").map((char, charIdx) => {
                  const globalIdx = startIndex + charIdx;
                  const start = 0.04 + (globalIdx / TOTAL_CHARS) * 0.78;
                  const end = Math.min(start + 0.055, 0.94);

                  return (
                    <ScrollChar
                      key={`c-${wordIdx}-${charIdx}`}
                      char={char}
                      progress={scrollYProgress}
                      start={start}
                      end={end}
                    />
                  );
                })}
              </span>
            ))}
          </h1>
        </div>

        {/* Bottom left-aligned editorial bridge line */}
        <div className="editorial-container relative z-10 pb-10 sm:pb-12">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="text-left font-display text-[clamp(1.1rem,2vw,1.45rem)] font-light tracking-[0.02em] text-white/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.28)]"
          >
            The most holistic resort by the water
          </motion.p>
        </div>
      </div>
    </section>
  );
}
