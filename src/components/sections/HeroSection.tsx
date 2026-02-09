import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon, UserGroupIcon, Calendar01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import CountdownTimer from '@/components/CountdownTimer';

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroOpacity = Math.max(0, 1 - scrollY / 700);
  const textParallax = scrollY * 0.3;
  const imageParallax = scrollY * 0.15;
  const bgParallax = scrollY * 0.05;

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center pt-24 md:pt-28">
      
      {/* Ambient Gradient Background Layer */}
      <div 
        className="absolute inset-0 animate-ambient-gradient"
        style={{
          background: 'linear-gradient(135deg, hsl(220 18% 5%) 0%, hsl(220 15% 10%) 25%, hsl(220 18% 6%) 50%, hsl(220 12% 12%) 75%, hsl(220 18% 5%) 100%)',
          backgroundSize: '200% 200%',
          transform: `translateY(${bgParallax}px)`,
        }}
      />

      {/* Geometric Accent 1 - Top right, gold outline rectangle */}
      <div 
        className="absolute top-[15%] right-[10%] w-48 h-48 md:w-72 md:h-72 border border-secondary/20 rounded-sm animate-geometric-float pointer-events-none"
        style={{ 
          animationDelay: '0.1s',
          transform: `rotate(12deg) translateY(${-scrollY * 0.08}px)`,
        }}
      />

      {/* Geometric Accent 2 - Bottom left, gold outline line */}
      <div 
        className="absolute bottom-[20%] left-[5%] w-32 h-32 md:w-56 md:h-56 border border-secondary/15 rounded-full animate-geometric-float pointer-events-none"
        style={{ 
          animationDelay: '2s',
          transform: `rotate(-8deg) translateY(${-scrollY * 0.12}px)`,
        }}
      />

      {/* Geometric Accent 3 - Thin diagonal line */}
      <div 
        className="absolute top-[40%] left-[15%] w-px h-40 md:h-64 bg-gradient-to-b from-transparent via-secondary/20 to-transparent animate-geometric-float pointer-events-none"
        style={{ 
          animationDelay: '4s',
          transform: `rotate(25deg) translateY(${-scrollY * 0.06}px)`,
        }}
      />

      {/* Main Content */}
      <div 
        className="section-container relative z-10 py-8"
        style={{ opacity: heroOpacity }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          
          {/* LEFT COLUMN - Text Content with Parallax */}
          <div 
            className="space-y-6 lg:space-y-8 text-left order-1"
            style={{ transform: `translateY(${-textParallax}px)` }}
          >
            {/* Badge - Clip reveal */}
            <div 
              className="inline-flex items-center gap-2 bg-accent rounded-full px-5 py-2.5 animate-clip-reveal"
              style={{ animationDelay: '0.3s' }}
            >
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-accent-foreground" />
              <span className="text-sm font-bold tracking-widest text-accent-foreground">THE 2004 M00VE EXPERIENCE</span>
            </div>

            {/* Headline - Staggered clip reveals */}
            <div className="space-y-1">
              <h1 className="headline-massive">
                <span 
                  className="block text-primary-foreground animate-clip-reveal" 
                  style={{ animationDelay: '0.5s' }}
                >
                  THE
                </span>
                <span 
                  className="block text-secondary animate-focus-pull" 
                  style={{ animationDelay: '0.7s' }}
                >
                  2004
                </span>
                <span 
                  className="block animate-clip-reveal" 
                  style={{ animationDelay: '0.9s' }}
                >
                  <span className="text-primary-foreground">M</span>
                  <span className="text-accent">00</span>
                  <span className="text-primary-foreground">VE</span>
                </span>
              </h1>
            </div>

            {/* Subtitle - Subtle fade up */}
            <p 
              className="text-lg md:text-xl text-primary-foreground/80 max-w-md leading-relaxed italic font-light animate-subtle-fade-up" 
              style={{ animationDelay: '1.1s' }}
            >
              From Healthy Bodies to Resilient Legacies
            </p>

            {/* Countdown */}
            <div 
              className="animate-subtle-fade-up" 
              style={{ animationDelay: '1.3s' }}
            >
              <CountdownTimer />
            </div>
          </div>

          {/* RIGHT COLUMN - Athlete Image with Focus Pull */}
          <div 
            className="relative order-2 flex justify-center lg:justify-end"
            style={{ transform: `translateY(${-imageParallax}px)` }}
          >
            <div className="relative hero-energy-trail">
              <img 
                alt="Athlete in motion" 
                className="relative z-10 w-full max-w-lg lg:max-w-xl h-auto object-cover rounded-2xl animate-focus-pull" 
                style={{ animationDelay: '0.4s' }}
                src="/lovable-uploads/258a8174-25d3-4db3-bcd6-318b4c9a54bb.jpg" 
              />
            </div>
          </div>
        </div>

        {/* CTAs - Centered */}
        <div 
          className="flex flex-wrap gap-4 justify-center mt-12 animate-subtle-fade-up" 
          style={{ animationDelay: '1.5s' }}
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

        {/* Stats Bar */}
        <div 
          className="flex flex-wrap gap-6 justify-center mt-8 animate-subtle-fade-up" 
          style={{ animationDelay: '1.7s' }}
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

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10"
        style={{ opacity: heroOpacity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-secondary flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
