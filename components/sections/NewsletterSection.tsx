"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LUXURY_EASE } from "@/lib/animations";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="border-t border-[var(--color-border)] bg-[var(--color-sand)] py-20 md:py-24"
    >
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow justify-center mb-4">
            The Jalashay Journal
          </span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] leading-tight text-[var(--color-charcoal)]">
            Private Invitations & Seasonal Stories
          </h2>
          <p className="mt-4 text-sm md:text-[0.95rem] leading-[1.8] font-light text-[var(--color-charcoal-soft)]">
            Subscribe to receive early access to private villa releases,
            seasonal dining collaborations, and wellness retreats.
          </p>

          {submitted ? (
            <div className="mt-9 inline-flex items-center gap-2.5 border border-[var(--color-gold)]/50 bg-[var(--color-ivory)] px-6 py-4 text-sm text-[var(--color-charcoal)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--color-gold)]" strokeWidth={1.6} />
              <span>Welcome to the Jalashay Journal. You are subscribed.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-9 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 border border-[var(--color-charcoal)]/20 bg-[var(--color-ivory)] px-5 py-3.5 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-gold)] focus:outline-none"
              />
              <button type="submit" className="btn-luxury shrink-0">
                <span>Subscribe</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
