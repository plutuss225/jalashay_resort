"use client";

import React, { useState } from "react";
import { Volume2, ShieldCheck, Thermometer, Wind, CloudRain, Snowflake } from "lucide-react";

export function AcousticSimulator() {
  const [selectedScenario, setSelectedScenario] = useState<number>(1);

  const scenarios = [
    {
      name: "Nordic Pine Breeze",
      icon: <Wind className="w-4 h-4 text-emerald-500" />,
      exteriorDb: 42,
      exteriorDesc: "Gentle rustle of pine needles and soft ambient forest air",
      stillformDb: 18,
      conventionalDb: 34,
      stillformState: "Absolute Botanical Stillness",
    },
    {
      name: "Autumn Rainstorm",
      icon: <CloudRain className="w-4 h-4 text-blue-500" />,
      exteriorDb: 68,
      exteriorDesc: "Driving cold rain against exterior surfaces and roof canopy",
      stillformDb: 24,
      conventionalDb: 49,
      stillformState: "Subtle Warm Patter, Zero Vibration",
    },
    {
      name: "Alpine Blizzard & Gale",
      icon: <Snowflake className="w-4 h-4 text-cyan-400" />,
      exteriorDb: 86,
      exteriorDesc: "Severe 90 km/h gusts and sub-zero blizzard driving winds",
      stillformDb: 31,
      conventionalDb: 59,
      stillformState: "Library Whisper Quiet, Warm Floor Comfort",
    },
  ];

  const current = scenarios[selectedScenario];

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-black/10 dark:border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-amber-800 dark:text-amber-500 block mb-2">
            EXPERIENTIAL CALIBRATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-neutral-100">
            Acoustic & Thermal Inertia
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base mt-2 font-light">
            How Austrian 5-ply CLT and German triple-laminated acoustic glazing transform
            harsh exterior weather into unbroken interior tranquility.
          </p>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-neutral-200/60 dark:bg-neutral-800/60 border border-black/5 dark:border-white/5">
          {scenarios.map((sc, i) => (
            <button
              key={sc.name}
              onClick={() => setSelectedScenario(i)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                selectedScenario === i
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-md"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              }`}
            >
              {sc.icon}
              <span className="hidden sm:inline">{sc.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Sound & Thermal Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Exterior Weather Reading (4 Columns) */}
        <div className="lg:col-span-4 p-8 rounded-2xl bg-neutral-100/80 dark:bg-neutral-900/80 border border-black/10 dark:border-white/10 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">
              EXTERIOR CONDITION // TERRAIN SENSORS
            </span>
            <div className="flex items-center gap-2 mt-2">
              {current.icon}
              <h3 className="text-2xl font-light text-neutral-900 dark:text-neutral-100">
                {current.name}
              </h3>
            </div>
            <p className="text-xs text-neutral-500 mt-2 font-light leading-relaxed">
              {current.exteriorDesc}
            </p>
          </div>

          <div className="my-8 py-6 border-y border-black/10 dark:border-white/10 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono text-neutral-500 mb-1">
                <span>SOUND INTENSITY</span>
                <span className="text-neutral-900 dark:text-white font-semibold">
                  {current.exteriorDb} dB
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-neutral-300 dark:bg-neutral-700 overflow-hidden">
                <div
                  className="h-full bg-amber-600 transition-all duration-500"
                  style={{ width: `${(current.exteriorDb / 100) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>THERMAL CONDUCTIVITY:</span>
              <span className="text-red-500 font-medium">Extreme Exposure</span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>MEASURED AT SENSOR MAST (+4.2M)</span>
          </div>
        </div>

        {/* JALASHAY RESORT Calibrated Chamber (8 Columns) */}
        <div className="lg:col-span-8 p-8 rounded-2xl bg-neutral-900 text-white border border-neutral-800 shadow-2xl flex flex-col justify-between relative overflow-hidden">
          {/* Subtle acoustic sound wave background pattern */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-5 pointer-events-none flex items-center justify-around">
            {[40, 70, 90, 60, 100, 45, 80, 50, 95, 30, 85].map((h, i) => (
              <div
                key={i}
                className="w-1 bg-white rounded-full animate-pulse"
                style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1">
                  JALASHAY RESORT INTERIOR RESPONSE
                </span>
                <h3 className="text-3xl font-light">The Acoustic Decoupling Chamber</h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block">
                  PASSIVHAUS LEVEL
                </span>
                <span className="text-2xl font-light text-white font-mono">
                  {current.stillformDb} dB
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-300 mt-4 max-w-xl font-light leading-relaxed">
              Inside a JALASHAY RESORT residence, 160mm of cross-laminated timber combined with Schüco
              AWS 90.SI+ triple glazing dampens noise by over <span className="text-white font-medium">49 decibels</span>.
              The storm is visible in high definition through crystal-clear low-iron glass, but sonic chaos is entirely silenced.
            </p>
          </div>

          {/* Comparative Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8 relative z-10">
            {/* Sound Decoupling Bar */}
            <div className="p-4 rounded-xl bg-neutral-800/60 border border-white/10 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                INTERIOR NOISE LEVEL
              </span>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-light text-white font-mono">
                  {current.stillformDb} <span className="text-sm text-neutral-400">dB</span>
                </span>
                <span className="text-xs text-emerald-400 font-mono">
                  (-{current.exteriorDb - current.stillformDb} dB Dampened)
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-light">
                {current.stillformState}
              </p>
            </div>

            {/* Thermal Transmission U-Value */}
            <div className="p-4 rounded-xl bg-neutral-800/60 border border-white/10 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                ENVELOPE THERMAL TRANSMITTANCE
              </span>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-light text-white font-mono">
                  0.09 <span className="text-sm text-neutral-400">W/m²K</span>
                </span>
                <span className="text-xs text-amber-400 font-mono">
                  Passivhaus Premium
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-light">
                Continuous vacuum wood fiber insulation eliminating all thermal bridging.
              </p>
            </div>
          </div>

          {/* Comparison Against Conventional Construction */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400 relative z-10">
            <div className="flex items-center gap-3">
              <span className="text-neutral-500">STANDARD STICK-FRAME HOME:</span>
              <span className="text-neutral-300 font-medium">{current.conventionalDb} dB</span>
              <span className="text-neutral-500">|</span>
              <span className="text-neutral-500">U = 0.38 W/m²K</span>
            </div>

            <div className="flex items-center gap-2 text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>JALASHAY RESORT REDUCES HEAT LOSS BY 76%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

