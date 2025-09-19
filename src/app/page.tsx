import HeroSection from '@/components/sections/hero-section';
import PortfolioSection from '@/components/sections/portfolio-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import TrustedBySection from '@/components/sections/trusted-by-section';
import PricingSection from '@/components/sections/pricing-section';
import CaseStudiesPreview from '@/components/sections/case-studies-preview';
import WorkProcessSection from '@/components/sections/work-process-section';
import AwardsPreviewSection from '@/components/sections/awards-preview-section';
import StatsSection from '@/components/sections/stats-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <TrustedBySection />
      <StatsSection />
      <PortfolioSection />
      <WorkProcessSection />
      <AwardsPreviewSection />
      <CaseStudiesPreview />
      <TestimonialsSection />
      <PricingSection />
    </div>
  );
}
