import { notFound } from "next/navigation";
import { roomsData } from "@/lib/rooms";
import Link from "next/link";
import Image from "next/image";
import { BookingButton } from "@/components/BookingButton";
import { DayPackage } from "@/components/home/day-package";
import disconnectBg from "@/assets/outsideImages/020A6244.webp";
import {
  Bed,
  Wifi,
  Tv,
  Coffee,
  Wind,
  Bath,
  Lock,
  Waves,
  Trees,
  Sofa,
  Bell,
  Shirt,
  Speaker,
  Utensils,
  CheckCircle,
} from "lucide-react";

function getAmenityIcon(amenity: string) {
  const lower = amenity.toLowerCase();
  if (lower.includes("bed")) return <Bed className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("wi-fi") || lower.includes("wifi")) return <Wifi className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("tv")) return <Tv className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("coffee") || lower.includes("espresso") || lower.includes("mini bar") || lower.includes("kettle")) return <Coffee className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("air conditioning")) return <Wind className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("shower") || lower.includes("tub") || lower.includes("bath") || lower.includes("toiletries")) return <Bath className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("safe")) return <Lock className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("pool") || lower.includes("lake")) return <Waves className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("garden") || lower.includes("canopy")) return <Trees className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("living") || lower.includes("sitout") || lower.includes("seating") || lower.includes("loungers")) return <Sofa className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("butler") || lower.includes("valet") || lower.includes("service")) return <Bell className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("wardrobe")) return <Shirt className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("sound")) return <Speaker className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  if (lower.includes("treats") || lower.includes("dining")) return <Utensils className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
  
  return <CheckCircle className="w-5 h-5 text-[color:var(--gold)] shrink-0" />;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(roomsData).map((slug) => ({
    slug,
  }));
}

