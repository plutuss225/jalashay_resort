"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { contactInfo, navigationItems } from "@/data/navigation";
import { smoothScrollTo } from "@/lib/utils";
import { LUXURY_EASE } from "@/lib/animations";
import { useBooking } from "@/components/common/BookingContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { openBooking } = useBooking();
  const isHome = pathname === "/";
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleNavigate = (href: string) => {
    onClose();
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    if (!isHome) {
      router.push(`/${href}`);
      return;
    }
    setTimeout(() => smoothScrollTo(href), 220);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[70] flex flex-col bg-[var(--color-charcoal)] text-white"
        >
          {/* Top Bar */}
          <div className="editorial-container flex h-[var(--header-height)] items-center justify-between border-b border-white/10">
            <div className="flex flex-col">
              <span className="font-display text-xl tracking-[0.26em] text-white">
                {contactInfo.brandName}
              </span>
              <span className="text-[0.55rem] uppercase tracking-[0.34em] text-[var(--color-gold-light)]">
                {contactInfo.tagline}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Nav Links */}
          <div className="editorial-container flex-1 overflow-y-auto py-10">
            <nav className="flex flex-col divide-y divide-white/10">
              {navigationItems.map((item, idx) => {
                const hasDropdown = Boolean(item.dropdown?.length);
                const isExpanded = expanded === item.label;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.06,
                      duration: 0.55,
                      ease: LUXURY_EASE,
                    }}
                    className="py-4"
                  >
                    {hasDropdown ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpanded(isExpanded ? null : item.label)
                          }
                          className="flex w-full items-center justify-between py-1 font-display text-3xl text-white transition-colors hover:text-[var(--color-gold-light)] cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-5 w-5 text-[var(--color-gold-light)] transition-transform duration-300 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            strokeWidth={1.5}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: LUXURY_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 flex flex-col gap-3 border-l border-[var(--color-gold)]/40 pl-4 pb-2">
                                {item.dropdown?.map((sub) => (
                                  <button
                                    key={sub.label}
                                    type="button"
                                    onClick={() => handleNavigate(sub.href)}
                                    className="text-left cursor-pointer group"
                                  >
                                    <span className="block text-sm uppercase tracking-[0.16em] text-white/90 group-hover:text-[var(--color-gold-light)] transition-colors">
                                      {sub.label}
                                    </span>
                                    <span className="block text-xs text-white/50 mt-0.5">
                                      {sub.description}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.href)}
                        className="block w-full py-1 text-left font-display text-3xl text-white transition-colors hover:text-[var(--color-gold-light)] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-10 pt-8 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openBooking();
                }}
                className="btn-luxury w-full"
              >
                Reserve Your Stay
              </button>
              <div className="mt-8 space-y-1.5 text-xs text-white/55">
                <p>{contactInfo.phone}</p>
                <p>{contactInfo.email}</p>
                <p>{contactInfo.address}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
