"use client";

import React, { useState } from "react";
import { Play, Pause } from "lucide-react";

interface VideoSlot {
  id: number;
  title: string;
  subtitle: string;
  src: string;
}

const INITIAL_SLOTS: VideoSlot[] = [
  {
    id: 1,
    title: "Lakeside Mornings",
    subtitle: "Jal Vihar Suite",
    src: "/videos/reel-1.mp4",
  },
  {
    id: 2,
    title: "Infinity Pool Dusk",
    subtitle: "Waterfront Deck",
    src: "/videos/reel-2.mp4",
  },
  {
    id: 3,
    title: "Family Retreat",
    subtitle: "Jal Niwas Cottage",
    src: "/videos/reel-3.mp4",
  },
  {
    id: 4,
    title: "Jalashay Aerials",
    subtitle: "Lakeside Sanctuary",
    src: "/Website_01.mp4",
  },
];

export function VerticalVideosSection() {
  const [mutedMap, setMutedMap] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  return (
    <section
      id="vertical-videos"
      className="relative w-full bg-[#f4f2ee] text-[#141715] py-20 sm:py-28 px-6 sm:px-12 lg:px-16 border-t border-black/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#7c6c4e]">
              REELS & MOMENTS // JALASHAY RESORT
            </span>
            <h2
              className="mt-3 text-3xl sm:text-5xl font-light tracking-tight text-[#141715]"
              style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
            >
              Stories in Motion
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-light text-neutral-600 leading-relaxed">
            Explore vertical resort stories or upload your own 9:16 clips directly into any frame below.
          </p>
        </div>

        {/* 4 Vertical Videos in a Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-950 shadow-xl border border-black/10"
            >
              <video
                key={slot.src}
                src={slot.src}
                autoPlay
                loop
                muted={mutedMap[slot.id] ?? true}
                playsInline
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle Bottom Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

              {/* Bottom Caption & Sound Toggle */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70 truncate">
                    {slot.subtitle}
                  </p>
                  <h3 className="text-base sm:text-lg font-light tracking-wide truncate">
                    {slot.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setMutedMap((prev) => ({
                      ...prev,
                      [slot.id]: !(prev[slot.id] ?? true),
                    }))
                  }
                  className="shrink-0 w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                  aria-label={mutedMap[slot.id] ? "Unmute video" : "Mute video"}
                >
                  {mutedMap[slot.id] ? (
                    <Play className="h-3.5 w-3.5 text-white" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 text-white" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
