import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import SolutionSection from '@/components/sections/SolutionSection';
import ChallengeBreakdownSection from '@/components/sections/ChallengeBreakdownSection';
import PrizeSection from '@/components/sections/PrizeSection';
import CultureStatementSection from '@/components/sections/CultureStatementSection';
import ActivitiesSection from '@/components/sections/ActivitiesSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import EventSection from '@/components/sections/PortfolioSection';
import DDayActivitiesSection from '@/components/sections/DDayActivitiesSection';
import RaceSection from '@/components/sections/RaceSection';
import ChallengeGuideSection from '@/components/sections/ChallengeGuideSection';
import DownloadStridekickSection from '@/components/sections/DownloadStridekickSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CommunitySection from '@/components/sections/CommunitySection';
import FAQSection from '@/components/sections/FAQSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import PartnersBar from '@/components/PartnersBar';
import LeaderboardPreview from '@/components/sections/LeaderboardPreview';
import ManifestoSection from '@/components/sections/ManifestoSection';
import PostEventCTASection from '@/components/sections/PostEventCTASection';

const Challenge = () => {
  return (
    <>
      <section id="home">
        <HeroSection />
      </section>
      <div className="flex justify-center py-8 mt-2 relative z-10 bg-primary">
        <button
          aria-label="Scroll to partners"
          onClick={() => document.getElementById('partners-bar')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-6 h-10 rounded-full border-2 border-secondary flex items-start justify-center p-2 animate-bounce cursor-pointer hover:border-secondary/80 transition-colors"
        >
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse-soft" />
        </button>
      </div>
      <ManifestoSection />
      <PartnersBar />
      <ProblemSection />
      <SolutionSection />
      <ChallengeBreakdownSection />
      <PrizeSection />
      <CultureStatementSection />
      <ActivitiesSection />
      <section id="how-it-works">
        <HowItWorksSection />
      </section>
      <section id="challenge-guide">
        <ChallengeGuideSection />
      </section>
      <DownloadStridekickSection />
      <BenefitsSection />
      <EventSection />
      <DDayActivitiesSection />
      <RaceSection />
      <PostEventCTASection />
      <section id="testimonials">
        <TestimonialsSection />
      </section>
      <CommunitySection />
      <LeaderboardPreview />
      <section id="faq">
        <FAQSection />
      </section>
      <section id="register">
        <FinalCTASection />
      </section>
    </>
  );
};

export default Challenge;
