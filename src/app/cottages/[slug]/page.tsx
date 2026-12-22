import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COTTAGES, getCottageBySlug } from "@/data/cottages";
import { ArrowLeft, Check, Users } from "lucide-react";

export function generateStaticParams() {
  return COTTAGES.map((c) => ({ slug: c.slug }));
}

export default async function CottageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cottage = getCottageBySlug(slug);

  if (!cottage) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141715] pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
        <Link
          href="/cottages"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8a7552] hover:text-[#162822] transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Cottages &amp; Rates</span>
        </Link>

        {/* Hero Image */}
        <div className="relative h-[42vh] sm:h-[58vh] w-full overflow-hidden rounded-3xl shadow-xl border border-black/10">
          <Image
            src={cottage.image}
            alt={`${cottage.name} ${cottage.category}`}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Details & Rate Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.25em] text-[#8a7552]">
              <span>{cottage.category}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                {cottage.occupancy}
              </span>
            </div>

            <h1
              className="mt-2 text-4xl sm:text-6xl font-light text-[#162822] tracking-tight"
              style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
            >
              {cottage.name}
            </h1>
            <p className="mt-2 text-base sm:text-lg font-light text-[#7c6c4e]">
              {cottage.tagline}
            </p>
            <p className="mt-5 text-sm sm:text-base font-light text-neutral-700 leading-relaxed">
              {cottage.description}
            </p>

            <h2 className="mt-8 text-xs font-mono uppercase tracking-[0.22em] text-[#8a7552]">
              Included Amenities
            </h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cottage.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-2.5 text-sm font-light text-neutral-700"
                >
                  <Check className="h-4 w-4 text-[#1e3528] shrink-0" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly & Weekend Tariff Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white p-7 sm:p-8 border border-[#e6decb] shadow-lg">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8a7552]">
              NIGHTLY TARIFF
            </span>
            <h2
              className="mt-1 text-2xl font-light text-[#162822]"
              style={{ fontFamily: 'var(--font-serif, "Cormorant Garamond", Georgia, serif)' }}
            >
              Weekday &amp; Weekend Rates
            </h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-[#eee7d8]">
                <div>
                  <p className="text-sm font-medium text-[#162822]">Sun – Thu</p>
                  <p className="text-xs text-neutral-500">Weekday Rate</p>
                </div>
                <span className="text-xl font-semibold text-[#162822]">
                  {cottage.sunThuPrice}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-[#eee7d8]">
                <div>
                  <p className="text-sm font-medium text-[#162822]">Friday</p>
                  <p className="text-xs text-neutral-500">Weekend Eve</p>
                </div>
                <span className="text-xl font-semibold text-[#162822]">
                  {cottage.fridayPrice}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-[#162822]">Saturday</p>
                  <p className="text-xs text-neutral-500">Peak Weekend</p>
                </div>
                <span className="text-xl font-semibold text-[#162822]">
                  {cottage.saturdayPrice}
                </span>
              </div>
            </div>

            <Link
              href="/#hero"
              className="mt-7 block w-full rounded-full bg-[#1e3528] hover:bg-[#16271d] py-3.5 text-center text-xs font-mono uppercase tracking-widest text-white transition-colors"
            >
              Reserve {cottage.name}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
