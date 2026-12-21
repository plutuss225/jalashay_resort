"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Baby,
  BedDouble,
  Bike,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Eye,
  PawPrint,
  ShieldCheck,
  Trees,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/common/BackToTop";
import { hotels, type CottageAmenity, type HotelItem } from "@/data/hotels";
import { contactInfo } from "@/data/navigation";
import { LUXURY_EASE } from "@/lib/animations";
import { useBooking } from "@/components/common/BookingContext";

function AmenityIcon({ type }: { type: CottageAmenity["icon"] }) {
  const cls = "h-4 w-4 shrink-0 text-[var(--color-gold)]";
  switch (type) {
    case "view":
      return <Eye className={cls} strokeWidth={1.5} />;
    case "bed":
      return <BedDouble className={cls} strokeWidth={1.5} />;
    case "wifi":
      return <Wifi className={cls} strokeWidth={1.5} />;
    case "pool":
      return <Waves className={cls} strokeWidth={1.5} />;
    case "lawn":
      return <Trees className={cls} strokeWidth={1.5} />;
    case "tea":
      return <Coffee className={cls} strokeWidth={1.5} />;
    case "pets":
      return <PawPrint className={cls} strokeWidth={1.5} />;
    case "cycle":
      return <Bike className={cls} strokeWidth={1.5} />;
    case "family":
      return <Baby className={cls} strokeWidth={1.5} />;
    default:
      return <ShieldCheck className={cls} strokeWidth={1.5} />;
  }
}