export default async function RoomPage({ params }: PageProps) {
  const { slug } = await params;
  const data = roomsData[slug];

  if (!data) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Large Hero Banner */}
      <section className="relative h-[65vh] overflow-hidden">
        <Image
          src={data.mainImage}
          alt={data.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
        <div className="absolute bottom-12 left-0 right-0 z-20 max-w-6xl mx-auto px-6">
          <span className="bg-black/50 backdrop-blur-sm text-white/95 text-[10px] uppercase tracking-[0.15em] px-4 py-1.5 rounded-full font-medium border border-white/20">
            {data.tag}
          </span>
          <h1 className="font-display text-white text-5xl md:text-7xl leading-tight mt-4">
            {data.name}
          </h1>
        </div>
      </section>
      
      {/* Gallery Section */}
      {data.gallery && data.gallery.length > 0 && (
        <section className="border-t border-border/60 pt-10 pl-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.gallery.map((img, index) => (
              <div key={index} className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-sm group">
                <Image
                  src={img}
                  alt={`${data.name} detail gallery ${index + 1}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Content Details */}
      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl mb-6">Room Description</h2>
            <p className="text-muted-foreground font-light text-lg leading-relaxed mb-8">
              {data.longDesc}
            </p>

            <div className="mb-10 pb-10 border-b border-border/60">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Occupancy</p>
                <p className="font-display text-2xl mt-1">{data.occupancy}</p>
              </div>
            </div>
            
            <h3 className="font-display text-2xl mb-6">Amenities</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {data.amenities.map((amenity, index) => (
                <li key={index} className="flex gap-3 text-muted-foreground font-light leading-relaxed items-center">
                  {getAmenityIcon(amenity)}
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar Booking CTA */}
          <div className="bg-card border border-border/60 p-8 rounded-2xl h-fit shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Tariff Per Night</p>
            <div className="text-4xl font-semibold text-foreground mt-2">
              {data.price} <span className="text-xs font-light text-muted-foreground">+ Taxes</span>
            </div>
            <p className="text-xs text-muted-foreground mt-4 mb-4 leading-relaxed">
              {data.desc}
            </p>
            <p className="text-[11px] text-muted-foreground/90 mb-6 pb-4 border-b border-border/50 leading-relaxed">
              50% advance to confirm · Balance at check-in. Check-in 2:00 PM · Check-out 11:00 AM.
            </p>
            <BookingButton
              category="Stay"
              className="btn-gold hover:[&]:btn-gold-hover text-xs uppercase tracking-[0.2em] w-full text-center block py-3"
            >
              Request Booking
            </BookingButton>
          </div>
        </div>

        {/* Tariffs Section */}
        <section className="mt-20 pt-16 border-t border-border/60">
          <div className="mb-10">
            <h4 className="font-display text-3xl text-foreground mb-3">Room Tariffs &amp; Policies</h4>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Per cottage, per night · 23 lake-view cottages</p>
          </div>
            
          <div className="mt-8">
            {/* Mobile: Weekday-wise stacked table (no horizontal scroll) */}
            <div className="md:hidden bg-card border border-border/50 shadow-sm overflow-hidden" style={{ borderRadius: "16px" }}>
              <div className="flex items-baseline justify-between gap-3 bg-secondary/50 border-b border-border/50 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-foreground font-medium text-base leading-tight">{data.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-[0.16em] mt-0.5">{data.category}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{data.occupancy}</span>
              </div>
              <div className="divide-y divide-border/30 px-5">
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="uppercase tracking-[0.12em] text-xs font-medium text-muted-foreground">Sun–Thu</span>
                  <span className="text-foreground font-semibold tabular-nums text-base">{data.sunThuPrice}</span>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="uppercase tracking-[0.12em] text-xs font-medium text-muted-foreground">Friday</span>
                  <span className="text-foreground font-semibold tabular-nums text-base">{data.fridayPrice}</span>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <span className="uppercase tracking-[0.12em] text-xs font-medium text-muted-foreground">Saturday</span>
                  <span className="text-foreground font-semibold tabular-nums text-base">{data.saturdayPrice}</span>
                </div>
              </div>
            </div>

            {/* Desktop & Tablet: Original full-width table */}
            <div className="hidden md:block overflow-x-auto bg-card border border-border/50 shadow-sm" style={{ borderRadius: "16px" }}>
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-border/50 bg-secondary/50 text-muted-foreground">
                    <th className="py-5 px-6 font-medium uppercase tracking-wider text-xs">Cottage</th>
                    <th className="py-5 px-6 font-medium uppercase tracking-wider text-xs">Occupancy</th>
                    <th className="py-5 px-6 font-medium uppercase tracking-wider text-xs text-right">Sun–Thu</th>
                    <th className="py-5 px-6 font-medium uppercase tracking-wider text-xs text-right">Friday</th>
                    <th className="py-5 px-6 font-medium uppercase tracking-wider text-xs text-right">Saturday</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  <tr className="hover:bg-secondary/30 transition-colors">
                    <td className="py-5 px-6 text-foreground font-medium text-base">
                      {data.name}
                      <span className="text-xs text-muted-foreground font-normal ml-2 tracking-wider uppercase">
                        {data.category}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-muted-foreground text-sm">{data.occupancy}</td>
                    <td className="py-5 px-6 text-foreground text-right text-base">{data.sunThuPrice}</td>
                    <td className="py-5 px-6 text-foreground text-right text-base">{data.fridayPrice}</td>
                    <td className="py-5 px-6 text-foreground text-right text-base">{data.saturdayPrice}</td>
                  </tr>
                </tbody>
              </table>
            </div>

              <div className="grid md:grid-cols-2 gap-10 mt-10 text-sm">
                <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                  <h5 className="font-display text-xl text-[color:var(--gold)] mb-5">Additional Guests</h5>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-border/30">
                      <span className="text-foreground">Extra bed · adult 10+</span>
                      <span className="font-medium text-foreground text-base">₹2,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground">Child · 5–10 <span className="text-muted-foreground text-xs">(bed + meals)</span></span>
                      <span className="font-medium text-foreground text-base">₹1,000 + ₹1,000</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                  <h5 className="font-display text-xl text-[color:var(--gold)] mb-5">Policies &amp; Important Notes</h5>
                  <ul className="space-y-3 text-muted-foreground leading-relaxed">
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2 shrink-0" />
                      <span><strong className="text-foreground font-medium">Advance Payment:</strong> 50% to confirm reservation; remaining balance payable at check-in.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2 shrink-0" />
                      <span><strong className="text-foreground font-medium">Cancellation &amp; Refunds:</strong> No refunds. Bookings may be postponed up to 6 months with prior notice.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2 shrink-0" />
                      <span><strong className="text-foreground font-medium">Check-in / Check-out:</strong> Check-in at 2:00 PM (early check-in subject to availability) · Check-out at 11:00 AM.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2 shrink-0" />
                      <span><strong className="text-foreground font-medium">Pet Policy:</strong> Pets welcome at ₹500 / pet; not allowed in the dining area.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2 shrink-0" />
                      <span><strong className="text-foreground font-medium">Full Meal Plan (Lunch + High Tea + Dinner):</strong> ₹1,500 veg / ₹1,650 non-veg per guest (+ GST). Children under 5 stay &amp; dine free.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2 shrink-0" />
                      <span>Tariffs are dynamic and subject to change; taxes as applicable.</span>
                    </li>
                  </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Day Package Section */}
        <DayPackage embedded />
      </main>

      {/* Full-Width Digital Detox Banner */}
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

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-10 px-6 text-center text-xs text-primary-foreground/50 border-t border-white/10">
        <span>© {new Date().getFullYear()} Jalashay Resort. All rights reserved.</span>
      </footer>
    </div>
  );
}
