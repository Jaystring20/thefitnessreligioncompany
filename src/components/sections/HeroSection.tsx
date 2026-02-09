import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon, UserGroupIcon, Calendar01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import CountdownTimer from '@/components/CountdownTimer';
import marathonHero1 from '@/assets/marathon-hero-1.jpg';

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.3;

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center event-hero-bg">
      {/* Single subtle orb */}
      <div 
        className="surreal-orb surreal-orb-coral w-[500px] h-[500px] -top-32 -left-32 animate-float-slow opacity-30"
        style={{ transform: `translateY(${parallaxOffset * 0.4}px)` }}
      />
      
      <div className="absolute inset-0 cinematic-vignette" />

      <div className="section-container relative z-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          
          {/* LEFT COLUMN - Text Content */}
          <div className="space-y-6 lg:space-y-8 text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-lime-accent rounded-full px-5 py-2.5 animate-bounce-in">
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-primary" />
              <span className="text-sm font-bold tracking-widest text-primary">THE 2004 M00VE EXPERIENCE</span>
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <h1 className="headline-massive">
                <span className="block text-white animate-slide-left" style={{ animationDelay: '0.2s' }}>THE</span>
                <span className="block text-secondary animate-scale-in" style={{ animationDelay: '0.4s' }}>2004</span>
                <span className="block animate-slide-left" style={{ animationDelay: '0.6s' }}>
                  <span className="text-white">M</span>
                  <span className="text-accent">00</span>
                  <span className="text-white">VE</span>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p 
              className="text-lg md:text-xl text-white/80 max-w-md leading-relaxed italic font-light opacity-0 animate-fade-in"
              style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
            >
              From Healthy Bodies to Resilient Legacies
            </p>

            {/* Countdown */}
            <div className="opacity-0 animate-slide-up" style={{ animationDelay: '1.0s', animationFillMode: 'forwards' }}>
              <CountdownTimer />
            </div>

            {/* Dual CTAs */}
            <div 
              className="flex flex-wrap gap-4 opacity-0 animate-slide-up"
              style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}
            >
              <Button 
                size="lg" 
                className="bg-secondary hover:bg-secondary-dark text-secondary-foreground font-black group relative overflow-hidden text-base md:text-lg px-8 py-6 rounded-full border-2 border-secondary hover-lift"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <HugeiconsIcon icon={FlashIcon} size={20} />
                  JOIN THE MOVEMENT
                  <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="transition-transform group-hover:translate-x-2" />
                </span>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white/40 text-white bg-transparent hover:bg-white/10 font-bold text-base md:text-lg px-8 py-6 rounded-full"
              >
                EXPLORE THE CHALLENGE
              </Button>
            </div>

            {/* Stats Bar */}
            <div 
              className="flex flex-wrap gap-6 pt-2 opacity-0 animate-fade-in"
              style={{ animationDelay: '1.4s', animationFillMode: 'forwards' }}
            >
              <div className="flex items-center gap-2 text-white/90">
                <HugeiconsIcon icon={UserGroupIcon} size={18} className="text-secondary" />
                <span className="font-bold">10,000+</span>
                <span className="text-white/60 text-sm">Joining</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <HugeiconsIcon icon={Calendar01Icon} size={18} className="text-secondary" />
                <span className="font-bold">30</span>
                <span className="text-white/60 text-sm">Day Challenge</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <HugeiconsIcon icon={Tick02Icon} size={18} className="text-accent" />
                <span className="font-bold text-accent">FREE</span>
                <span className="text-white/60 text-sm">Entry</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Athlete Image */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end opacity-0 animate-slide-right" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            <div className="relative hero-energy-trail">
              <img 
                src={marathonHero1} 
                alt="Athlete in motion" 
                className="relative z-10 w-full max-w-lg lg:max-w-xl h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 rounded-full border-2 border-secondary flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
