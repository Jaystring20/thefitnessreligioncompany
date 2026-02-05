import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import SolutionSection from '@/components/sections/SolutionSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
 import EventSection from '@/components/sections/PortfolioSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
 import EcosystemSection from '@/components/sections/EcosystemSection';

const Index = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section id="home">
            <HeroSection />
          </section>
          <ProblemSection />
          <SolutionSection />
          <section id="how-it-works">
            <HowItWorksSection />
          </section>
           <section id="ecosystem">
             <EcosystemSection />
           </section>
          <BenefitsSection />
           <EventSection />
          <section id="testimonials">
            <TestimonialsSection />
          </section>
          <section id="faq">
            <FAQSection />
          </section>
          <FinalCTASection />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Index;
