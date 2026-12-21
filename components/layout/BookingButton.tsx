"use client";

import { cn, smoothScrollTo } from "@/lib/utils";

interface BookingButtonProps {
  scrolled?: boolean;
  onClick?: () => void;
  className?: string;
  label?: string;
}

export default function BookingButton({
  scrolled = false,
  onClick,
  className,
  label = "Reserve",
}: BookingButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    smoothScrollTo("offers");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-6 py-2 text-[0.82rem] font-normal tracking-[0.06em] transition-all duration-300 cursor-pointer",
        scrolled
          ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-gold)] hover:border-[var(--color-gold)]"
          : "border-white/80 bg-black/10 text-white backdrop-blur-[2px] hover:bg-white hover:text-[var(--color-charcoal)] hover:border-white",
        className
      )}
    >
      <span>{label}</span>
    </button>
  );
}
