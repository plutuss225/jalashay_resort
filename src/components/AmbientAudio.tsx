"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const toggleAudio = () => {
    if (isPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.4);
        setTimeout(() => {
          setIsPlaying(false);
        }, 400);
      } else {
        setIsPlaying(false);
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Generate soothing organic brown-noise wind filter
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.5; // boost slightly
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;
      whiteNoise.loop = true;

      // Filter to simulate pine forest wind
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.Q.setValueAtTime(2.0, ctx.currentTime);

      // Subtle atmospheric resonant drone
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(110, ctx.currentTime); // A2 warm sub tone

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.015, ctx.currentTime);
      osc.connect(oscGain);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.05, ctx.currentTime, 1.2);

      whiteNoise.connect(filter);
      filter.connect(masterGain);
      oscGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      whiteNoise.start();
      osc.start();

      noiseNodeRef.current = whiteNoise;
      gainNodeRef.current = masterGain;

      setIsPlaying(true);
    } catch {
      console.warn("Web Audio not supported or blocked");
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      onClick={toggleAudio}
      className="group relative flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 px-3 py-1.5 text-[11px] font-mono tracking-wider transition-all duration-300 hover:border-black/30 dark:hover:border-white/30 backdrop-blur-md bg-white/40 dark:bg-black/30 text-neutral-800 dark:text-neutral-200"
      title="Toggle architectural ambient wind soundscape"
      aria-label="Toggle ambient atmosphere sound"
    >
      <span className="flex items-center gap-0.5 h-3">
        {isPlaying ? (
          <>
            <span className="w-0.5 h-3 bg-amber-700/80 animate-[pulse_1.2s_ease-in-out_infinite]" />
            <span className="w-0.5 h-2 bg-amber-700/80 animate-[pulse_0.8s_ease-in-out_infinite_0.2s]" />
            <span className="w-0.5 h-3.5 bg-amber-700/80 animate-[pulse_1.4s_ease-in-out_infinite_0.4s]" />
          </>
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
        )}
      </span>
      <span className="hidden sm:inline">
        {isPlaying ? "ATMOSPHERE: ACTIVE" : "ATMOSPHERE: MUTED"}
      </span>
      {isPlaying ? (
        <Volume2 className="w-3.5 h-3.5 text-amber-700" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-neutral-500 group-hover:text-neutral-800 dark:group-hover:text-neutral-200" />
      )}
    </button>
  );
}

