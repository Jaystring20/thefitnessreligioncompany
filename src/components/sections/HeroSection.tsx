import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon, BodyPartMuscleIcon, Timer02Icon, Dumbbell01Icon, UserGroupIcon, Calendar01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import CountdownTimer from '@/components/CountdownTimer';
import marathonHero1 from '@/assets/marathon-hero-1.jpg';
import marathonHero2 from '@/assets/marathon-hero-2.jpg';
import marathonHero3 from '@/assets/marathon-hero-3.jpg';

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
      {/* Hero Background Images - HIGHLY VISIBLE */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 grid grid-cols-3"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <div className="relative overflow-hidden">
            <img 
              src={marathonHero1} 
              alt="" 
              className="w-full h-full object-cover scale-110 opacity-75 transition-transform duration-700" 
            />
          </div>
          <div className="relative overflow-hidden">
            <img 
              src={marathonHero2} 
              alt="" 
              className="w-full h-full object-cover scale-110 opacity-75 transition-transform duration-700" 
            />
          </div>
          <div className="relative overflow-hidden">
            <img 
              src={marathonHero3} 
              alt="" 
              className="w-full h-full object-cover scale-110 opacity-75 transition-transform duration-700" 
            />
          </div>
        </div>
        {/* Subtle edge gradients only */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(200,55%,8%)] via-transparent to-[hsl(200,55%,8%)/60]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(200,55%,8%)/40] via-transparent to-[hsl(200,55%,8%)/40]"></div>
      </div>

      {/* Floating Orbs with parallax */}
      <div 
        className="surreal-orb surreal-orb-coral w-[600px] h-[600px] -top-48 -left-48 animate-float-slow opacity-50"
        style={{ transform: `translateY(${parallaxOffset * 0.5}px)` }}
      />
      <div 
        className="surreal-orb surreal-orb-lime w-[400px] h-[400px] bottom-0 right-0 animate-float opacity-40"
        style={{ transform: `translateY(${-parallaxOffset * 0.3}px)` }}
      />
      <div 
        className="surreal-orb surreal-orb-teal w-[500px] h-[500px] top-1/3 -right-64 animate-parallax opacity-30"
      />
      
      <div className="absolute inset-0 cinematic-vignette"></div>
      
      <div className="section-container relative z-10 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="space-y-8">
            {/* Event Badge - Lime Accent */}
            <div className="inline-flex items-center gap-2 bg-lime-accent rounded-full px-5 py-2.5 animate-bounce-in">
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-primary" />
              <span className="text-sm font-bold tracking-widest text-primary">THE 2004 M00VE EXPERIENCE</span>
            </div>
            
            {/* Massive Headline with staggered animation */}
            <div className="space-y-4">
              <h1 className="headline-massive">
                <span className="block text-white animate-slide-left" style={{ animationDelay: '0.1s' }}>THE</span>
                <span className="block text-secondary animate-scale-in" style={{ animationDelay: '0.3s' }}>2004</span>
                <span className="block text-white animate-slide-right" style={{ animationDelay: '0.5s' }}>M00VE</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium animate-fade-in" style={{ animationDelay: '0.7s' }}>
                A Strong Body Is The Foundation Of Every Legacy You'll Ever Build
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="py-6 animate-fade-in" style={{ animationDelay: '0.9s' }}>
              <CountdownTimer />
            </div>

            {/* Primary CTA - Coral/Orange for energy */}
            <div className="animate-fade-in" style={{ animationDelay: '1.1s' }}>
              <Button 
                size="lg" 
                className="bg-secondary hover:bg-secondary-dark text-secondary-foreground font-black group relative overflow-hidden text-lg md:text-xl px-10 py-7 rounded-xl border-2 border-secondary hover-lift"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <HugeiconsIcon icon={FlashIcon} size={22} />
                  JOIN THE MOVEMENT NOW
                  <HugeiconsIcon icon={ArrowRight02Icon} size={22} className="transition-transform group-hover:translate-x-2" />
                </span>
              </Button>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 pt-4 animate-fade-in" style={{ animationDelay: '1.3s' }}>
              <div className="flex items-center gap-2 text-white/90 hover-scale">
                <HugeiconsIcon icon={UserGroupIcon} size={20} className="text-secondary" />
                <span className="font-bold">10,000+</span>
                <span className="text-white/70">Joining</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 hover-scale">
                <HugeiconsIcon icon={Calendar01Icon} size={20} className="text-secondary" />
                <span className="font-bold">30</span>
                <span className="text-white/70">Day Challenge</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 hover-scale">
                <HugeiconsIcon icon={Tick02Icon} size={20} className="text-accent" />
                <span className="font-bold text-accent">FREE</span>
                <span className="text-white/70">Entry</span>
              </div>
            </div>

            {/* 2004 Principle Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 max-w-4xl mx-auto">
              {[
                { icon: BodyPartMuscleIcon, number: '2004', title: 'STEPS', desc: 'Walk. Run. Move.', delay: '0.2s' },
                { icon: Timer02Icon, number: '2004', title: 'SECONDS', desc: 'Home workout.', delay: '0.4s' },
                { icon: Dumbbell01Icon, number: '2004', title: 'REPS', desc: 'Hit the gym.', delay: '0.6s' },
              ].map((card, index) => (
                <div 
                  key={index}
                  className="event-card rounded-xl p-5 text-center opacity-0 animate-slide-up hover-lift"
                  style={{ animationDelay: card.delay, animationFillMode: 'forwards' }}
                >
                  <HugeiconsIcon icon={card.icon} size={36} className="text-secondary mx-auto mb-3" />
                  <p className="font-display text-3xl text-secondary">{card.number}</p>
                  <p className="text-lg font-bold text-white">{card.title}</p>
                  <p className="text-sm text-white/60">{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Cultural Anchor */}
            <div className="pt-8 animate-fade-in" style={{ animationDelay: '1.5s' }}>
              <p className="text-sm italic text-white/50">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-secondary flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse-soft"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
