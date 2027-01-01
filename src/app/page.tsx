import {
  Hero,
  Intro,
  ParallaxBand,
  Stays,
  DayPackage,
  Experiences,
  Itinerary,
  Dining,
  Gallery,
  Testimonials,
  CTA,
  Footer,
} from "@/components/home";
import { DisconnectBanner } from "@/components/common/DisconnectBanner";
import backwater from "@/assets/sliderImage/slider-5.webp";

export default function Page() {
  return (
    <main className="bg-background">
      <Hero />
      <div className="relative z-10 bg-background">
        <Gallery />
        <Intro />
        <ParallaxBand
          image={backwater}
          kicker="— A Place Apart"
          title="Silence, at last."
          sub="Twelve acres by the lake. No cars. No clocks."
        />
        <Stays />
        <Experiences />
        {/* <Itinerary /> */}
        <Dining />
        <DisconnectBanner />
        {/* <Amenities /> */}
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}

