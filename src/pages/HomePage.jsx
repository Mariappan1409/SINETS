import SeoHead from "../components/SeoHead";
import { PageTransition } from "../components/MotionPrimitives";
import HeroSection from "../components/home/HeroSection";
import CompanyIntroSection from "../components/home/CompanyIntroSection";
import ServicesOverviewSection from "../components/home/ServicesOverviewSection";
import TechArchitectureSection from "../components/home/TechArchitectureSection";
import FeaturedProjectsSection from "../components/home/FeaturedProjectsSection";
import IndustriesOverviewSection from "../components/home/IndustriesOverviewSection";
import ClientsShowcaseSection from "../components/home/ClientsShowcaseSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import ConsultationBanner from "../components/ConsultationBanner";

function HomePage() {
  return (
    <PageTransition>
      <SeoHead path="/" />
      <HeroSection />
      <CompanyIntroSection />
      <ServicesOverviewSection />
      <TechArchitectureSection />
      <FeaturedProjectsSection />
      <IndustriesOverviewSection />
      <ClientsShowcaseSection />
      <WhyChooseUsSection />
      <ConsultationBanner />
    </PageTransition>
  );
}

export default HomePage;
