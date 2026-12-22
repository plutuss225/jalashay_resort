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
import OverlapSection from "@/components/common/OverlapSection";
import { getGalleryMedia } from "@/lib/gallery";

export default function Home() {
  const galleryMedia = getGalleryMedia();

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main className="relative z-0">
        <Hero />
        <div className="relative z-[2]">
          <EstateVideoSection />
        </div>
        <OverlapSection zIndex={3}>
          <Introduction />
        </OverlapSection>
        <OverlapSection zIndex={4}>
          <ResortHighlights />
        </OverlapSection>
        <OverlapSection zIndex={5}>
          <HotelsSection />
        </OverlapSection>
        <OverlapSection zIndex={6}>
          <PoolsSection />
        </OverlapSection>
        <OverlapSection zIndex={7}>
          <DiningSection />
        </OverlapSection>
        <OverlapSection zIndex={8}>
          <SpaSection />
        </OverlapSection>
        <OverlapSection zIndex={9}>
          <ExperiencesSection />
        </OverlapSection>
        <OverlapSection zIndex={10}>
          <OffersSection />
        </OverlapSection>
        <OverlapSection zIndex={11}>
          <GallerySection items={galleryMedia} />
        </OverlapSection>
        <OverlapSection zIndex={12}>
          <ReviewsSection />
        </OverlapSection>
      </main>
      <div className="relative z-[13]">
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}
