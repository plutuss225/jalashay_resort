import { GalleryGrid } from "@/components/gallery/gallery-grid";

export default function GalleryPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[40vh] overflow-hidden bg-primary flex items-center justify-center pt-14">
        <div className="relative text-center text-white px-6 max-w-2xl z-20">
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--gold)]">— The Complete Collection</p>
          <h1 className="font-display text-4xl md:text-6xl mt-4">Jalashay Resort Gallery</h1>
          <p className="mt-4 text-white/80 font-light text-sm">
            Explore every corner, accommodation, ceremony, and tranquil lakeside vista of our estate.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <GalleryGrid />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-10 px-6 text-center text-xs text-primary-foreground/50 border-t border-white/10">
        <span>© {new Date().getFullYear()} Jalashay Resort. All rights reserved.</span>
      </footer>
    </div>
  );
}
