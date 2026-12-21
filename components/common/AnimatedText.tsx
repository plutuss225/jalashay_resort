"use client";

import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3";
}

export default function AnimatedText({
  children,
  delay = 0,
  className,
  as = "div",
}: AnimatedTextProps) {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
