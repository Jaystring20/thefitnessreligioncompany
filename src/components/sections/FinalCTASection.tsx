import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon } from '@hugeicons/core-free-icons';
import CountdownTimer from '@/components/CountdownTimer';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const FinalCTASection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section className="relative overflow-hidden bg-primary cinematic-vignette">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-coral w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25 animate-pulse-soft"></div>
      <div className="surreal-orb surreal-orb-lime w-[400px] h-[400px] -top-32 -left-32 opacity-20 animate-float"></div>
      
      <div className="section-container relative z-10">
        <div 
          ref={contentRef}
          className={`max-w-4xl mx-auto text-center space-y-8 transition-all duration-700 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-2 animate-bounce-in">
            <span className="animate-pulse">🔥</span>
            <span className="text-sm font-bold tracking-wide text-secondary-foreground">DON'T MISS OUT</span>
          </div>

          {/* Big Number - Coral */}
          <div className={`transition-all duration-1000 delay-200 ${
            contentVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}>
            <p className="hero-number text-secondary">2004</p>
          </div>

          <h2 className={`text-primary-foreground transition-all duration-700 delay-300 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Your Legacy Starts Now.
          </h2>
          
          <p className={`text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-400 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            Join 10,000+ Nigerians building discipline, community, and resilience—one step, one second, one rep at a time. 
            <span className="font-bold text-primary-foreground"> The challenge starts soon. Will you move?</span>
          </p>

          {/* Countdown */}
          <div className={`py-4 transition-all duration-700 delay-500 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <CountdownTimer />
          </div>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center pt-4 transition-all duration-700 delay-600 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <Button 
              size="lg" 
              className="bg-secondary text-secondary-foreground hover:bg-secondary-dark shadow-xl group font-black text-lg px-10 py-7 rounded-xl border-2 border-secondary hover-lift"
            >
              <HugeiconsIcon icon={FlashIcon} size={22} className="mr-2" />
              JOIN THE #2004M00VE NOW
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-2" />
            </Button>
          </div>

          {/* Proverb */}
          <div className={`pt-8 text-primary-foreground/50 text-sm transition-all duration-700 delay-700 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <p className="italic">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
