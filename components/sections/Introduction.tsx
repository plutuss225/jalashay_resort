"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import AnimatedText from "@/components/common/AnimatedText";
import { useScrollParallax } from "@/hooks/useScrollAnimation";
import { smoothScrollTo } from "@/lib/utils";

export default function Introduction() {
  const parallaxRef = useScrollParallax<HTMLDivElement>({ y: 42 });
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;

    const tryPlay = () => {
      video.play().catch(() => {});
    };

    tryPlay();
    video.addEventListener("canplay", tryPlay);
    return () => {
      video.removeEventListener("canplay", tryPlay);
    };
  }, []);

  return (
    <section
      id="introduction"
      className="section-space relative overflow-hidden bg-[var(--color-ivory)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Text Column */}
          <div className="lg:col-span-5 lg:pr-6">
            <SectionHeading
              eyebrow="Panshet Backwaters"
              title="A Lake-Touch Retreat Built for Togetherness"
              description="Just ~1 hour from Pune and ~3 hours from Mumbai along the serene Panshet backwaters, Jalashay Resort brings together 23 lake-view cottages, three manicured lawns, and calm water views."
            />

            <AnimatedText delay={0.22}>
              <p className="mt-6 text-[0.95rem] leading-[1.85] font-light text-[var(--color-charcoal-soft)]">
                Whether you are hosting an intimate family getaway, a team
                retreat for up to 80 guests, or a celebration on the lawns,
                every stay pairs comfortable cottages with seasonal vegetarian
                and non-vegetarian buffet dining, lakeside sunsets, and warm
                evening traditions.
              </p>
            </AnimatedText>

            <AnimatedText delay={0.3} className="mt-9 flex flex-wrap items-center gap-8">
              <button
                type="button"
                onClick={() => smoothScrollTo("hotels")}
                className="luxury-link text-[var(--color-charcoal)] hover:text-[var(--color-gold-dark)] transition-colors"
              >
                <span>Our Four Cottages</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <span className="h-px w-10 bg-[var(--color-border)] hidden sm:block" />
              <span className="text-[0.68rem] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Panshet · ~1 Hr from Pune
              </span>
            </AnimatedText>
          </div>

          {/* Asymmetric Video + Image Composition */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden bg-[var(--color-sand)]">
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
                className="h-full w-full object-cover"
              >
                <source src="/images/hotels/jalashay-resort-lakeside-breeze.webm" type="video/webm" />
                <source src="/images/hotels/jalashay-resort-lakeside-breeze.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Floating secondary vignette with GSAP scroll parallax */}
            <div
              ref={parallaxRef}
              className="mt-6 sm:mt-0 sm:absolute sm:-bottom-10 sm:-left-10 sm:w-[44%] md:w-[38%] bg-[var(--color-ivory)] p-2.5 shadow-[0_24px_60px_rgba(36,36,33,0.14)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/hero/IMG_0049.JPG"
                  alt="Calm water horizon along Panshet backwaters"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 24vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 px-1 pb-1 text-[0.64rem] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Panshet Backwaters View
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
