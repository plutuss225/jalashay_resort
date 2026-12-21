"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  sizes?: string;
  delay?: number;
  imageClassName?: string;
}

export default function RevealImage({
  src,
  alt,
  className,
  aspectClass = "aspect-[4/3]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  delay = 0,
  imageClassName,
}: RevealImageProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(6% 0% 6% 0%)", opacity: 0.35 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
      className={cn(
        "image-zoom-frame relative w-full overflow-hidden bg-[var(--color-sand)]",
        aspectClass,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover object-center", imageClassName)}
      />
    </motion.div>
  );
}
