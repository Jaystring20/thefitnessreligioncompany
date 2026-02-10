import { useEffect, useState, useRef } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon, UserGroupIcon, Calendar01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import CountdownTimer from '@/components/CountdownTimer';

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger screen shake when EXPERIENCE lands (~1.4s delay + ~0.5s into animation)
  useEffect(() => {
    const timer = setTimeout(() => {
      sectionRef.current?.classList.add('animate-screen-shake');
      setTimeout(() => sectionRef.current?.classList.remove('animate-screen-shake'), 500);
    }, 1900);
    return () => clearTimeout(timer);
  }, []);

  const textParallax = scrollY * 0.25;
  const imageParallax = scrollY * 0.12;
  const bgParallax = scrollY * 0.04;

  return (
    <section ref={sectionRef} className="relative overflow-hidden min-h-screen flex items-center pt-24 md:pt-28">
      
      {/* Ambient Gradient Background — slow breathing */}
      <div 
        className="absolute inset-0 animate-ambient-gradient"
        style={{
          background: 'linear-gradient(135deg, hsl(220 18% 5%) 0%, hsl(220 15% 10%) 25%, hsl(220 18% 6%) 50%, hsl(220 12% 12%) 75%, hsl(220 18% 5%) 100%)',
          backgroundSize: '200% 200%',
          transform: `translateY(${bgParallax}px)`,
        }}
      />

      {/* Geometric Accent 1 — Architectural rectangle, top-right */}
      <div 
        className="absolute top-[12%] right-[8%] w-48 h-48 md:w-80 md:h-80 border border-secondary/12 rounded-sm animate-architectural-drift pointer-events-none"
        style={{ 
          transform: `rotate(15deg) translateY(${-scrollY * 0.06}px)`,
        }}
      />

      {/* Geometric Accent 2 — Circle, bottom-left */}
      <div 
        className="absolute bottom-[18%] left-[4%] w-36 h-36 md:w-60 md:h-60 border border-secondary/10 rounded-full animate-architectural-drift pointer-events-none"
        style={{ 
          animationDelay: '4s',
          transform: `rotate(-5deg) translateY(${-scrollY * 0.09}px)`,
        }}
      />

      {/* Geometric Accent 3 — Vertical gold thread */}
      <div 
        className="absolute top-[35%] left-[12%] w-px h-48 md:h-72 bg-gradient-to-b from-transparent via-secondary/15 to-transparent animate-architectural-drift pointer-events-none"
        style={{ 
          animationDelay: '6s',
          transform: `rotate(20deg) translateY(${-scrollY * 0.05}px)`,
        }}
      />

      {/* Main Content */}
      <div 
        className="section-container relative z-10 py-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          
          {/* LEFT COLUMN — Text with parallax */}
          <div 
            className="space-y-6 lg:space-y-8 text-left order-1"
            style={{ transform: `translateY(${-textParallax}px)` }}
          >
            {/* Badge — Grows from center */}
            <div 
              className="inline-flex items-center gap-2 bg-accent rounded-full px-5 py-2.5 animate-badge-reveal"
              style={{ animationDelay: '0.2s' }}
            >
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-accent-foreground" />
              <span className="text-sm font-bold tracking-widest text-accent-foreground">THE 2004 M00VE EXPERIENCE</span>
            </div>

            {/* Headline — Staggered mask reveals with dramatic timing */}
            <div className="space-y-1">
              <h1 className="headline-massive">
                <span 
                  className="block text-primary-foreground animate-cascade-bounce" 
                  style={{ animationDelay: '0.5s' }}
                >
                  THE
                </span>
                <span 
                  className="block" 
                  style={{ 
                    opacity: 0,
                    animationName: 'cascadeBounce, lightSweep',
                    animationDuration: '0.7s, 1.8s',
                    animationTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1), ease-in-out',
                    animationDelay: '0.8s, 2.2s',
                    animationFillMode: 'forwards, forwards',
                    animationIterationCount: '1, 1',
                    color: 'hsl(42 70% 55%)',
                    backgroundImage: 'linear-gradient(90deg, hsl(42 70% 55%) 0%, hsl(42 70% 55%) 35%, hsl(50 100% 85%) 50%, hsl(42 70% 55%) 65%, hsl(42 70% 55%) 100%)',
                    backgroundSize: '200% 100%',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  2004
                </span>
                <span 
                  className="block animate-cascade-bounce" 
                  style={{ animationDelay: '1.1s' }}
                >
                  <span className="text-primary-foreground">M</span>
                  <span className="text-accent">00</span>
                  <span className="text-primary-foreground">VE</span>
                </span>
                <span 
                  className="block text-secondary animate-cascade-bounce" 
                  style={{ animationDelay: '1.4s' }}
                >
                  EXPERIENCE
                </span>
              </h1>
            </div>

            {/* Subtitle — Gentle rise */}
            <p 
              className="text-lg md:text-xl text-primary-foreground/80 max-w-md leading-relaxed italic font-light animate-hero-rise" 
              style={{ animationDelay: '2.0s' }}
            >
              From Healthy Bodies to Resilient Legacies
            </p>

            {/* Countdown — Splash ripple from headline impact */}
            <div 
              className="animate-splash-ripple" 
              style={{ animationDelay: '1.7s' }}
            >
              <div className="ripple-ring" style={{ animationDelay: '1.7s', animation: 'rippleRing 1.2s ease-out 1.7s forwards' }} />
              <div className="ripple-ring" style={{ animation: 'rippleRing 1.2s ease-out 1.9s forwards' }} />
              <CountdownTimer />
            </div>
          </div>

          {/* RIGHT COLUMN — Athlete with cinematic scale + focus pull */}
          <div 
            className="relative order-2 flex justify-center lg:justify-end"
            style={{ transform: `translateY(${-imageParallax}px)` }}
          >
            <div className="relative hero-energy-trail">
              {/* Energy orbs */}
              <div className="absolute -top-8 -left-8 w-32 h-32 md:w-48 md:h-48 rounded-full bg-accent/15 blur-3xl animate-energy-orb-1 pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-28 h-28 md:w-40 md:h-40 rounded-full bg-secondary/20 blur-2xl animate-energy-orb-2 pointer-events-none" />
              <div className="absolute top-1/3 -right-10 w-20 h-20 md:w-32 md:h-32 rounded-full bg-accent/10 blur-2xl animate-energy-orb-3 pointer-events-none" />
              
              {/* Particle dots */}
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute rounded-full pointer-events-none animate-particle"
                  style={{
                    width: `${3 + (i % 4) * 2}px`,
                    height: `${3 + (i % 4) * 2}px`,
                    background: i % 3 === 0 ? 'hsl(120 100% 50%)' : 'hsl(42 70% 55%)',
                    top: `${15 + (i * 7) % 75}%`,
                    left: `${5 + (i * 11) % 90}%`,
                    animationDelay: `${i * 0.6}s`,
                    animationDuration: `${3 + (i % 3) * 2}s`,
                  }}
                />
              ))}

              <img 
                alt="Athlete in motion" 
                className="relative z-10 w-full max-w-lg lg:max-w-xl h-auto object-cover rounded-2xl animate-cinematic-reveal" 
                style={{ animationDelay: '0.6s' }}
                src="/lovable-uploads/258a8174-25d3-4db3-bcd6-318b4c9a54bb.jpg" 
              />
            </div>
          </div>
        </div>

        {/* CTAs — Gentle emergence, no blur */}
        <div 
          className="flex flex-wrap gap-4 justify-center mt-12 animate-gentle-emerge" 
          style={{ animationDelay: '2.6s' }}
        >
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-black group relative overflow-hidden text-base md:text-lg px-8 py-6 rounded-full border-2 border-accent hover-lift">
            <span className="relative z-10 flex items-center gap-2">
              <HugeiconsIcon icon={FlashIcon} size={20} />
              JOIN THE MOVEMENT
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="transition-transform group-hover:translate-x-2" />
            </span>
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-secondary text-secondary bg-transparent hover:bg-secondary/10 font-bold text-base md:text-lg px-8 py-6 rounded-full">
            EXPLORE THE CHALLENGE
          </Button>
        </div>

        {/* Stats Bar — Gentle emergence */}
        <div 
          className="flex flex-wrap gap-6 justify-center mt-8 animate-gentle-emerge" 
          style={{ animationDelay: '2.9s' }}
        >
          <div className="flex items-center gap-2 text-primary-foreground/90">
            <HugeiconsIcon icon={UserGroupIcon} size={18} className="text-secondary" />
            <span className="font-bold">10,000+</span>
            <span className="text-primary-foreground/60 text-sm">Joining</span>
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/90">
            <HugeiconsIcon icon={Calendar01Icon} size={18} className="text-secondary" />
            <span className="font-bold">30</span>
            <span className="text-primary-foreground/60 text-sm">Day Challenge</span>
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/90">
            <HugeiconsIcon icon={Tick02Icon} size={18} className="text-accent" />
            <span className="font-bold text-accent">FREE</span>
            <span className="text-primary-foreground/60 text-sm">Entry</span>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
