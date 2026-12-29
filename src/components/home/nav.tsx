"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useBookingModal } from "@/context/BookingModalContext";

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const { openBookingModal } = useBookingModal();

  useEffect(() => {
    if (!isHome) return;
    let ticking = false;
    const on = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > window.innerHeight - 80);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", on, { passive: true });
    // Reset scroll state on mount/pathname change via rAF
    on();
    return () => window.removeEventListener("scroll", on);
  }, [isHome, pathname]);

  const alwaysScrolled = !isHome;
  const isLight = scrolled || alwaysScrolled;

  const closeMenu = () => {
    setMenuClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 300);
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (isHome) {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  const isVisible = !isHome || scrolled || menuOpen;

  return (
    <>
    <header
      className={`fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4 lg:px-6 transition-all duration-500 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-4 pointer-events-none"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-13 sm:h-14 rounded-full transition-all duration-500 ${isLight || menuOpen ? "bg-background/95 backdrop-blur-md border border-border/60 shadow-[var(--shadow-soft)]" : "bg-background/20 backdrop-blur-sm border border-white/20"}`}
      >
        <Link href="/" prefetch={false} className="flex items-center gap-2 z-50 shrink-0">
          <Image
            src="/Jalashay_Logo.webp"
            alt="Jalashay Resort"
            width={100}
            height={36}
            style={{ width: "auto" }}
            className={`h-8 sm:h-9 w-auto object-contain transition-all duration-300 ${!isLight && !menuOpen ? "brightness-0 invert" : ""}`}
            priority
          />
        </Link>
        <nav
          className={`hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-medium transition-colors ${isLight ? "text-foreground/80" : "text-white/90"}`}
        >
          <Link
            href={isHome ? "#stays" : "/#stays"}
            prefetch={false}
            onClick={(e) => handleScrollClick(e, "stays")}
            className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:scale-x-0 after:bg-[color:var(--gold)] after:transition-transform after:duration-300 hover:after:scale-x-100 transition"
          >
            Stays
          </Link>
          <Link
            href={isHome ? "#experiences" : "/#experiences"}
            prefetch={false}
            onClick={(e) => handleScrollClick(e, "experiences")}
            className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:scale-x-0 after:bg-[color:var(--gold)] after:transition-transform after:duration-300 hover:after:scale-x-100 transition"
          >
            Experiences
          </Link>
          <Link
            href={isHome ? "#gallery" : "/#gallery"}
            prefetch={false}
            onClick={(e) => handleScrollClick(e, "gallery")}
            className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:scale-x-0 after:bg-[color:var(--gold)] after:transition-transform after:duration-300 hover:after:scale-x-100 transition"
          >
            Gallery
          </Link>
          <Link
            href={isHome ? "#contact" : "/#contact"}
            prefetch={false}
            onClick={(e) => handleScrollClick(e, "contact")}
            className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:scale-x-0 after:bg-[color:var(--gold)] after:transition-transform after:duration-300 hover:after:scale-x-100 transition"
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4 z-50 shrink-0">
          <button
            onClick={() => openBookingModal()}
            className="btn-gold hover:[&]:btn-gold-hover whitespace-nowrap text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] px-3.5 sm:px-5 py-1.5 sm:py-2"
          >
            Book Now
          </button>
          <button
            onClick={() => {
              if (menuOpen && !menuClosing) closeMenu();
              else { setMenuOpen(true); setMenuClosing(false); }
            }}
            className={`h-9 w-9 rounded-full border md:hidden transition flex items-center justify-center cursor-pointer ${
              isLight || menuOpen
                ? "border-border/60 text-foreground hover:bg-secondary"
                : "border-white/35 text-white hover:bg-white/15"
            }`}
            aria-label={menuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — rendered outside transformed header for reliable full-viewport positioning */}
      {(menuOpen || menuClosing) && (
        <div
          className="fixed inset-0 z-40 md:hidden flex flex-col justify-center px-8 pt-24 pb-12"
          style={{
            backgroundColor: "var(--background)",
            animation: menuClosing
              ? "menuFadeOut 0.3s ease forwards"
              : "menuFadeIn 0.35s cubic-bezier(0.4,0,0.2,1) forwards",
          }}
        >
          {/* Gold decorative accent */}
          <div
            className="absolute top-1/2 left-6 -translate-y-1/2 w-px h-28 opacity-20"
            style={{ background: "var(--gradient-gold)" }}
          />

          <nav className="flex flex-col gap-2 text-center">
            {[
              { label: "Stays",       id: "stays" },
              { label: "Experiences", id: "experiences" },
          
              { label: "Gallery",     id: "gallery" },
              { label: "Contact",     id: "contact" },
            ].map(({ label, id }, i) => (
              <Link
                key={id}
                href={isHome ? `#${id}` : `/#${id}`}
                prefetch={false}
                onClick={(e) => {
                  closeMenu();
                  handleScrollClick(e, id);
                }}
                className="group relative py-3 text-xl uppercase tracking-[0.3em] font-medium hover:text-[color:var(--gold)] transition-colors duration-200"
                style={{
                  animation: menuClosing
                    ? "none"
                    : `menuItemIn 0.4s cubic-bezier(0.4,0,0.2,1) ${0.1 + i * 0.07}s both`,
                }}
              >
                <span className="relative z-10">{label}</span>
                <span
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-12 transition-all duration-300"
                  style={{ background: "var(--gradient-gold)" }}
                />
              </Link>
            ))}

            <div
              style={{
                animation: menuClosing
                  ? "none"
                  : `menuItemIn 0.4s cubic-bezier(0.4,0,0.2,1) 0.48s both`,
              }}
            >
              <button
                onClick={() => {
                  closeMenu();
                  openBookingModal();
                }}
                className="btn-gold hover:[&]:btn-gold-hover text-sm uppercase tracking-[0.2em] px-8 py-3.5 mt-10 w-full max-w-xs mx-auto block"
              >
                Book Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

