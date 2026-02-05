import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon } from '@hugeicons/core-free-icons';
import CountdownTimer from '@/components/CountdownTimer';

const FinalCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-secondary cinematic-vignette">
      {/* Teal Background */}
      <div className="surreal-orb surreal-orb-lime w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-accent-energy rounded-full px-4 py-2 animate-fade-in">
            <span className="animate-pulse">🔥</span>
            <span className="text-sm font-bold tracking-wide text-white">DON'T MISS OUT</span>
          </div>

          {/* Big Number - Solid, No Glow */}
          <div className="animate-slide-up">
            <p className="hero-number text-primary">2004</p>
          </div>

          <h2 className="text-white animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Your Legacy Starts Now.
          </h2>
          
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Join 10,000+ Nigerians building discipline, community, and resilience—one step, one second, one rep at a time. 
            <span className="font-bold text-white"> The challenge starts soon. Will you move?</span>
          </p>

          {/* Countdown */}
          <div className="py-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <CountdownTimer />
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary-dark shadow-xl group font-black text-lg px-10 py-7 rounded-xl border-2 border-primary"
            >
              <HugeiconsIcon icon={FlashIcon} size={22} className="mr-2" />
              JOIN THE #2004M00VE NOW
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Proverb */}
          <div className="pt-8 text-white/50 text-sm animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <p className="italic">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
