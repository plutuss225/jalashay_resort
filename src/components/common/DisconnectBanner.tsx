import Image from "next/image";
import disconnectBg from "@/assets/outsideImages/020A6244.webp";

export function DisconnectBanner() {
  return (
    <section className="relative flex min-h-[340px] sm:min-h-[380px] w-full items-center justify-center overflow-hidden bg-primary">
      <Image
        src={disconnectBg}
        alt="Waterfront lawn, hills, and tranquil Panshet backwaters at Jalashay Resort"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/58 via-black/50 to-black/62"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-14 sm:py-16 text-center text-white">
        <div className="mx-auto mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 sm:w-12 bg-[color:var(--gold)]/80" />
          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[color:var(--gold)]">
            Disconnect to Reconnect
          </span>
          <span className="h-px w-8 sm:w-12 bg-[color:var(--gold)]/80" />
        </div>

        <p className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.4] font-normal text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
          To preserve the tranquillity of your getaway, WiFi and internet
          connectivity are not available at the resort.
        </p>

        <p className="mt-4 font-serif italic text-[clamp(0.95rem,1.4vw,1.15rem)] leading-[1.6] font-normal text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
          Here, the best connection is the one you make with nature, serenity
          and beauty around you.
        </p>
      </div>
    </section>
  );
}
