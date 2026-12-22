"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Compass, Globe2 } from "lucide-react";

export function Footer() {
  const [times, setTimes] = useState<{ [city: string]: string }>({
    Zurich: "--:--",
    Stockholm: "--:--",
    Tokyo: "--:--",
    "New York": "--:--",
  });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setTimes({
        Zurich: now.toLocaleTimeString("en-GB", { timeZone: "Europe/Zurich", hour: "2-digit", minute: "2-digit" }),
        Stockholm: now.toLocaleTimeString("en-GB", { timeZone: "Europe/Stockholm", hour: "2-digit", minute: "2-digit" }),
        Tokyo: now.toLocaleTimeString("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" }),
        "New York": now.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" }),
      });
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <footer className="bg-neutral-900 text-[#f4f2ee] pt-24 pb-12 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* World Clocks Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-12 border-b border-white/10 font-mono text-xs">
          {Object.entries(times).map(([city, time]) => (
            <div key={city} className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                STUDIO // {city.toUpperCase()}
              </span>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xl font-light text-white">{time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Studio Statement & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400 block">
              JALASHAY RESORT ARCHITECTURAL PRACTICE
            </span>
            <p className="text-2xl sm:text-3xl font-light leading-relaxed max-w-xl text-neutral-200">
              Quiet dwellings engineered for eternity. Built with Austrian cross-laminated timber,
              flame-charred cedar, and calibrated passive thermal envelopes.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>HEADQUARTERS: BRIG-GLIS, CANTON OF VALAIS, SWITZERLAND</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
              THE MONOGRAPH DISPATCH
            </span>
            <p className="text-xs text-neutral-400 font-light">
              Receive quarterly architectural essays, new spatial release notifications, and available build slots.
            </p>

            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architectural.office@domain.com"
                className="w-full py-3.5 pl-4 pr-32 rounded-xl bg-neutral-800/80 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="absolute right-1.5 py-2 px-4 rounded-lg bg-white text-neutral-950 font-mono text-[10px] uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-colors"
              >
                {subscribed ? "JOINED" : "SUBSCRIBE"}
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                <Check className="w-3 h-3" /> Welcome to the JALASHAY RESORT Architectural Dispatch.
              </p>
            )}
          </div>
        </div>

        {/* Giant Monolithic Brand Display */}
        <div className="pt-8 overflow-hidden">
          <p className="text-[14vw] font-light leading-none tracking-tighter text-white/10 font-sans select-none text-center">
            JALASHAY RESORT
          </p>
        </div>

        {/* Bottom Legal and Certifications */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-400">
          <div className="flex items-center gap-4">
            <span>© 2026 JALASHAY RESORT ARCHITECTURAL DWELLINGS.</span>
            <span className="hidden md:inline">PASSIVHAUS INSTITUTE MEMBER</span>
            <span className="hidden md:inline">PEFC TIMBER CERTIFIED</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#spaces" className="hover:text-white transition-colors">
              SPACES
            </a>
            <a href="#explorer" className="hover:text-white transition-colors">
              EXPLORER
            </a>
            <a href="#process" className="hover:text-white transition-colors">
              PROCESS
            </a>
            <a href="#materials" className="hover:text-white transition-colors">
              MATERIALS
            </a>
            <a href="#journal" className="hover:text-white transition-colors">
              JOURNAL
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
