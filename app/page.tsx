import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import EstateVideoSection from "@/components/sections/EstateVideoSection";
import Introduction from "@/components/sections/Introduction";
import ResortHighlights from "@/components/sections/ResortHighlights";
import HotelsSection from "@/components/sections/HotelsSection";
import PoolsSection from "@/components/sections/PoolsSection";
import DiningSection from "@/components/sections/DiningSection";
import SpaSection from "@/components/sections/SpaSection";
import ExperiencesSection from "@/components/sections/ExperiencesSection";
import OffersSection from "@/components/sections/OffersSection";
import GallerySection from "@/components/sections/GallerySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import ScrollProgress from "@/components/common/ScrollProgress";
import BackToTop from "@/components/common/BackToTop";
import CustomCursor from "@/components/common/CustomCursor";
import { getGalleryMedia } from "@/lib/gallery";

export default function Home() {
  const galleryMedia = getGalleryMedia();

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <div className="relative z-10">
          <EstateVideoSection />
          <Introduction />
          <ResortHighlights />
          <HotelsSection />
          <PoolsSection />
          <DiningSection />
          <SpaSection />
          <ExperiencesSection />
          <OffersSection />
          <GallerySection items={galleryMedia} />
          <ReviewsSection />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
