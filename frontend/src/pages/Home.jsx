
import HeroSlider from "../components/Hero/HeroSlider";
import HeroBanner from "../components/Hero/HeroBanner";
import FurnitureCollection from "../components/Categories/FurnitureCollection";
import InteriorServices from "../components/Services/InteriorServices";
import ShowcaseSlider from "../components/Services/ShowcaseSlider";
import ServicesSection from "../components/Services/ServicesSection";
import ProductShowcase from "../components/Products/ProductShowcase";
import AdsBannerSlider from "../components/Products/AdsBannerSlider";
import TopRatedSlider from "../components/Products/TopRatedSlider";
import SpecialCollection from "../components/Products/SpecialCollection";
import StoryVideoCarousel from "../components/Stories/StoryVideoCarousel";
import BenefitsSection from "../components/Benefits/BenefitsSection";
import ConsultationSection from "../components/Services/ConsultationSection";
import FloatingVideoWidget from "../components/FloatingVideo/FloatingVideoWidget";

function Home() {
  return (
    <>
      <HeroSlider />
      <HeroBanner />
      <FurnitureCollection />
      <InteriorServices />
      <ShowcaseSlider />
      <ServicesSection />
      <ProductShowcase /> 
      <AdsBannerSlider />
      <TopRatedSlider />
      <SpecialCollection />
      <StoryVideoCarousel />
      <BenefitsSection />
      <ConsultationSection />
      {/* <FloatingVideoWidget /> */}
    </>
  );
}

export default Home;
