"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { LUXURY_EASE } from "@/lib/animations";
import { smoothScrollTo } from "@/lib/utils";
import { JalashayCrest } from "@/components/common/IntroSplash";

const LINE_ONE = "Enchanted Land".split("");
const LINE_TWO_PREFIX = "of".split("");
const LINE_TWO_REST = "Blue and Green".split("");

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[var(--color-charcoal)]"
    >
      {/* Background Photo + looping demo.mp4 */}
      <div className="absolute inset-0">
        <div className="animate-ken-burns relative h-full w-full will-change-transform">
          <Image
            src="/images/hero/hero-sanctuary.jpg"
            alt="Jalashay Resort infinity pool and tropical horizon"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero/hero-sanctuary.jpg"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/videos/demo.mp4" type="video/mp4" />
          </video>
        </div>
        {/* Subtle atmospheric scrim so white text & crest stay luminous and readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/42 via-black/22 to-black/48" />
      </div>

      {/* Top-Center Auto-Drawing Crest Logo */}
      <div className="absolute top-10 sm:top-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-white">
        <JalashayCrest
          className="h-24 w-28 sm:h-28 sm:w-32 drop-shadow-[0_2px_14px_rgba(0,0,0,0.22)]"
          stroke="#FFFFFF"
          animateDraw
        />
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: LUXURY_EASE }}
          className="mt-1 text-[0.65rem] uppercase tracking-[0.42em] text-white"
        >
          Coastal Resort
        </motion.span>
      </div>

      {/* Centered Headline — scrolls naturally with the Hero into the next section */}
      <div className="relative z-10 mt-14 sm:mt-16 px-6 text-center">
        <h1
          aria-label="Enchanted Land of Blue and Green"
          className="font-display text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
        >
          {/* Line 1: Enchanted Land */}
          <span className="flex flex-wrap items-center justify-center overflow-hidden py-1">
            {LINE_ONE.map((char, idx) => (
              <motion.span
                key={`hl1-${idx}`}
                initial={{
                  opacity: 0,
                  y: idx % 2 === 0 ? 24 : 36,
                  rotate: idx % 2 === 0 ? -4 : 4,
                  filter: "blur(4px)",
                }}
                animate={{
                  opacity: 1,
                  y: [idx % 2 === 0 ? 20 : 28, -6, 1, 0],
                  rotate: [idx % 2 === 0 ? -3 : 3, 1, 0],
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.85,
                  delay: 0.9 + idx * 0.04,
                  ease: LUXURY_EASE,
                }}
                className="inline-block whitespace-pre text-[clamp(2.5rem,6.6vw,5.2rem)] leading-[1.04] font-normal tracking-[-0.015em]"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>

          {/* Line 2: of Blue and Green */}
          <span className="flex flex-wrap items-baseline justify-center overflow-hidden py-1">
            <span className="inline-flex items-baseline mr-2 sm:mr-3">
              {LINE_TWO_PREFIX.map((char, idx) => (
                <motion.span
                  key={`hl2p-${idx}`}
                  initial={{
                    opacity: 0,
                    y: 22,
                    rotate: -3,
                    filter: "blur(4px)",
                  }}
                  animate={{
                    opacity: 0.95,
                    y: [18, -5, 0],
                    rotate: [-2, 0],
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 1.48 + idx * 0.045,
                    ease: LUXURY_EASE,
                  }}
                  className="italic inline-block text-[clamp(1.5rem,3.8vw,3rem)] leading-[1.04] font-light"
                >
                  {char}
                </motion.span>
              ))}
            </span>

            <span className="inline-flex items-baseline">
              {LINE_TWO_REST.map((char, idx) => (
                <motion.span
                  key={`hl2r-${idx}`}
                  initial={{
                    opacity: 0,
                    y: idx % 2 === 0 ? 24 : 36,
                    rotate: idx % 2 === 0 ? -4 : 4,
                    filter: "blur(4px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: [idx % 2 === 0 ? 20 : 28, -6, 1, 0],
                    rotate: [idx % 2 === 0 ? -3 : 3, 1, 0],
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration: 0.85,
                    delay: 1.58 + idx * 0.04,
                    ease: LUXURY_EASE,
                  }}
                  className="inline-block whitespace-pre text-[clamp(2.5rem,6.6vw,5.2rem)] leading-[1.04] font-normal tracking-[-0.015em]"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </span>
        </h1>

        {/* Discover play cue */}
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          onClick={() => smoothScrollTo("estate-view")}
          aria-label="Explore resort story"
          className="mx-auto mt-6 inline-flex flex-col items-center gap-1.5 text-white/90 hover:text-white transition-colors cursor-pointer"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-white/10 backdrop-blur-xs transition-transform duration-300 hover:scale-105">
            <Play className="h-3.5 w-3.5 fill-white ml-0.5" strokeWidth={1.5} />
          </span>
          <span className="text-[0.65rem] tracking-[0.22em] uppercase">
            Discover
          </span>
        </motion.button>
      </div>

      {/* Bottom vertical dotted scroll cue */}
      <button
        type="button"
        onClick={() => smoothScrollTo("estate-view")}
        aria-label="Scroll down"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-white mb-1" />
        <span className="h-16 w-[1px] border-l border-dotted border-white/75" />
        <span className="relative -mb-14 flex h-28 w-28 items-start justify-center rounded-full border border-white/30 bg-white/12 backdrop-blur-[2px]">
          <span className="mt-5 h-7 w-7 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.55)]" />
        </span>
      </button>
    </section>
  );
}
