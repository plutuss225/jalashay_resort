"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { cn, smoothScrollTo } from "@/lib/utils";
import { JalashayCrest } from "@/components/common/IntroSplash";
import { useBooking } from "@/components/common/BookingContext";
import BookingButton from "./BookingButton";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBooking } = useBooking();
  const isHome = pathname === "/";

  const [scrollState, setScrollState] = useState<"idle" | "down" | "up">("idle");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      if (Math.abs(delta) < 4) return;

      if (currentY <= 80) {
        setScrollState("idle");
      } else if (delta > 0) {
        setScrollState("down");
      } else {
        setScrollState("up");
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const isVisible =
    mobileOpen || (isHome ? scrollState === "up" : scrollState !== "down");

  const handleLinkClick = (href: string) => {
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

  return (
    <>
      <header
        aria-hidden={!isVisible}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          isVisible
            ? "translate-y-0 opacity-100 pointer-events-auto bg-[var(--color-ivory)]/94 text-[var(--color-charcoal)] border-b border-[var(--color-border)] backdrop-blur-md shadow-[0_6px_30px_rgba(36,36,33,0.05)]"
            : "-translate-y-full opacity-0 pointer-events-none bg-transparent text-white border-b border-transparent"
        )}
      >
        <div className="editorial-container flex h-[var(--header-height)] items-center justify-between gap-6">
          {/* Left: Crest Logo */}
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex flex-col items-center leading-none group focus-visible:outline-none shrink-0"
            aria-label="Jalashay Resort Home"
          >
            <JalashayCrest
              className="h-12 w-12 md:h-14 md:w-14 transition-opacity group-hover:opacity-80"
              stroke="#242421"
            />
          </Link>

          {/* Center: Clean Direct Navigation Links (no hover dropdown) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-11"
          >
            {navigationItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                className="nav-underline inline-flex items-center font-display text-[1.08rem] font-normal tracking-[0.03em] text-[var(--color-charcoal)] hover:text-[var(--color-gold-dark)] transition-colors cursor-pointer"
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right: Pill Reserve Button + Mobile Hamburger Menu */}
          <div className="flex items-center gap-4 shrink-0">
            <BookingButton
              scrolled={true}
              onClick={() => openBooking()}
              className="hidden sm:inline-flex"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[var(--color-charcoal)] transition-opacity hover:opacity-75 lg:hidden cursor-pointer"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
