import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon, BodyPartMuscleIcon, Timer02Icon, Dumbbell01Icon, UserGroupIcon, Calendar01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import CountdownTimer from '@/components/CountdownTimer';
import eventHero1 from '@/assets/event-hero-1.jpg';
import eventHero2 from '@/assets/event-hero-2.jpg';
import eventHero3 from '@/assets/event-hero-3.jpg';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center event-hero-bg">
      {/* Hero Background Images with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid grid-cols-3 opacity-30">
          <div className="relative overflow-hidden">
            <img src={eventHero1} alt="" className="w-full h-full object-cover scale-110 blur-[2px]" />
          </div>
          <div className="relative overflow-hidden">
            <img src={eventHero2} alt="" className="w-full h-full object-cover scale-110 blur-[2px]" />
          </div>
          <div className="relative overflow-hidden">
            <img src={eventHero3} alt="" className="w-full h-full object-cover scale-110 blur-[2px]" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-primary/90 to-primary"></div>
      </div>

      {/* Animated Background Orbs */}
      <div className="surreal-orb surreal-orb-lime w-[800px] h-[800px] -top-64 -left-64 animate-float opacity-50"></div>
      <div className="surreal-orb surreal-orb-coral w-[600px] h-[600px] top-1/3 -right-48 animate-float-delayed opacity-40"></div>
      <div className="surreal-orb surreal-orb-navy w-[500px] h-[500px] bottom-0 left-1/3 animate-pulse-glow opacity-30"></div>
      
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 gradient-mesh opacity-60"></div>
      <div className="absolute inset-0 cinematic-vignette"></div>
      
      <div className="section-container relative z-10 py-8">
        <div className="max-w-6xl mx-auto text-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Event Badge */}
            <div className="inline-flex items-center gap-2 glass-intense rounded-full px-5 py-2.5 animate-fade-in neon-highlight">
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-secondary" />
              <span className="text-sm font-bold tracking-widest text-primary-foreground">THE 2004 M00VE EXPERIENCE</span>
            </div>
            
            {/* Massive Headline */}
            <div className="space-y-4 animate-slide-up">
              <h1 className="headline-massive text-primary-foreground">
                <span className="block">THE</span>
                <span className="block text-secondary text-glow">2004</span>
                <span className="block">M00VE</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium">
                A Strong Body Is The Foundation Of Every Legacy You'll Ever Build
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="py-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <CountdownTimer />
            </div>

            {/* Primary CTA */}
            <div className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button 
                size="lg" 
                className="urgency-pulse bg-secondary hover:bg-secondary-dark text-primary font-black group relative overflow-hidden text-lg md:text-xl px-10 py-7 rounded-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <HugeiconsIcon icon={FlashIcon} size={22} />
                  JOIN THE MOVEMENT NOW
                  <HugeiconsIcon icon={ArrowRight02Icon} size={22} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 pt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <HugeiconsIcon icon={UserGroupIcon} size={20} className="text-secondary" />
                <span className="font-bold">10,000+</span>
                <span className="text-primary-foreground/70">Joining</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <HugeiconsIcon icon={Calendar01Icon} size={20} className="text-secondary" />
                <span className="font-bold">30</span>
                <span className="text-primary-foreground/70">Day Challenge</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <HugeiconsIcon icon={Tick02Icon} size={20} className="text-secondary" />
                <span className="font-bold text-secondary">FREE</span>
                <span className="text-primary-foreground/70">Entry</span>
              </div>
            </div>

            {/* 2004 Principle Cards - More Compact for Event Style */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 max-w-4xl mx-auto">
              <div className="event-card rounded-xl p-5 text-center animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                <HugeiconsIcon icon={BodyPartMuscleIcon} size={36} className="text-secondary mx-auto mb-3" />
                <p className="font-display text-3xl text-primary-foreground text-glow">2004</p>
                <p className="text-lg font-bold text-primary-foreground">STEPS</p>
                <p className="text-sm text-primary-foreground/60">Walk. Run. Move.</p>
              </div>
              <div className="event-card rounded-xl p-5 text-center animate-slide-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
                <HugeiconsIcon icon={Timer02Icon} size={36} className="text-secondary mx-auto mb-3" />
                <p className="font-display text-3xl text-primary-foreground text-glow">2004</p>
                <p className="text-lg font-bold text-primary-foreground">SECONDS</p>
                <p className="text-sm text-primary-foreground/60">Home workout.</p>
              </div>
              <div className="event-card rounded-xl p-5 text-center animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                <HugeiconsIcon icon={Dumbbell01Icon} size={36} className="text-secondary mx-auto mb-3" />
                <p className="font-display text-3xl text-primary-foreground text-glow">2004</p>
                <p className="text-lg font-bold text-primary-foreground">REPS</p>
                <p className="text-sm text-primary-foreground/60">Hit the gym.</p>
              </div>
            </div>

            {/* Cultural Anchor */}
            <div className="pt-8 animate-fade-in" style={{ animationDelay: '0.9s', animationFillMode: 'forwards' }}>
              <p className="text-sm italic text-primary-foreground/60">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-secondary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
