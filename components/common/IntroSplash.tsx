"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/animations";

export function JalashayCrest({
  className = "h-24 w-24",
  stroke = "#FFFFFF",
  animateDraw = false,
}: {
  className?: string;
  stroke?: string;
  animateDraw?: boolean;
}) {
  const pathProps = animateDraw
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
      }
    : {
        initial: { pathLength: 1, opacity: 1 },
        animate: { pathLength: 1, opacity: 1 },
      };

  return (
    <svg
      viewBox="0 0 140 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ornate arched canopy dome */}
      <motion.path
        d="M24 72 C24 38, 45 18, 70 18 C95 18, 116 38, 116 72"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pathProps}
        transition={{ duration: 1.1, ease: LUXURY_EASE }}
      />
      {/* Inner arch */}
      <motion.path
        d="M34 72 C34 45, 50 28, 70 28 C90 28, 106 45, 106 72"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeLinecap="round"
        {...pathProps}
        transition={{ duration: 1.0, delay: 0.15, ease: LUXURY_EASE }}
      />
      {/* Center lotus petal */}
      <motion.path
        d="M70 30 C59 45, 59 61, 70 72 C81 61, 81 45, 70 30 Z"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
        {...pathProps}
        transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
      />
      {/* Left lotus petal */}
      <motion.path
        d="M68 72 C52 69, 43 57, 45 43 C56 47, 64 58, 68 72 Z"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
        {...pathProps}
        transition={{ duration: 0.9, delay: 0.32, ease: LUXURY_EASE }}
      />
      {/* Right lotus petal */}
      <motion.path
        d="M72 72 C88 69, 97 57, 95 43 C84 47, 76 58, 72 72 Z"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
        {...pathProps}
        transition={{ duration: 0.9, delay: 0.32, ease: LUXURY_EASE }}
      />
      {/* Horizon water line */}
      <motion.path
        d="M18 78 C36 74, 52 82, 70 77 C88 72, 104 81, 122 77"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinecap="round"
        {...pathProps}
        transition={{ duration: 0.95, delay: 0.45, ease: LUXURY_EASE }}
      />
      {/* Crown finial dot */}
      <motion.circle
        cx="70"
        cy="12"
        r="2.2"
        fill={stroke}
        initial={animateDraw ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.95, ease: LUXURY_EASE }}
      />
      {/* Center wordmark */}
      <motion.text
        x="70"
        y="97"
        textAnchor="middle"
        fill={stroke}
        fontSize="14.5"
        letterSpacing="5.5"
        fontFamily="var(--font-serif-display), Georgia, serif"
        initial={animateDraw ? { opacity: 0, y: 6 } : { opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: LUXURY_EASE }}
      >
        JALASHAY
      </motion.text>
    </svg>
  );
}

const LINE_ONE = "Enchanted Land".split("");
const LINE_TWO_PREFIX = "of".split("");
const LINE_TWO_REST = "Blue and Green".split("");

