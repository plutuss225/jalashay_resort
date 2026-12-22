import React from "react";
import Image from "next/image";
import Link from "next/link";
import { COTTAGES } from "@/data/cottages";
import { ArrowRight, Users } from "lucide-react";

export default function CottagesPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141715] pt-28 pb-24 px-6 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#8a7552]">
            JALASHAY RESORT // ACCOMMODATIONS
          </span>
          <h1
            className="mt-2 text-4xl sm:text-6xl font-light text-[#162822] tracking-tight"
            style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
          >
            Lakeside Cottages &amp; Rates
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-light text-neutral-600">
            Compare weekday (Sun–Thu) and weekend (Friday &amp; Saturday) tariffs across all four cottage categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COTTAGES.map((cottage) => (
            <article
              key={cottage.slug}
              className="group overflow-hidden rounded-2xl bg-white border border-[#e6decb] shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <Image
                    src={cottage.image}
                    alt={`${cottage.name} ${cottage.category}`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8a7552]">
                      {cottage.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-600">
                      <Users className="h-3.5 w-3.5 text-[#8a7552]" />
                      {cottage.occupancy}
                    </span>
                  </div>
                  <h2
                    className="mt-2 text-3xl font-light text-[#162822]"
                    style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
                  >
                    {cottage.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm font-light text-neutral-600 leading-relaxed">
                    {cottage.description}
                  </p>

                  {/* Pricing Grid */}
                  <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl bg-[#faf8f4] p-4 border border-[#eee7d8] text-center">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                        Sun – Thu
                      </span>
                      <span className="mt-1 block text-base sm:text-lg font-semibold text-[#162822]">
                        {cottage.sunThuPrice}
                      </span>
                    </div>
                    <div className="border-x border-[#e6decb]">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                        Friday
                      </span>
                      <span className="mt-1 block text-base sm:text-lg font-semibold text-[#162822]">
                        {cottage.fridayPrice}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                        Saturday
                      </span>
                      <span className="mt-1 block text-base sm:text-lg font-semibold text-[#162822]">
                        {cottage.saturdayPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <Link
                  href={`/cottages/${cottage.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1e3528] hover:bg-[#16271d] py-3 text-xs font-mono uppercase tracking-widest text-white transition-colors"
                >
                  <span>Explore {cottage.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
