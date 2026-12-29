"use client";

import Link from "next/link";
import Image from "next/image";
import room1 from "@/assets/cottages/jal-kunj.webp";
import room2 from "@/assets/cottages/jal-niwas.webp";
import room3 from "@/assets/cottages/jal-vatika.webp";
import room4 from "@/assets/cottages/jal-vihar.webp";

export function Stays() {
  const rooms = [
    {
      name: "Jal Kunj",
      category: "Couple Cottage",
      price: "₹6,499",
      desc: "Open All Week · 2 adults",
      img: room1,
      slug: "couple-cottage",
    },
    {
      name: "Jal Vatika",
      category: "Duplex Cottage",
      price: "₹8,500",
      desc: "Open All Week · 4 adults",
      img: room2,
      slug: "duplex",
    },
    {
      name: "Jal Niwas",
      category: "Family Cottage",
      price: "₹8,500",
      desc: "Open All Week · Up to 4 adults",
      img: room3,
      slug: "family-room",
    },
    {
      name: "Jal Vihar",
      category: "Suite Cottage",
      price: "₹9,000",
      desc: "Open All Week · 2 adults",
      img: room4,
      slug: "suite",
    },
  ];

  return (
    <section id="stays" className="py-28 px-6 lg:px-10 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[color:var(--gold)]">
            — Sanctuaries of rest
          </p>
          <h2 className="font-display text-5xl md:text-6xl mt-4 leading-tight">
            Our Lake-View <em>Cottages</em>
          </h2>
          <p className="mt-6 text-muted-foreground font-light leading-relaxed">
            Featuring 23 lake-view cottages that combine hand-finished teak, panoramic water views,
            and premium amenities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room) => (
            <div
              key={room.name}
              className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition duration-300 flex flex-col"
            >
              {/* Room Image with Hover Overlay */}
              <Link href={`/rooms/${room.slug}`} prefetch={false} className="relative aspect-[4/3] overflow-hidden cursor-pointer block">
                <Image
                  src={room.img}
                  alt={room.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                  <span className="text-white text-xs uppercase tracking-[0.2em] font-medium border border-white/60 px-5 py-2.5 rounded-full hover:bg-white hover:text-black transition">
                    Know More
                  </span>
                </div>
              </Link>

              {/* Room Details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--gold)] font-medium mb-1">
                    {room.category}
                  </p>
                  <Link href={`/rooms/${room.slug}`} prefetch={false}>
                    <h3 className="font-display text-2xl text-foreground group-hover:text-[color:var(--gold)] transition-colors">
                      {room.name}
                    </h3>
                  </Link>
                  <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground mt-2 font-medium">
                    {room.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-end justify-between">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-medium">
                      Starting from
                    </span>
                    <div className="text-xl font-semibold text-foreground leading-tight mt-0.5">
                      {room.price}{" "}
                      <span className="text-xs font-light text-muted-foreground">+ Taxes</span>
                    </div>
                  </div>
                  <Link
                    href={`/rooms/${room.slug}`}
                    prefetch={false}
                    className="text-xs uppercase tracking-[0.2em] text-[color:var(--gold)] hover:text-foreground font-semibold transition"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resort Booking & Policy Highlights */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-muted-foreground">
          <div className="rounded-xl bg-card/70 border border-border/50 px-5 py-4">
            <p className="uppercase tracking-[0.2em] text-[10px] text-[color:var(--gold)] font-medium mb-1">
              Check-in &amp; Check-out
            </p>
            <p className="text-foreground/90 font-light">
              Check-in 2:00 PM (early check-in subject to availability) · Check-out 11:00 AM
            </p>
          </div>
          <div className="rounded-xl bg-card/70 border border-border/50 px-5 py-4">
            <p className="uppercase tracking-[0.2em] text-[10px] text-[color:var(--gold)] font-medium mb-1">
              Advance Payment
            </p>
            <p className="text-foreground/90 font-light">
              50% advance to confirm booking · Remaining balance payable at check-in
            </p>
          </div>
          <div className="rounded-xl bg-card/70 border border-border/50 px-5 py-4">
            <p className="uppercase tracking-[0.2em] text-[10px] text-[color:var(--gold)] font-medium mb-1">
              Cancellation &amp; Refunds
            </p>
            <p className="text-foreground/90 font-light">
              No refunds · Bookings may be postponed up to 6 months with prior notice
            </p>
          </div>
          <div className="rounded-xl bg-card/70 border border-border/50 px-5 py-4">
            <p className="uppercase tracking-[0.2em] text-[10px] text-[color:var(--gold)] font-medium mb-1">
              Pet Policy
            </p>
            <p className="text-foreground/90 font-light">
              Pets welcome at ₹500 / pet · Not allowed in the dining area
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