export default function IntroSplash() {
  const [stage, setStage] = useState<"draw" | "wave" | "lift" | "done">("draw");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const quick = setTimeout(() => {
        window.dispatchEvent(new CustomEvent("jalashay-intro-done"));
        setStage("done");
      }, 100);
      return () => clearTimeout(quick);
    }

    document.body.style.overflow = "hidden";

    // Stage 1: Crest draws itself (0 - 1.3s)
    const waveTimer = setTimeout(() => setStage("wave"), 1250);
    // Stage 2: Full headline "Enchanted Land / of Blue and Green" waves in (1.25 - 3.45s)
    // Stage 3: Logo lifts to top-center & blue overlay fades out to reveal hero video/photo (3.55 - 4.55s)
    const liftTimer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent("jalashay-intro-done"));
      setStage("lift");
    }, 3550);
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = "";
      setStage("done");
    }, 4600);

    return () => {
      clearTimeout(waveTimer);
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const handleSkip = () => {
    document.body.style.overflow = "";
    window.dispatchEvent(new CustomEvent("jalashay-intro-done"));
    setStage("lift");
    setTimeout(() => setStage("done"), 600);
  };

  if (stage === "done") return null;

  const isLifting = stage === "lift";
  const showWave = stage === "wave" || stage === "lift";

  return (
    <AnimatePresence>
      <motion.div
        key="jalashay-intro-splash"
        aria-label="Jalashay Resort opening sequence"
        initial={{ opacity: 1 }}
        animate={{ opacity: isLifting ? 0 : 1 }}
        transition={{ duration: 1.0, ease: LUXURY_EASE }}
        className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#7BA9BF] text-white overflow-hidden select-none"
      >
        {/* Subtle luminous atmospheric sky gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(225,240,247,0.38)_0%,rgba(123,169,191,0)_60%),linear-gradient(180deg,#8CB8CC_0%,#7AA7BC_52%,#6A97AD_100%)]"
        />

        {/* Crest glides upward to align with Hero top-center crest */}
        <motion.div
          animate={
            isLifting
              ? { y: "-32vh", scale: 0.72, opacity: 0.95 }
              : { y: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="relative z-10 flex flex-col items-center"
        >
          <JalashayCrest
            className="h-28 w-36 sm:h-32 sm:w-40"
            stroke="#FFFFFF"
            animateDraw
          />
        </motion.div>

        {/* Full Two-Line Wavy Headline beneath the Crest */}
        <motion.div
          animate={{ opacity: isLifting ? 0 : 1, y: isLifting ? -12 : 0 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="relative z-10 mt-7 flex flex-col items-center px-6 text-center"
          aria-label="Enchanted Land of Blue and Green"
        >
          {/* Line 1: Enchanted Land */}
          <div className="flex flex-wrap items-center justify-center overflow-hidden py-1">
            {LINE_ONE.map((char, idx) => (
              <motion.span
                key={`l1-${idx}`}
                initial={{
                  opacity: 0,
                  y: idx % 2 === 0 ? 22 : 32,
                  rotate: idx % 2 === 0 ? -4 : 4,
                  filter: "blur(4px)",
                }}
                animate={
                  showWave
                    ? {
                        opacity: 1,
                        y: [idx % 2 === 0 ? 18 : 26, -6, 1, 0],
                        rotate: [idx % 2 === 0 ? -3 : 3, 1, 0],
                        filter: "blur(0px)",
                      }
                    : { opacity: 0, y: 22 }
                }
                transition={{
                  duration: 0.85,
                  delay: stage === "wave" ? idx * 0.042 : 0,
                  ease: LUXURY_EASE,
                }}
                className="font-display inline-block whitespace-pre text-[clamp(2rem,5.4vw,3.9rem)] leading-[1.06] font-normal tracking-[-0.015em] text-white"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>

          {/* Line 2: of Blue and Green */}
          <div className="flex flex-wrap items-baseline justify-center overflow-hidden py-1">
            <span className="inline-flex items-baseline mr-2 sm:mr-3">
              {LINE_TWO_PREFIX.map((char, idx) => (
                <motion.span
                  key={`l2p-${idx}`}
                  initial={{
                    opacity: 0,
                    y: 22,
                    rotate: -3,
                    filter: "blur(4px)",
                  }}
                  animate={
                    showWave
                      ? {
                          opacity: 0.95,
                          y: [18, -5, 0],
                          rotate: [-2, 0],
                          filter: "blur(0px)",
                        }
                      : { opacity: 0, y: 22 }
                  }
                  transition={{
                    duration: 0.8,
                    delay: stage === "wave" ? 0.58 + idx * 0.045 : 0,
                    ease: LUXURY_EASE,
                  }}
                  className="font-display italic inline-block text-[clamp(1.25rem,3.1vw,2.35rem)] leading-[1.06] font-light text-white"
                >
                  {char}
                </motion.span>
              ))}
            </span>

            <span className="inline-flex items-baseline">
              {LINE_TWO_REST.map((char, idx) => (
                <motion.span
                  key={`l2r-${idx}`}
                  initial={{
                    opacity: 0,
                    y: idx % 2 === 0 ? 24 : 34,
                    rotate: idx % 2 === 0 ? -4 : 4,
                    filter: "blur(4px)",
                  }}
                  animate={
                    showWave
                      ? {
                          opacity: 1,
                          y: [idx % 2 === 0 ? 20 : 28, -6, 1, 0],
                          rotate: [idx % 2 === 0 ? -3 : 3, 1, 0],
                          filter: "blur(0px)",
                        }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: stage === "wave" ? 0.68 + idx * 0.04 : 0,
                    ease: LUXURY_EASE,
                  }}
                  className="font-display inline-block whitespace-pre text-[clamp(2rem,5.4vw,3.9rem)] leading-[1.06] font-normal tracking-[-0.015em] text-white"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-8 right-6 md:right-12 border-b border-white/40 pb-1 text-[0.62rem] uppercase tracking-[0.26em] text-white/85 hover:border-white hover:text-white transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
