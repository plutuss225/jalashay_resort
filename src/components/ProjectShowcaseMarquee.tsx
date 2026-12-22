"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface ProjectSpace {
  category: string;
  headline: string;
  headlineBreak: string;
  description: string;
  tags: string;
  image: string;
}

export interface ProjectShowcaseData {
  id: string;
  projectNumber: string;
  totalProjects: string;
  title: string;
  subtitle: string;
  location: string;
  region: string;
  marqueeText: string;
  spacesLabel: string;
  spaces: [ProjectSpace, ProjectSpace, ProjectSpace];
}

export const PROJECTS_DATA: ProjectShowcaseData[] = [
  {
    id: "resort-experiences",
    projectNumber: "01",
    totalProjects: "02",
    title: "Experiences at Jalashay",
    subtitle: "Curated Lakeside Rituals",
    location: "Jalashay Resort",
    region: "EXPERIENCES · 2026",
    marqueeText: "JALASHAY RESORT   EXPERIENCES   LAKESIDE RITUALS   JALASHAY RESORT   ",
    spacesLabel: "CURATED EXPERIENCES",
    spaces: [
      {
        category: "DAWN & DUSK KAYAKING",
        headline: "Glide across",
        headlineBreak: "still waters.",
        description:
          "Paddle through calm, misty coves at golden hour with guided lakeside trails surrounded by forested hills and birdsong.",
        tags: "GUIDED KAYAKING · SUNSET CRUISE · LAKEFRONT",
        image: "/images/og/WhatsApp Image 2026-12-21 at 20.05.24.jpeg",
      },
      {
        category: "BONFIRE & STARGAZING",
        headline: "Evenings by",
        headlineBreak: "the firelight.",
        description:
          "Unwind on our stone waterfront terrace with warm lantern glow, acoustic melodies, and a canopy of stars reflected in the lake.",
        tags: "WATERFRONT TERRACE · BONFIRE LOUNGE · STARGAZING",
        image: "/images/og/WhatsApp Image 2026-12-21 at 20.05.56.jpeg",
      },
      {
        category: "HOLISTIC SPA & YOGA",
        headline: "Stillness meets",
        headlineBreak: "the morning mist.",
        description:
          "Begin your day on our open-air teak deck with restorative breathwork, Ayurvedic rituals, and panoramic views of the water.",
        tags: "WATERFRONT YOGA · AYURVEDIC SPA · WELLNESS",
        image: "/images/og/WhatsApp Image 2026-12-21 at 20.06.09.jpeg",
      },
    ],
  },
  {
    id: "resort-weddings",
    projectNumber: "02",
    totalProjects: "02",
    title: "Weddings at Jalashay",
    subtitle: "Waterfront Celebrations",
    location: "Jalashay Resort",
    region: "WEDDINGS · 2026",
    marqueeText: "JALASHAY RESORT   WEDDINGS & CELEBRATIONS   WATERFRONT MANDAP   ",
    spacesLabel: "WEDDING EXPERIENCES",
    spaces: [
      {
        category: "WATERFRONT MANDAP",
        headline: "Vows framed",
        headlineBreak: "by the horizon.",
        description:
          "Exchange vows beneath a bespoke floral mandap on our manicured lakeside lawn as golden-hour light shimmers across the water.",
        tags: "LAKESIDE LAWN · CUSTOM MANDAP · SUNSET CEREMONY",
        image: "/images/wedding/WhatsApp Image 2026-12-21 at 20.15.17.jpeg",
      },
      {
        category: "SANGEET & LAWN GALA",
        headline: "Celebrate under",
        headlineBreak: "the open sky.",
        description:
          "Host unforgettable sangeet nights and cocktail soirées beside the infinity pool with custom lighting, music, and lakeside views.",
        tags: "POOLSIDE GALA · FAIRY-LIGHT CANOPY · PRIVATE BUYOUT",
        image: "/images/wedding/WhatsApp Image 2026-12-21 at 20.16.31.jpeg",
      },
      {
        category: "CANDLELIT RECEPTION",
        headline: "Timeless feasts",
        headlineBreak: "by the shore.",
        description:
          "Gather your loved ones for an intimate candlelit banquet featuring curated regional cuisine, floral tablescapes, and warm hospitality.",
        tags: "BANQUET DINING · CURATED MENUS · LAKESIDE",
        image: "/images/wedding/WhatsApp Image 2026-12-21 at 20.16.33.jpeg",
      },
    ],
  },
];

