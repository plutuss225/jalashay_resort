"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { hotels } from "@/data/hotels";
import { LUXURY_EASE } from "@/lib/animations";

interface BookingContextValue {
  openBooking: (preselected?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return ctx;
}

const BOOKING_OPTIONS = [
  ...hotels.map((h) => `${h.name} (${h.category})`),
  "Jalashay Day Package",
  "Full Meal Plan Upgrade",
];

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selection, setSelection] = useState(BOOKING_OPTIONS[0]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openBooking = useCallback((preselected?: string) => {
    if (preselected) {
      const match = BOOKING_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselected.toLowerCase())
      );
      if (match) setSelection(match);
    }
    setSubmitted(false);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/917378818818?text=${encodeURIComponent(
    [
      `Hello Jalashay Resort, I would like to book:`,
      `• Selection: ${selection}`,
      `• Name: ${fullName}`,
      `• Phone: ${phone}`,
      email ? `• Email: ${email}` : "",
      checkIn ? `• Check-in: ${checkIn}` : "",
      checkOut ? `• Check-out: ${checkOut}` : "",
      `• Guests: ${adults} Adults, ${childrenCount} Children`,
      notes ? `• Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setCheckIn("");
    setCheckOut("");
    setAdults(2);
    setChildrenCount(0);
    setNotes("");
    setSubmitted(false);
  };

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeBooking}
            className="lightbox-backdrop fixed inset-0 z-[120] flex items-center justify-center bg-black/65 p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-ivory)] text-[var(--color-charcoal)] shadow-[0_32px_90px_rgba(0,0,0,0.28)]"
            >
              {/* Header Bar */}
              <div className="flex items-start justify-between border-b border-[var(--color-border)] bg-[var(--color-sand-light)] px-6 py-5 sm:px-8">
                <div>
                  <span className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[var(--color-gold)]">
                    Jalashay Resort · Panshet
                  </span>
                  <h2
                    id="booking-modal-title"
                    className="mt-1 font-display text-2xl sm:text-3xl text-[var(--color-charcoal)]"
                  >
                    Reserve Your Stay
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  aria-label="Close booking form"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-dark)] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="max-h-[78vh] overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
                {submitted ? (
                  <div className="py-6 text-center">
                    <CheckCircle2
                      className="mx-auto h-11 w-11 text-[var(--color-gold)]"
                      strokeWidth={1.4}
                    />
                    <h3 className="mt-4 font-display text-3xl text-[var(--color-charcoal)]">
                      Booking Request Submitted
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--color-charcoal-soft)]">
                      Thank you, <strong className="font-medium text-[var(--color-charcoal)]">{fullName}</strong>. We have received your inquiry for{" "}
                      <strong className="font-medium text-[var(--color-charcoal)]">{selection}</strong>{" "}
                      ({adults} {adults === 1 ? "adult" : "adults"}
                      {childrenCount > 0 ? `, ${childrenCount} children` : ""}).
                      Our reservations team will contact you shortly on{" "}
                      <strong className="font-medium text-[var(--color-charcoal)]">{phone}</strong>.
                    </p>

                    <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[var(--color-charcoal)]"
                      >
                        <span>Send via WhatsApp</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          resetForm();
                          closeBooking();
                        }}
                        className="rounded-full border border-[var(--color-border)] px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-charcoal)] cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Cottage / Package Select */}
                    <div>
                      <label
                        htmlFor="booking-selection"
                        className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                      >
                        Select Cottage or Package
                      </label>
                      <div className="relative">
                        <select
                          id="booking-selection"
                          value={selection}
                          onChange={(e) => setSelection(e.target.value)}
                          className="w-full appearance-none rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 pr-10 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-gold)] focus:outline-none cursor-pointer"
                        >
                          {BOOKING_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-gold)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-gold)] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-gold)] focus:outline-none"
                      />
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-checkin"
                          className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                        >
                          Check-in Date
                        </label>
                        <input
                          id="booking-checkin"
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-gold)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-checkout"
                          className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                        >
                          Check-out Date
                        </label>
                        <input
                          id="booking-checkout"
                          type="date"
                          value={checkOut}
                          min={checkIn || undefined}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-gold)] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Guests */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
                          Adults
                        </span>
                        <div className="flex items-center justify-between rounded-lg border border-[var(--color-border)] bg-white px-3 py-2">
                          <button
                            type="button"
                            onClick={() => setAdults((a) => Math.max(1, a - 1))}
                            aria-label="Decrease adults"
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-charcoal)] hover:bg-[var(--color-sand-light)] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                          <span className="font-display text-xl tabular-nums">
                            {adults}
                          </span>
                          <button
                            type="button"
                            onClick={() => setAdults((a) => Math.min(20, a + 1))}
                            aria-label="Increase adults"
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-charcoal)] hover:bg-[var(--color-sand-light)] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
                          Children
                        </span>
                        <div className="flex items-center justify-between rounded-lg border border-[var(--color-border)] bg-white px-3 py-2">
                          <button
                            type="button"
                            onClick={() =>
                              setChildrenCount((c) => Math.max(0, c - 1))
                            }
                            aria-label="Decrease children"
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-charcoal)] hover:bg-[var(--color-sand-light)] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                          <span className="font-display text-xl tabular-nums">
                            {childrenCount}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setChildrenCount((c) => Math.min(12, c + 1))
                            }
                            aria-label="Increase children"
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-charcoal)] hover:bg-[var(--color-sand-light)] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="mb-1.5 block text-[0.64rem] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
                      >
                        Meal Plan / Special Requests
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Optional: Veg/Non-veg meal plan, pet info (₹500/pet), celebration notes..."
                        className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-gold)] focus:outline-none resize-none"
                      />
                    </div>

                   

                    {/* Submit */}
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[var(--color-charcoal)] cursor-pointer"
                    >
                      <span>Submit Booking Request</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
