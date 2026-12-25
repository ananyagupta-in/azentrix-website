import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/Reveal";
import { BusinessEnquiryCta } from "@/components/sections/BusinessEnquiryCta";
import { CompanyIntroduction } from "@/components/sections/CompanyIntroduction";
import { FeaturedInsights } from "@/components/sections/FeaturedInsights";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesCapabilities } from "@/components/sections/ServicesCapabilities";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";
import { WhyAzentrix } from "@/components/sections/WhyAzentrix";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <CompanyIntroduction />
          <ServicesCapabilities />
          <FeaturedPortfolio />
          <TechnologyExpertise />
          <WhyAzentrix />
          <FeaturedInsights />
          <BusinessEnquiryCta />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