interface SingleProjectShowcaseProps {
  project: ProjectShowcaseData;
  onOpenCommission?: () => void;
}

function SingleProjectShowcase({ project, onOpenCommission }: SingleProjectShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);

  // Marquee & prompt refs
  const marqueeTrack1Ref = useRef<HTMLDivElement>(null);
  const marqueeTrack2Ref = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const projectBadgeRef = useRef<HTMLDivElement>(null);

  // Dynamic Animated Floating Cards
  const card1Ref = useRef<HTMLDivElement>(null); // Space 1 (Starts cropped on marquee -> Fullscreen -> Docks Center -> Top-Left)
  const card2Ref = useRef<HTMLDivElement>(null); // Space 2 (Starts bottom-right -> Docks Center -> Top-Left)
  const card3Ref = useRef<HTMLDivElement>(null); // Space 3 (Starts bottom-right -> Docks Center)

  // Position Anchor Refs in DOM Layout
  const centerPlaceholderRef = useRef<HTMLDivElement>(null);
  const topLeftPlaceholderRef = useRef<HTMLDivElement>(null);
  const bottomRightPlaceholderRef = useRef<HTMLDivElement>(null);

  // Editorial Section View & UI Refs
  const editorialSectionRef = useRef<HTMLDivElement>(null);
  const textRoom1Ref = useRef<HTMLDivElement>(null);
  const textRoom2Ref = useRef<HTMLDivElement>(null);
  const textRoom3Ref = useRef<HTMLDivElement>(null);
  const counterRoom1Ref = useRef<HTMLSpanElement>(null);
  const counterRoom2Ref = useRef<HTMLSpanElement>(null);
  const counterRoom3Ref = useRef<HTMLSpanElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Initial Cropped Geometry (Centered in front of Marquee)
      const getInitialCardGeometry = () => {
        if (typeof window === "undefined") {
          return { w: 480, h: 480, x: 400, y: 200 };
        }
        const w = Math.min(500, Math.max(340, window.innerWidth * 0.38));
        const h = Math.min(520, Math.max(360, window.innerHeight * 0.58));
        const x = (window.innerWidth - w) / 2;
        const y = (window.innerHeight - h) / 2;
        return { w, h, x, y };
      };

      // 2. Center Main Card Target Anchor
      const getCenterGeometry = () => {
        if (!centerPlaceholderRef.current || !pinWrapperRef.current) {
          const isMobile = window.innerWidth < 768;
          const w = isMobile ? window.innerWidth * 0.9 : window.innerWidth * 0.47;
          const h = isMobile ? window.innerHeight * 0.52 : window.innerHeight * 0.88;
          return {
            x: isMobile ? (window.innerWidth - w) / 2 : window.innerWidth * 0.25,
            y: (window.innerHeight - h) / 2,
            w,
            h,
          };
        }
        const r = centerPlaceholderRef.current.getBoundingClientRect();
        const p = pinWrapperRef.current.getBoundingClientRect();
        return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
      };

      // 3. Top-Left Thumbnail Target Anchor (Hugs the main card closely)
      const getTopLeftGeometry = () => {
        const center = getCenterGeometry();
        const isMobile = window.innerWidth < 768;
        const defaultW = isMobile ? 80 : 95;
        const defaultH = isMobile ? 70 : 84;

        if (!topLeftPlaceholderRef.current || !pinWrapperRef.current) {
          return {
            x: isMobile ? 16 : Math.max(16, center.x - defaultW - 16),
            y: center.y,
            w: defaultW,
            h: defaultH,
          };
        }

        const r = topLeftPlaceholderRef.current.getBoundingClientRect();
        const p = pinWrapperRef.current.getBoundingClientRect();

        if (r.width === 0 || isMobile) {
          return {
            x: isMobile ? 16 : Math.max(16, center.x - defaultW - 16),
            y: center.y,
            w: defaultW,
            h: defaultH,
          };
        }

        return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
      };

      // 4. Bottom-Right Thumbnail Target Anchor
      const getBottomRightGeometry = () => {
        if (!bottomRightPlaceholderRef.current || !pinWrapperRef.current) {
          return { x: window.innerWidth * 0.74, y: window.innerHeight * 0.78, w: 92, h: 92 };
        }
        const r = bottomRightPlaceholderRef.current.getBoundingClientRect();
        const p = pinWrapperRef.current.getBoundingClientRect();
        return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
      };

      // Set Initial States
      // Card 1: Starts centered & cropped in front of marquee
      gsap.set(card1Ref.current, {
        x: () => getInitialCardGeometry().x,
        y: () => getInitialCardGeometry().y,
        width: () => `${getInitialCardGeometry().w}px`,
        height: () => `${getInitialCardGeometry().h}px`,
        borderRadius: "28px",
        boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.35)",
        opacity: 1,
        zIndex: 30,
      });

      // Card 2: Hidden initially, prepares at bottom-right position
      gsap.set(card2Ref.current, {
        x: () => getBottomRightGeometry().x,
        y: () => getBottomRightGeometry().y,
        width: () => `${getBottomRightGeometry().w}px`,
        height: () => `${getBottomRightGeometry().h}px`,
        borderRadius: "18px",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.18)",
        opacity: 0,
        zIndex: 35,
      });

      // Card 3: Hidden initially, prepares at bottom-right position
      gsap.set(card3Ref.current, {
        x: () => getBottomRightGeometry().x,
        y: () => getBottomRightGeometry().y,
        width: () => `${getBottomRightGeometry().w}px`,
        height: () => `${getBottomRightGeometry().h}px`,
        borderRadius: "18px",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.18)",
        opacity: 0,
        zIndex: 38,
      });

      // =========================================================================
      // COMPLETE PINNED SEQUENCE (4 STAGES PER PROJECT):
      // Stage 1 (0.00 -> 0.22): Cropped Card expands to 100vw x 100vh
      // Stage 2 (0.24 -> 0.44): Whole-screen image scales down to CENTER MAIN CARD (Space 1)
      // Stage 3 (0.48 -> 0.68): Space 1 shifts to TOP-LEFT, Space 2 becomes CENTER MAIN CARD (Space 2)
      // Stage 4 (0.72 -> 0.92): Space 2 shifts to TOP-LEFT, Space 3 becomes CENTER MAIN CARD (Space 3)
      // =========================================================================
      if (
        pinWrapperRef.current &&
        card1Ref.current &&
        card2Ref.current &&
        card3Ref.current
      ) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapperRef.current,
            start: "top top",
            end: "+=700%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Kinetic Marquee scrub
        if (marqueeTrack1Ref.current && marqueeTrack2Ref.current) {
          tl.to(
            [marqueeTrack1Ref.current, marqueeTrack2Ref.current],
            {
              x: "-=360",
              ease: "none",
              duration: 0.22,
            },
            0
          );
        }

        // ---------------------------------------------------------------------
        // STAGE 1: Cropped Card expands to 100vw x 100vh (Whole Screen!)
        // ---------------------------------------------------------------------
        tl.fromTo(
          card1Ref.current,
          {
            x: () => getInitialCardGeometry().x,
            y: () => getInitialCardGeometry().y,
            width: () => `${getInitialCardGeometry().w}px`,
            height: () => `${getInitialCardGeometry().h}px`,
            borderRadius: "28px",
            boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.35)",
          },
          {
            x: 0,
            y: 0,
            width: () => `${window.innerWidth}px`,
            height: () => `${window.innerHeight}px`,
            borderRadius: "0px",
            boxShadow: "none",
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.02
        );

        // Fade out marquee, scroll prompt, and initial project badge as card covers screen
        tl.to(
          [
            marqueeTrack1Ref.current,
            marqueeTrack2Ref.current,
            scrollPromptRef.current,
            projectBadgeRef.current,
          ],
          {
            opacity: 0,
            ease: "power1.out",
            duration: 0.1,
          },
          0.05
        );

        // ---------------------------------------------------------------------
        // STAGE 2: WHOLE-SCREEN IMAGE SCALES DOWN & DOCKS AT CENTER MAIN CARD (Space 01)
        // ---------------------------------------------------------------------
        tl.to(
          card1Ref.current,
          {
            x: () => getCenterGeometry().x,
            y: () => getCenterGeometry().y,
            width: () => `${getCenterGeometry().w}px`,
            height: () => `${getCenterGeometry().h}px`,
            borderRadius: "32px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.22)",
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.24
        );

        // Editorial UI reveals (Room 1 Text & Space 2 Thumbnail)
        if (editorialSectionRef.current) {
          tl.fromTo(
            editorialSectionRef.current,
            { opacity: 0 },
            { opacity: 1, ease: "power1.out", duration: 0.12 },
            0.28
          );
        }

        // Space 2 thumbnail appears at bottom-right corner
        tl.fromTo(
          card2Ref.current,
          {
            x: () => getBottomRightGeometry().x,
            y: () => getBottomRightGeometry().y,
            width: () => `${getBottomRightGeometry().w}px`,
            height: () => `${getBottomRightGeometry().h}px`,
            borderRadius: "18px",
            opacity: 0,
          },
          {
            opacity: 1,
            ease: "power2.out",
            duration: 0.12,
          },
          0.32
        );

        // Space 1 text details fade in
        if (textRoom1Ref.current) {
          tl.fromTo(
            textRoom1Ref.current,
            { opacity: 0, x: 26 },
            { opacity: 1, x: 0, ease: "power2.out", duration: 0.14 },
            0.32
          );
        }

        // ---------------------------------------------------------------------
        // STAGE 3: TRANSITION TO SPACE 02:
        // 1. Space 1 card shifts to TOP-LEFT corner!
        // 2. Space 2 card expands from bottom-right & takes CENTER MAIN CARD!
        // 3. Space 3 image appears at BOTTOM-RIGHT corner!
        // 4. Text transitions to Space 2
        // 5. Counter updates from 01/03 to 02/03!
        // ---------------------------------------------------------------------

        // 1. Space 1 card shifts from center to top-left thumbnail
        tl.to(
          card1Ref.current,
          {
            x: () => getTopLeftGeometry().x,
            y: () => getTopLeftGeometry().y,
            width: () => `${getTopLeftGeometry().w}px`,
            height: () => `${getTopLeftGeometry().h}px`,
            borderRadius: "18px",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.48
        );

        // 2. Space 2 card moves from bottom-right thumbnail to CENTER MAIN CARD!
        tl.to(
          card2Ref.current,
          {
            x: () => getCenterGeometry().x,
            y: () => getCenterGeometry().y,
            width: () => `${getCenterGeometry().w}px`,
            height: () => `${getCenterGeometry().h}px`,
            borderRadius: "32px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.22)",
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.48
        );

        // 3. Space 3 image appears at bottom-right corner
        tl.fromTo(
          card3Ref.current,
          {
            x: () => getBottomRightGeometry().x,
            y: () => getBottomRightGeometry().y,
            width: () => `${getBottomRightGeometry().w}px`,
            height: () => `${getBottomRightGeometry().h}px`,
            borderRadius: "18px",
            opacity: 0,
            scale: 0.85,
          },
          {
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            duration: 0.12,
          },
          0.54
        );

        // 4. Text transitions: Space 1 out -> Space 2 in
        if (textRoom1Ref.current && textRoom2Ref.current) {
          tl.to(
            textRoom1Ref.current,
            { opacity: 0, y: -20, ease: "power1.in", duration: 0.08 },
            0.48
          );
          tl.fromTo(
            textRoom2Ref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.12 },
            0.54
          );
        }

        // 5. Counter update: 01/03 -> 02/03
        if (counterRoom1Ref.current && counterRoom2Ref.current) {
          tl.to(
            counterRoom1Ref.current,
            { opacity: 0, y: -8, ease: "power1.in", duration: 0.08 },
            0.5
          );
          tl.fromTo(
            counterRoom2Ref.current,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.1 },
            0.56
          );
        }

        // ---------------------------------------------------------------------
        // STAGE 4: TRANSITION TO SPACE 03:
        // 1. Space 2 card shifts from center to TOP-LEFT corner!
        // 2. Space 1 card at top-left fades out as Space 2 card replaces it!
        // 3. Space 3 card expands from bottom-right thumbnail to CENTER MAIN CARD!
        // 4. Bottom-right thumbnail is now empty (since this is 03/03)!
        // 5. Text transitions to Space 3
        // 6. Counter updates from 02/03 to 03/03!
        // ---------------------------------------------------------------------

        // 1. Space 2 card shifts from center to top-left thumbnail
        tl.to(
          card2Ref.current,
          {
            x: () => getTopLeftGeometry().x,
            y: () => getTopLeftGeometry().y,
            width: () => `${getTopLeftGeometry().w}px`,
            height: () => `${getTopLeftGeometry().h}px`,
            borderRadius: "18px",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.72
        );

        // 2. Space 1 card at top-left fades out
        tl.to(
          card1Ref.current,
          {
            opacity: 0,
            scale: 0.85,
            ease: "power1.in",
            duration: 0.1,
          },
          0.72
        );

        // 3. Space 3 card expands from bottom-right to CENTER MAIN CARD!
        tl.to(
          card3Ref.current,
          {
            x: () => getCenterGeometry().x,
            y: () => getCenterGeometry().y,
            width: () => `${getCenterGeometry().w}px`,
            height: () => `${getCenterGeometry().h}px`,
            borderRadius: "32px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.22)",
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.72
        );

        // 4. Text transitions: Space 2 out -> Space 3 in
        if (textRoom2Ref.current && textRoom3Ref.current) {
          tl.to(
            textRoom2Ref.current,
            { opacity: 0, y: -20, ease: "power1.in", duration: 0.08 },
            0.72
          );
          tl.fromTo(
            textRoom3Ref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.12 },
            0.78
          );
        }

        // 5. Counter update: 02/03 -> 03/03
        if (counterRoom2Ref.current && counterRoom3Ref.current) {
          tl.to(
            counterRoom2Ref.current,
            { opacity: 0, y: -8, ease: "power1.in", duration: 0.08 },
            0.74
          );
          tl.fromTo(
            counterRoom3Ref.current,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.1 },
            0.8
          );
        }
      }
    }, containerRef);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id={`project-${project.id}`}
      className="relative w-full bg-[#ece7df] text-[#1c1d1b] select-none overflow-visible border-b border-[#1c1d1b]/10"
    >
      {/* Pinned Viewport Container */}
      <div
        ref={pinWrapperRef}
        className="relative w-full h-screen min-h-[600px] flex flex-col justify-between overflow-hidden"
      >

        {/* ========================================================================= */}
        {/* GIANT KINETIC MARQUEE RUNNING BEHIND THE IMAGE */}
        {/* ========================================================================= */}
        <div className="absolute inset-0 w-full h-full flex items-end pb-10 md:items-center md:pb-0 justify-center pointer-events-none overflow-hidden z-10">
          <div className="flex whitespace-nowrap will-change-transform opacity-100 select-none">
            {/* Track 1 */}
            <div
              ref={marqueeTrack1Ref}
              className="flex items-center animate-[marquee_24s_linear_infinite] shrink-0"
            >
              <span className="text-[14vw] sm:text-[15vw] md:text-[16vw] font-black uppercase tracking-[-0.04em] text-[#1c1d1b] leading-none whitespace-nowrap px-4">
                {project.marqueeText}
              </span>
              <span className="text-[14vw] sm:text-[15vw] md:text-[16vw] font-black uppercase tracking-[-0.04em] text-[#1c1d1b] leading-none whitespace-nowrap px-4">
                {project.marqueeText}
              </span>
            </div>

            {/* Track 2 */}
            <div
              ref={marqueeTrack2Ref}
              className="flex items-center animate-[marquee_24s_linear_infinite] shrink-0"
              aria-hidden="true"
            >
              <span className="text-[14vw] sm:text-[15vw] md:text-[16vw] font-black uppercase tracking-[-0.04em] text-[#1c1d1b] leading-none whitespace-nowrap px-4">
                {project.marqueeText}
              </span>
              <span className="text-[14vw] sm:text-[15vw] md:text-[16vw] font-black uppercase tracking-[-0.04em] text-[#1c1d1b] leading-none whitespace-nowrap px-4">
                {project.marqueeText}
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DYNAMIC FLOATING CARDS: SPACE 1, SPACE 2, SPACE 3 */}
        {/* ========================================================================= */}

        {/* CARD 1: SPACE 1 IMAGE */}
        {/* Starts cropped in front of marquee -> expands to 100vw x 100vh -> docks to center -> shifts to top-left! */}
        <div
          ref={card1Ref}
          className="absolute top-0 left-0 overflow-hidden bg-neutral-950 pointer-events-auto border border-black/15 will-change-[width,height,border-radius,transform] group shadow-2xl"
          style={{
            width: "min(500px, 84vw)",
            height: "min(520px, 58vh)",
            transform: "translate(calc((100vw - min(500px, 84vw)) / 2), calc((100vh - min(520px, 58vh)) / 2))",
            borderRadius: "28px",
          }}
        >
          <div className="relative w-full h-full">
            <Image
              src={project.spaces[0].image}
              alt={`${project.title} - ${project.spaces[0].category}`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

            {/* Project Title Badge on Initial Cropped Card */}
            <div
              ref={projectBadgeRef}
              className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-end justify-between text-white pointer-events-none"
            >
              <div className="bg-black/50 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl border border-white/20 shadow-lg">
                <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.25em] uppercase text-white/70 block mb-0.5">
                  PROJECT {project.projectNumber} / {project.totalProjects}
                </span>
                <h3 className="text-base sm:text-xl font-sans font-medium tracking-tight text-white leading-tight">
                  {project.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-mono tracking-wider text-white/60">
                  {project.location}
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/25 text-[10px] font-mono tracking-widest uppercase text-white font-medium">
                <span>EXPLORE</span>
                <span className="text-xs">→</span>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: SPACE 2 IMAGE */}
        {/* Starts at bottom-right corner -> animates to take center main card in Stage 3 -> shifts to top-left in Stage 4! */}
        <div
          ref={card2Ref}
          className="absolute top-0 left-0 overflow-hidden bg-neutral-950 pointer-events-auto border border-black/15 will-change-[width,height,border-radius,transform] group shadow-2xl"
          style={{
            width: "92px",
            height: "92px",
            borderRadius: "18px",
          }}
        >
          <div className="relative w-full h-full">
            <Image
              src={project.spaces[1].image}
              alt={`${project.title} - ${project.spaces[1].category}`}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
          </div>
        </div>

        {/* CARD 3: SPACE 3 IMAGE */}
        {/* Starts at bottom-right corner -> animates to take center main card in Stage 4! */}
        <div
          ref={card3Ref}
          className="absolute top-0 left-0 overflow-hidden bg-neutral-950 pointer-events-auto border border-black/15 will-change-[width,height,border-radius,transform] group shadow-2xl"
          style={{
            width: "92px",
            height: "92px",
            borderRadius: "18px",
            opacity: 0,
          }}
        >
          <div className="relative w-full h-full">
            <Image
              src={project.spaces[2].image}
              alt={`${project.title} - ${project.spaces[2].category}`}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* EDITORIAL SECTION VIEW: 3-COLUMN LAYOUT MATCHING SCREENSHOTS */}
        {/* ========================================================================= */}
        <div
          ref={editorialSectionRef}
          className="absolute inset-0 w-full h-full pointer-events-none flex flex-col justify-between pt-6 sm:pt-8 pb-6 sm:pb-8 px-6 sm:px-10 lg:px-12 z-20 overflow-hidden bg-[#ece7df] opacity-0"
        >

          {/* 3-Column Middle Layout (Stacks vertically on mobile, 3-col on md+) */}
          <div className="w-full flex-1 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 md:gap-0 my-2 sm:my-3">
            {/* Left Column (27% width): Holds top-left anchor immediately adjacent to the main card */}
            <div className="w-[26%] lg:w-[27%] hidden md:flex flex-col items-end justify-between h-[76vh] sm:h-[84vh] lg:h-[88vh] pr-3 sm:pr-4 lg:pr-5 pointer-events-auto">
              {/* Top-Left Thumbnail Anchor: hugs the top-left shoulder of the main center card */}
              <div
                ref={topLeftPlaceholderRef}
                className="w-[88px] sm:w-[95px] lg:w-[105px] h-[76px] sm:h-[84px] lg:h-[92px] rounded-2xl sm:rounded-[20px] opacity-0 pointer-events-none"
                aria-hidden="true"
              />
              <div />
            </div>

            {/* Center Column (47% width): Main Card Docking Anchor */}
            <div
              ref={centerPlaceholderRef}
              className="w-full md:w-[48%] lg:w-[47%] h-[38vh] md:h-[84vh] lg:h-[88vh] rounded-[24px] sm:rounded-[36px] opacity-0 pointer-events-none select-none shrink-0"
              aria-hidden="true"
            />

            {/* Right Column (26% width): Editorial text + Bottom-Right thumbnail */}
            <div className="w-full md:w-[26%] lg:w-[25%] pl-0 md:pl-6 lg:pl-8 flex flex-col justify-between h-[42vh] md:h-[84vh] lg:h-[88vh] pointer-events-auto relative">
              {/* Space 1 Text */}
              <div
                ref={textRoom1Ref}
                className="pt-2 sm:pt-4 absolute top-0 left-4 sm:left-6 lg:left-8 right-0"
              >
                <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#1c1d1b]/70 font-semibold block mb-2 sm:mb-3">
                  {project.spaces[0].category}
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-normal tracking-[-0.035em] text-[#1c1d1b] leading-[1.08] mb-3 sm:mb-4">
                  {project.spaces[0].headline}
                  <br />
                  {project.spaces[0].headlineBreak}
                </h2>

                <p className="text-xs sm:text-[13px] font-light text-[#1c1d1b]/80 max-w-[260px] leading-relaxed mb-5 sm:mb-6">
                  {project.spaces[0].description}
                </p>

                <div className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#1c1d1b]/60 mb-4 border-t border-[#1c1d1b]/15 pt-3 sm:pt-4">
                  <span>{project.spaces[0].tags}</span>
                </div>
              </div>

              {/* Space 2 Text */}
              <div
                ref={textRoom2Ref}
                className="pt-2 sm:pt-4 absolute top-0 left-4 sm:left-6 lg:left-8 right-0 opacity-0 pointer-events-none"
              >
                <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#1c1d1b]/70 font-semibold block mb-2 sm:mb-3">
                  {project.spaces[1].category}
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-normal tracking-[-0.035em] text-[#1c1d1b] leading-[1.08] mb-3 sm:mb-4">
                  {project.spaces[1].headline}
                  <br />
                  {project.spaces[1].headlineBreak}
                </h2>

                <p className="text-xs sm:text-[13px] font-light text-[#1c1d1b]/80 max-w-[260px] leading-relaxed mb-5 sm:mb-6">
                  {project.spaces[1].description}
                </p>

                <div className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#1c1d1b]/60 mb-4 border-t border-[#1c1d1b]/15 pt-3 sm:pt-4">
                  <span>{project.spaces[1].tags}</span>
                </div>
              </div>

              {/* Space 3 Text */}
              <div
                ref={textRoom3Ref}
                className="pt-2 sm:pt-4 absolute top-0 left-4 sm:left-6 lg:left-8 right-0 opacity-0 pointer-events-none"
              >
                <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#1c1d1b]/70 font-semibold block mb-2 sm:mb-3">
                  {project.spaces[2].category}
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-normal tracking-[-0.035em] text-[#1c1d1b] leading-[1.08] mb-3 sm:mb-4">
                  {project.spaces[2].headline}
                  <br />
                  {project.spaces[2].headlineBreak}
                </h2>

                <p className="text-xs sm:text-[13px] font-light text-[#1c1d1b]/80 max-w-[260px] leading-relaxed mb-5 sm:mb-6">
                  {project.spaces[2].description}
                </p>

                <div className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#1c1d1b]/60 mb-4 border-t border-[#1c1d1b]/15 pt-3 sm:pt-4">
                  <span>{project.spaces[2].tags}</span>
                </div>
              </div>

              {/* Bottom-Right Anchor (Target measurement for bottom-right thumbnails) */}
              <div className="pb-1 sm:pb-2 self-start mt-auto relative">
                <div
                  ref={bottomRightPlaceholderRef}
                  className="w-[88px] sm:w-[95px] lg:w-[105px] h-[76px] sm:h-[84px] lg:h-[92px] rounded-2xl sm:rounded-[20px] opacity-0 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM INITIAL INDICATOR: "SCROLL TO ENTER" */}
        {/* ========================================================================= */}
        <div className="relative z-40 max-w-7xl mx-auto w-full pb-6 sm:pb-8 px-6 sm:px-10 lg:px-12 flex items-center justify-center pointer-events-auto">
          <div
            ref={scrollPromptRef}
            className="flex flex-col items-center gap-2 text-center text-[#1c1d1b]/60 hover:text-[#1c1d1b] transition-colors"
          >
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase">
              SCROLL TO ENTER
            </span>
            <div className="w-[1px] h-4 bg-[#1c1d1b]/30 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectShowcaseMarquee({
  onOpenCommission,
}: {
  onOpenCommission?: () => void;
}) {
  return (
    <div id="project-showcase" className="relative w-full">
      {PROJECTS_DATA.map((project) => (
        <SingleProjectShowcase
          key={project.id}
          project={project}
          onOpenCommission={onOpenCommission}
        />
      ))}
    </div>
  );
}
