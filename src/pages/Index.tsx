import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import SolutionSection from '@/components/sections/SolutionSection';
import ActivitiesSection from '@/components/sections/ActivitiesSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import EventSection from '@/components/sections/PortfolioSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import PartnersBar from '@/components/PartnersBar';
import LeaderboardPreview from '@/components/sections/LeaderboardPreview';

const Index = () => {
  return (
    <>
      <section id="home">
        <HeroSection />
      </section>
      <PartnersBar />
      <ProblemSection />
      <SolutionSection />
      <ActivitiesSection />
      <section id="how-it-works">
        <HowItWorksSection />
      </section>
      <BenefitsSection />
      <EventSection />
      <section id="testimonials">
        <TestimonialsSection />
      </section>
      <LeaderboardPreview />
      <section id="faq">
        <FAQSection />
      </section>
      <FinalCTASection />
    </>
  );
};

export default Index;