export default function CottageDetailPage({ cottage }: { cottage: HotelItem }) {
  const { openBooking } = useBooking();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const otherCottages = hotels.filter((h) => h.id !== cottage.id);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? null : (p + 1) % cottage.gallery.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((p) =>
          p === null ? null : (p - 1 + cottage.gallery.length) % cottage.gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, cottage.gallery.length]);

  const activePhoto = lightboxIdx !== null ? cottage.gallery[lightboxIdx] : null;

  return (
    <>
      <Header />

      <main className="bg-[var(--color-ivory)] pt-[var(--header-height)]">
        {/* Top Cottage Hero Image Banner */}
        <section className="relative h-[50vh] min-h-[360px] max-h-[560px] w-full overflow-hidden bg-[var(--color-charcoal)]">
          <Image
            src={cottage.image}
            alt={cottage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/28 to-black/20" />
          <div className="editorial-container relative z-10 flex h-full flex-col justify-end pb-10 sm:pb-14 text-white">
            <Link
              href="/#hotels"
              className="mb-4 inline-flex w-fit items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-white/85 transition-colors hover:text-[var(--color-gold-light)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>All Cottages</span>
            </Link>
            <span className="text-[0.68rem] uppercase tracking-[0.26em] text-[var(--color-gold-light)]">
              {cottage.category} · {cottage.highlight}
            </span>
            <h1 className="mt-2 font-display text-[clamp(2.5rem,5.5vw,4.4rem)] leading-[1.04] font-normal text-white">
              {cottage.name}
            </h1>
          </div>
        </section>

        {/* Description, Occupancy, Amenities + Sticky Tariff Card */}
        <section className="editorial-container py-14 md:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Main Content */}
            <div className="lg:col-span-8">
              <div>
                <h2 className="font-display text-3xl sm:text-[2.15rem] text-[var(--color-charcoal)]">
                  Room Description
                </h2>
                <p className="mt-4 max-w-2xl text-[0.96rem] leading-[1.85] font-light text-[var(--color-charcoal-soft)]">
                  {cottage.longDescription}
                </p>

                <div className="mt-7 border-b border-[var(--color-border)] pb-7">
                  <span className="block text-[0.64rem] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Occupancy
                  </span>
                  <p className="mt-1.5 font-display text-2xl text-[var(--color-charcoal)]">
                    {cottage.occupancyDetail}
                  </p>
                </div>
              </div>

              {/* Amenities */}
              <div className="mt-9">
                <h2 className="font-display text-2xl sm:text-[1.85rem] text-[var(--color-charcoal)]">
                  Amenities
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {cottage.amenities.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 text-sm text-[var(--color-charcoal-soft)]"
                    >
                      <AmenityIcon type={item.icon} />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Tariff Per Night Card */}
            <div className="lg:col-span-4">
              <div className="sticky top-[calc(var(--header-height)+24px)] rounded-xl border border-[var(--color-border)] bg-white p-7 shadow-[0_18px_45px_rgba(36,36,33,0.06)]">
                <span className="block text-[0.64rem] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  Tariff Per Night (Sun–Thu)
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-medium text-[var(--color-charcoal)]">
                    {cottage.tariffs.sunThu}
                  </span>
                  <span className="text-xs text-[var(--color-muted)]">
                    / night
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--color-muted)]">
                  {cottage.occupancy} · {cottage.subtitle}
                </p>

                <div className="mt-5 space-y-2 border-y border-[var(--color-border)] py-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--color-muted)]">Sun–Thu</span>
                    <span className="font-medium text-[var(--color-charcoal)]">
                      {cottage.tariffs.sunThu}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-muted)]">Friday</span>
                    <span className="font-medium text-[var(--color-charcoal)]">
                      {cottage.tariffs.friday}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-muted)]">Saturday</span>
                    <span className="font-medium text-[var(--color-gold-dark)]">
                      {cottage.tariffs.saturday}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openBooking(cottage.name)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-6 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[var(--color-charcoal)] cursor-pointer"
                >
                  <span>Request Booking</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </button>

                <p className="mt-4 text-center text-[0.72rem] text-[var(--color-muted)]">
                  Or call{" "}
                  <a
                    href={contactInfo.phoneHref}
                    className="underline hover:text-[var(--color-charcoal)]"
                  >
                    {contactInfo.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Room Tariffs & Policies */}
        <section className="border-t border-[var(--color-border)] bg-[var(--color-sand-light)]/55 py-14 md:py-20">
          <div className="editorial-container">
            <h2 className="font-display text-3xl sm:text-[2.2rem] text-[var(--color-charcoal)]">
              Room Tariffs &amp; Policies
            </h2>
            <p className="mt-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Per room, per night · 23 lake-view cottages · Up to 80 guests · Stay + Breakfast + GST
            </p>

            {/* 3-Tier Tariff Table */}
            <div className="mt-7 overflow-x-auto rounded-xl border border-[var(--color-border)] bg-white">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="border-b border-[var(--color-border)] bg-[var(--color-ivory)] text-[0.64rem] uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Cottage Type</th>
                    <th className="px-6 py-4 font-medium">Base Occupancy</th>
                    <th className="px-6 py-4 text-right font-medium">Sun–Thu</th>
                    <th className="px-6 py-4 text-right font-medium">Friday</th>
                    <th className="px-6 py-4 text-right font-medium">Saturday</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="text-[var(--color-charcoal)]">
                    <td className="px-6 py-5 font-medium">
                      {cottage.name}{" "}
                      <span className="ml-2 text-xs font-normal uppercase tracking-[0.14em] text-[var(--color-muted)]">
                        {cottage.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-[var(--color-charcoal-soft)]">
                      {cottage.occupancy}
                    </td>
                    <td className="px-6 py-5 text-right font-display text-xl">
                      {cottage.tariffs.sunThu}
                    </td>
                    <td className="px-6 py-5 text-right font-display text-xl">
                      {cottage.tariffs.friday}
                    </td>
                    <td className="px-6 py-5 text-right font-display text-xl text-[var(--color-gold-dark)]">
                      {cottage.tariffs.saturday}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Two-Column Policies & Meal Plan Cards */}
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-7">
                <h3 className="font-display text-2xl text-[var(--color-gold-dark)]">
                  Meal Plans &amp; Add-ons
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm text-[var(--color-charcoal-soft)]">
                  <li className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)]/70 pb-3">
                    <span>Full Meal Plan (Veg) — Lunch, High Tea, Dinner</span>
                    <span className="shrink-0 font-medium text-[var(--color-charcoal)]">
                      ₹1,500
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)]/70 pb-3">
                    <span>Full Meal Plan (Non-Veg) — Lunch, High Tea, Dinner</span>
                    <span className="shrink-0 font-medium text-[var(--color-charcoal)]">
                      ₹1,650
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)]/70 pb-3">
                    <span>Individual Lunch or Dinner Add-on</span>
                    <span className="shrink-0 font-medium text-[var(--color-charcoal)]">
                      ₹750 / guest
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4">
                    <span>Pet Charge (not allowed in dining area)</span>
                    <span className="shrink-0 font-medium text-[var(--color-charcoal)]">
                      ₹500 / pet
                    </span>
                  </li>
                </ul>
                <p className="mt-4 text-xs text-[var(--color-muted)]">
                  GST applicable on room tariffs and meal plans. Breakfast (8:30 – 10:00 AM) is included with every cottage stay.
                </p>
              </div>

              <div className="rounded-xl border border-[var(--color-border)] bg-white p-7">
                <h3 className="font-display text-2xl text-[var(--color-gold-dark)]">
                  Important Policies
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--color-charcoal-soft)]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                    <span>
                      <strong className="font-medium text-[var(--color-charcoal)]">Payment:</strong>{" "}
                      50% advance to confirm your booking; balance payable at check-in.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                    <span>
                      <strong className="font-medium text-[var(--color-charcoal)]">Cancellation:</strong>{" "}
                      No refunds. Dates may be postponed up to 6 months with prior notice.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                    <span>
                      <strong className="font-medium text-[var(--color-charcoal)]">Timings:</strong>{" "}
                      Check-in 2:00 PM (early check-in subject to availability) · Check-out 11:00 AM.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                    <span>
                      <strong className="font-medium text-[var(--color-charcoal)]">Connectivity:</strong>{" "}
                      Wi-Fi available on property. Jio &amp; Vi work well; Airtel signal is weak.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Room Details Gallery (2-column rounded grid matching screenshot) */}
        <section className="editorial-container py-16 md:py-22">
          <div className="text-center">
            <h2 className="font-display text-3xl sm:text-[2.4rem] text-[var(--color-charcoal)]">
              Room Details Gallery
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Click any photograph to view in full screen
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
            {cottage.gallery.map((img, idx) => (
              <motion.button
                key={img.src + idx}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: (idx % 2) * 0.08, ease: LUXURY_EASE }}
                className="image-zoom-frame group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--color-sand)] text-left cursor-pointer"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-5 text-sm font-medium text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  {img.caption}
                </span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Explore Other Cottages */}
        <section className="border-t border-[var(--color-border)] bg-[var(--color-sand-light)] py-16">
          <div className="editorial-container">
            <h2 className="font-display text-3xl text-[var(--color-charcoal)]">
              Explore Other Cottages
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherCottages.map((other) => (
                <Link
                  key={other.id}
                  href={other.href}
                  className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-white transition-shadow hover:shadow-[0_18px_40px_rgba(36,36,33,0.08)]"
                >
                  <div className="image-zoom-frame relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-sand)]">
                    <Image
                      src={other.image}
                      alt={other.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                        {other.category}
                      </span>
                      <span className="mt-1 block font-display text-2xl text-[var(--color-charcoal)] group-hover:text-[var(--color-gold-dark)] transition-colors">
                        {other.name}
                      </span>
                    </div>
                    <span className="text-right">
                      <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-[var(--color-muted)]">
                        From
                      </span>
                      <span className="font-display text-lg text-[var(--color-charcoal)]">
                        {other.tariffs.sunThu}
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="lightbox-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[var(--color-gold-light)] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(
                  (lightboxIdx - 1 + cottage.gallery.length) % cottage.gallery.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[var(--color-gold-light)] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % cottage.gallery.length);
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[var(--color-gold-light)] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="92vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-white">
                <p className="font-display text-xl">{activePhoto.caption}</p>
                <span className="text-xs text-white/60">
                  {lightboxIdx + 1} / {cottage.gallery.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
