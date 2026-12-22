"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { LUXURY_EASE } from "@/lib/animations";

interface ReviewItem {
  id: string;
  headline: string;
  quote: string;
  name: string;
  initials: string;
  occasion: string;
  rating: number;
  image?: string;
  alt?: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "aarav-meera",
    headline: "Magical Lakeside Wedding!",
    quote:
      "We hosted our wedding of 180 guests at Jalashay. The lakeside lawn backdrop during sunset was magical. The rooms were luxurious and the team went above and beyond.",
    name: "Aarav & Meera",
    initials: "AM",
    occasion: "Lakeside Wedding",
    rating: 5,
    image: "/images/pools/resort-lawn.webp",
    alt: "Manicured lakeside wedding lawn at Jalashay Resort, Panshet",
  },
  {
    id: "vikram-malhotra",
    headline: "Unforgettable Retreat!",
    quote:
      "A stunning retreat. The serene pool, the mango orchard (aamrai), and the delicious local menu made our weekend getaway unforgettable.",
    name: "Vikram Malhotra",
    initials: "VM",
    occasion: "Weekend Getaway",
    rating: 5,
    image: "/images/pools/lakeside-pool.webp",
    alt: "Serene lakeside pool at Jalashay Resort, Panshet",
  },
  {
    id: "priya-sharma",
    headline: "Outstanding Hospitality!",
    quote:
      "Outstanding hospitality and modern amenities. The peaceful lakeside location is perfect for deep-focus workshops and team bonding. Highly recommended!",
    name: "Priya Sharma",
    initials: "PS",
    occasion: "Corporate Retreat",
    rating: 5,
    image: "/images/hero/drone-view.jpg",
    alt: "Peaceful lakeside aerial view of Jalashay Resort, Panshet",
  },
  {
    id: "prashant",
    headline: "Great Location & Spacious Rooms",
    quote:
      "The resort has a beautiful location and a pleasant overall ambience. The rooms were spacious, clean, and well-maintained, which made the stay comfortable in terms of accommodation. However, the experience was disappointing when it came to hospitality and service. The staff support was very poor, and the overall hospitality did not meet expectations. The food quality was also below average and needs significant improvement. It's unfortunate that despite having such a good location and property, the poor service, food quality, and lack of proper support affected the overall experience. Overall: Great location, good and spacious rooms, but very poor hospitality, food quality, and customer service. There is considerable scope for improvement.",
    name: "Prashant",
    initials: "PR",
    
    occasion: "Google Review",
    rating: 5,
  },
  {
    id: "ganesh-dhanegave",
    headline: "Awesome View & Great Food!",
    quote:
      "The resort is Awesome 🤩 Best place to visit stay and enjoy the view from 🔝. Food is great too. Recommended to friends and family!",
    name: "Ganesh Dhanegave",
    initials: "GD",
    occasion: "Google Review",
    rating: 5,
  },
  {
    id: "adv-rishikesh-heda",
    headline: "Fantastic Resort & Prompt Service!",
    quote:
      "Fantastic resort !! we have been more than 50 people there. The owner and the staff and the everyone given very prompt service.Would love to come there again..!",
    name: "Adv Rishikesh Heda",
    initials: "RH",
    occasion: "Google Review",
    rating: 5,
  },
];

const QUOTE_PREVIEW_LIMIT = 180;

