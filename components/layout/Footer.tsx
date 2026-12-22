"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { contactInfo } from "@/data/navigation";
import { useBooking } from "@/components/common/BookingContext";
import { JalashayCrest } from "@/components/common/IntroSplash";
import { smoothScrollTo } from "@/lib/utils";

const LEFT_LINKS = [
  { label: "About Us", href: "#introduction" },
  { label: "Cottages", href: "#hotels" },
  { label: "Dining & Meals", href: "#dining" },
  { label: "Daily Schedule", href: "#experiences" },
  { label: "Photo Gallery", href: "#gallery" },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBooking } = useBooking();
  const isHome = pathname === "/";

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNav = (href: string) => {
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    if (!isHome) {
      router.push(`/${href}`);
      return;
    }
    smoothScrollTo(href);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setFirstName("");
  };

  return (
    <footer className="relative bg-transparent text-[#F8F6F0]">
      {/* Organic Treeline & Resort Pavilion Silhouette Divider (transparent sky blends with any section above) */}
      <div className="pointer-events-none relative w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="xMidYMax slice"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-[84px] w-full sm:h-[110px] md:h-[130px]"
          aria-hidden="true"
        >
          {/* Distant gentle hills + tropical tree canopy */}
          <path
            d="M0,130 L0,96 C18,90 28,96 42,90 C54,84 62,74 78,76 C92,78 96,88 112,86 C128,84 134,68 156,68 C176,68 184,78 198,74 C212,70 220,56 244,54 C264,52 276,62 292,58 C306,54 316,44 334,46 C352,48 360,64 378,64 C394,64 402,52 418,56 C432,60 442,74 456,76 C474,78 486,62 504,64 C520,66 528,80 544,82 C558,84 568,78 582,84 C598,90 612,92 630,92 L650,92 C666,92 676,64 720,54 C764,64 774,92 790,92 L820,92 C836,92 848,76 864,74 C878,72 886,82 900,78 C914,74 922,52 948,50 C972,48 984,60 1000,56 C1016,52 1026,42 1048,46 C1068,50 1076,66 1094,64 C1110,62 1122,48 1144,50 C1164,52 1172,68 1188,68 C1204,68 1216,54 1236,56 C1254,58 1264,74 1280,72 C1298,70 1308,58 1328,62 C1346,66 1354,82 1372,82 C1388,82 1396,72 1412,76 C1424,80 1432,88 1440,86 L1440,130 Z"
            fill="#242421"
          />
          {/* Subtle gold architectural arch highlight on center cottage dome */}
          <path
            d="M684,92 C684,72 700,61 720,58 C740,61 756,72 756,92"
            fill="none"
            stroke="#A68A5B"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          <path
            d="M720,58 L720,92"
            fill="none"
            stroke="#A68A5B"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
        </svg>
      </div>

      {/* Main 3-Column Charcoal Footer Body */}
      <div className="bg-[var(--color-charcoal)] -mt-px">
        <div className="editorial-container py-14 sm:py-16 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-0 md:items-stretch">
            {/* Left Column: Navigation Links + Circular Social Icons */}
            <div className="md:col-span-3 md:pr-8 md:border-r md:border-[var(--color-gold)]/22 flex flex-col justify-between">
              <ul className="space-y-3">
                {LEFT_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleNav(link.href)}
                      className="text-sm font-medium tracking-[0.02em] text-[#F8F6F0]/90 transition-colors hover:text-[var(--color-gold-light)] cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={contactInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jalashay Resort Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/50 text-[#F8F6F0]/90 transition-colors hover:border-[var(--color-gold-light)] hover:bg-[var(--color-gold)] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href={contactInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jalashay Resort Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/50 text-[#F8F6F0]/90 transition-colors hover:border-[var(--color-gold-light)] hover:bg-[var(--color-gold)] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Center Column: Get Updates Newsletter */}
            <div className="md:col-span-6 md:px-10 lg:px-14 flex flex-col items-center justify-center text-center">
              <h2 className="font-display text-3xl sm:text-[2.15rem] font-normal tracking-[0.01em] text-[#F8F6F0]">
                Get Updates
              </h2>
              <p className="mt-2 max-w-sm font-display italic text-[1.05rem] leading-snug text-[#E9E2D5]/85">
                Subscribe to receive seasonal updates, day packages, and
                special announcements from Jalashay.
              </p>

              {subscribed ? (
                <div className="mt-6 w-full max-w-md rounded-md border border-[var(--color-gold)]/45 bg-[var(--color-gold)]/12 px-5 py-4 text-sm text-[var(--color-gold-light)]">
                  Thank you for subscribing. You will hear from Jalashay Resort soon.
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 w-full max-w-md space-y-3"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="*Email"
                    aria-label="Email address"
                    className="w-full rounded-[4px] border border-[#F8F6F0]/35 bg-transparent px-4 py-2.5 text-sm text-[#F8F6F0] placeholder:text-[#E9E2D5]/55 focus:border-[var(--color-gold-light)] focus:outline-none"
                  />
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="*First Name"
                      aria-label="First name"
                      className="flex-1 rounded-[4px] border border-[#F8F6F0]/35 bg-transparent px-4 py-2.5 text-sm text-[#F8F6F0] placeholder:text-[#E9E2D5]/55 focus:border-[var(--color-gold-light)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-[4px] bg-[var(--color-ivory)] px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-gold)] hover:text-white cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Contact Details + Crest Badge */}
            <div className="md:col-span-3 md:pl-8 md:border-l md:border-[var(--color-gold)]/22 flex flex-col justify-between md:items-end md:text-right">
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F8F6F0] transition-colors hover:text-[var(--color-gold-light)] cursor-pointer"
                >
                  <span>Send Us A Message</span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-gold-light)]" strokeWidth={1.6} />
                </button>

                <div className="pt-1 space-y-2 text-sm text-[#E9E2D5]/80 font-light">
                  <p>
                    <a
                      href={contactInfo.phoneHref}
                      className="transition-colors hover:text-white"
                    >
                      {contactInfo.phone}
                    </a>
                  </p>
                  <p className="leading-relaxed">
                    Near Panshet, Pune
                    <br />
                    Maharashtra 412107
                  </p>
                  <p>
                    <a
                      href={contactInfo.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold-light)] underline underline-offset-4 hover:text-white transition-colors"
                    >
                      Open in Maps
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-8 flex md:justify-end">
                <JalashayCrest className="h-16 w-16" stroke="#FFFFFF" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slightly Darker Copyright Strip */}
      <div className="bg-[#1A1A17] border-t border-white/6">
        <div className="editorial-container flex flex-col items-start justify-between gap-3 py-5 text-xs text-[#E9E2D5]/60 sm:flex-row sm:items-center">
          <p>© 2026 Jalashay Resort. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => handleNav("#offers")}
              className="transition-colors hover:text-[var(--color-gold-light)] cursor-pointer"
            >
              Cancellation Policy
            </button>
            <a
              href={contactInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-gold-light)]"
            >
              WhatsApp Reservations
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
