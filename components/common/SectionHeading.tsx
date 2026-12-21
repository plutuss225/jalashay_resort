"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUpVariant } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUpVariant}
          custom={0}
          className={cn(
            "eyebrow mb-4",
            isDark && "eyebrow-light",
            isCenter && "justify-center"
          )}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUpVariant}
        custom={0.08}
        className={cn(
          "font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.015em]",
          isDark ? "text-white" : "text-[var(--color-charcoal)]"
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUpVariant}
          custom={0.16}
          className={cn(
            "mt-5 text-[0.95rem] md:text-[1rem] leading-[1.75] font-light",
            isDark ? "text-white/75" : "text-[var(--color-charcoal-soft)]"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