function ReviewQuote({
  quote,
  expanded,
  onToggle,
}: {
  quote: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const isLong = quote.length > QUOTE_PREVIEW_LIMIT;

  return (
    <div className="mt-3 flex flex-col items-center">
      <p
        className={`text-sm leading-[1.78] font-light text-[var(--color-charcoal-soft)] ${
          !expanded && isLong ? "line-clamp-4" : ""
        }`}
      >
        &ldquo;{quote}&rdquo;
      </p>
      {isLong && (
        <button
          type="button"
          onClick={onToggle}
          className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-gold-dark)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

export default function ReviewsSection() {
  const [offset, setOffset] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const orderedReviews = [
    REVIEWS[offset % REVIEWS.length],
    REVIEWS[(offset + 1) % REVIEWS.length],
    REVIEWS[(offset + 2) % REVIEWS.length],
  ];

  const handlePrev = () => {
    setDirection(-1);
    setOffset((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setOffset((prev) => (prev + 1) % REVIEWS.length);
  };

  const mobileCardVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 48 : -48,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -48 : 48,
    }),
  };

  return (
    <section
      id="reviews"
      className="section-space bg-[var(--color-ivory)] overflow-hidden"
    >
      <div className="editorial-container">
        {/* Top Pill Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-sand-light)] py-1.5 pl-1.5 pr-4">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-charcoal)] text-[var(--color-gold-light)]">
              <Quote className="h-3 w-3" strokeWidth={1.8} />
            </span>
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[var(--color-charcoal)]">
              Testimonials
            </span>
          </div>
        </div>

        {/* Centered Heading */}
        <h2 className="mt-5 text-center font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.015em] text-[var(--color-charcoal)]">
          What Our{" "}
          <em className="italic font-normal text-[var(--color-gold)]">
            Guests
          </em>{" "}
          Are Saying
        </h2>

        {/* Mobile: Single Visible Review Card with Swipe & Smooth Slide Transition */}
        <div className="mt-10 md:hidden">
          <AnimatePresence mode="wait" custom={direction}>
            {(() => {
              const active = REVIEWS[offset % REVIEWS.length];
              return (
                <motion.article
                  key={active.id}
                  custom={direction}
                  variants={mobileCardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  dragDirectionLock
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50 || info.velocity.x < -300) {
                      handleNext();
                    } else if (info.offset.x > 50 || info.velocity.x > 300) {
                      handlePrev();
                    }
                  }}
                  className="flex min-h-[460px] cursor-grab touch-pan-y select-none flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[0_14px_40px_rgba(36,36,33,0.05)] active:cursor-grabbing"
                >
                  {active.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--color-sand)]">
                      <Image
                        src={active.image}
                        alt={active.alt ?? active.name}
                        fill
                        sizes="92vw"
                        draggable={false}
                        className="pointer-events-none object-cover"
                      />
                    </div>
                  )}
                  <div
                    className={`flex flex-1 flex-col items-center px-2 pt-6 pb-3 text-center ${
                      !active.image ? "justify-center" : ""
                    }`}
                  >
                    <h3 className="font-display text-2xl font-medium text-[var(--color-charcoal)]">
                      {active.headline}
                    </h3>
                    <ReviewQuote
                      quote={active.quote}
                      expanded={!!expandedIds[active.id]}
                      onToggle={() => toggleExpanded(active.id)}
                    />
                    <div className="mt-auto flex items-center gap-3.5 pt-6">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/45 bg-[var(--color-sand-light)] font-display text-sm font-medium tracking-[0.06em] text-[var(--color-charcoal)]">
                        {active.initials}
                      </div>
                      <div className="text-left">
                        <span className="block text-sm font-medium text-[var(--color-charcoal)] leading-tight">
                          {active.name}
                        </span>
                        <span className="block text-[0.62rem] uppercase tracking-[0.18em] text-[var(--color-muted)] mt-0.5">
                          {active.occasion}
                        </span>
                        <div
                          className="mt-1 flex items-center gap-0.5"
                          aria-label={`${active.rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className={
                                sIdx < active.rating
                                  ? "h-3.5 w-3.5 fill-[var(--color-gold)] text-[var(--color-gold)]"
                                  : "h-3.5 w-3.5 text-[var(--color-border)]"
                              }
                              strokeWidth={1.2}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })()}
          </AnimatePresence>
        </div>

        {/* Desktop & Tablet: 3-Card Staggered Grid (middle card drops slightly) */}
        <div className="mt-14 hidden md:grid md:grid-cols-3 md:items-start gap-7 lg:gap-8">
          {orderedReviews.map((review, idx) => {
            const isCenter = idx === 1;
            return (
              <motion.article
                key={review.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={`group flex min-h-[490px] flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[0_14px_40px_rgba(36,36,33,0.05)] transition-shadow duration-400 hover:shadow-[0_22px_52px_rgba(36,36,33,0.09)] ${
                  isCenter ? "md:mt-10" : ""
                }`}
              >
                {/* Card Top Image (optional) */}
                {review.image && (
                  <div className="image-zoom-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--color-sand)]">
                    <Image
                      src={review.image}
                      alt={review.alt ?? review.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}

                {/* Review Content */}
                <div
                  className={`flex flex-1 flex-col items-center px-3 pt-6 pb-3 text-center ${
                    !review.image ? "justify-center" : ""
                  }`}
                >
                  <h3 className="font-display text-2xl font-medium text-[var(--color-charcoal)]">
                    {review.headline}
                  </h3>
                  <ReviewQuote
                    quote={review.quote}
                    expanded={!!expandedIds[review.id]}
                    onToggle={() => toggleExpanded(review.id)}
                  />

                  {/* Guest Attribution + 5 Gold Stars */}
                  <div className="mt-auto flex items-center gap-3.5 pt-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/45 bg-[var(--color-sand-light)] font-display text-sm font-medium tracking-[0.06em] text-[var(--color-charcoal)]">
                      {review.initials}
                    </div>
                    <div className="text-left">
                      <span className="block text-sm font-medium text-[var(--color-charcoal)] leading-tight">
                        {review.name}
                      </span>
                      <span className="block text-[0.62rem] uppercase tracking-[0.18em] text-[var(--color-muted)] mt-0.5">
                        {review.occasion}
                      </span>
                      <div
                        className="mt-1 flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className={
                              sIdx < review.rating
                                ? "h-3.5 w-3.5 fill-[var(--color-gold)] text-[var(--color-gold)]"
                                : "h-3.5 w-3.5 text-[var(--color-border)]"
                            }
                            strokeWidth={1.2}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Circular Prev / Next Controls + Mobile Counter */}
        <div className="mt-9 md:mt-12 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-charcoal)] text-white transition-colors hover:bg-[var(--color-gold)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>
          <span className="md:hidden text-xs tabular-nums tracking-[0.16em] text-[var(--color-muted)]">
            {offset + 1} / {REVIEWS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-charcoal)] text-white transition-colors hover:bg-[var(--color-gold)] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </section>
  );
}
