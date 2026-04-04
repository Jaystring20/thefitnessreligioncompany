import { useEffect, useState, useRef } from 'react';
import communityLeapImg from '@/assets/community/community-leap.jpg';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon, UserGroupIcon, Calendar01Icon, Tick02Icon, PlayIcon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import CountdownTimer from '@/components/CountdownTimer';
import ManifestoVideoDialog from '@/components/ManifestoVideoDialog';
import { useSiteContent } from '@/hooks/useSiteContent';

const HERO_DEFAULTS = {
  badge_text: 'THE 2004 M00VE EXPERIENCE',
  subtitle: 'Reclaim your vitality. Join the cultural movement that turns 2,004 steps into a lifestyle of strength.',
  countdown_date: '2026-03-29T00:00:00',
  registered_count: '2,000+',
  day_count: '30',
  cta_primary: 'JOIN THE MOVEMENT',
  hero_image_url: '/lovable-uploads/hero-athlete.png',
};

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const shakeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const { content } = useSiteContent('hero', HERO_DEFAULTS);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to replay animations on scroll into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(false);
          // Force reflow to restart animations
          void section.offsetHeight;
          requestAnimationFrame(() => setIsVisible(true));
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Screen shake when EXPERIENCE lands
  useEffect(() => {
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    if (isVisible) {
      shakeTimerRef.current = setTimeout(() => {
        sectionRef.current?.classList.add('animate-screen-shake');
        setTimeout(() => sectionRef.current?.classList.remove('animate-screen-shake'), 500);
      }, 2150);
    }
    return () => {if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);};
  }, [isVisible]);

  const textParallax = scrollY * 0.25;
  const imageParallax = scrollY * 0.12;
  const bgParallax = scrollY * 0.04;

  return (
    <section ref={sectionRef} className={`relative overflow-hidden min-h-screen flex items-center pt-24 md:pt-28 ${isVisible ? 'hero-animate' : 'hero-hidden'}`}>
      
      {/* Ambient Gradient Background — slow breathing */}
      <div
        className="absolute inset-0 animate-ambient-gradient"
        style={{
          background: 'linear-gradient(135deg, hsl(220 18% 5%) 0%, hsl(220 15% 10%) 25%, hsl(220 18% 6%) 50%, hsl(220 12% 12%) 75%, hsl(220 18% 5%) 100%)',
          backgroundSize: '200% 200%',
          transform: `translateY(${bgParallax}px)`
        }} />


      {/* Geometric Accent 1 */}
      <div
        className="absolute top-[12%] right-[8%] w-48 h-48 md:w-80 md:h-80 border border-secondary/12 rounded-sm animate-architectural-drift pointer-events-none"
        style={{ transform: `rotate(15deg) translateY(${-scrollY * 0.06}px)` }} />


      {/* Geometric Accent 2 */}
      <div
        className="absolute bottom-[18%] left-[4%] w-36 h-36 md:w-60 md:h-60 border border-secondary/10 rounded-full animate-architectural-drift pointer-events-none"
        style={{ animationDelay: '4s', transform: `rotate(-5deg) translateY(${-scrollY * 0.09}px)` }} />


      {/* Geometric Accent 3 */}
      <div
        className="absolute top-[35%] left-[12%] w-px h-48 md:h-72 bg-gradient-to-b from-transparent via-secondary/15 to-transparent animate-architectural-drift pointer-events-none"
        style={{ animationDelay: '6s', transform: `rotate(20deg) translateY(${-scrollY * 0.05}px)` }} />


      {/* Main Content */}
      <div className="section-container relative z-10 py-4 sm:py-8 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center min-h-[60vh] md:min-h-[70vh]">
          
          {/* LEFT COLUMN */}
          <div
            className="space-y-4 md:space-y-6 text-center md:text-left order-1"
            style={{ transform: `translateY(${-textParallax}px)` }}>

            {/* Badge */}
            <div className="hero-el hero-el-badge inline-flex items-center gap-2 bg-accent rounded-full px-3 sm:px-5 py-2 sm:py-2.5 mx-auto md:mx-0">
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-accent-foreground" />
              <span className="text-xs sm:text-sm font-bold tracking-widest text-accent-foreground">THE 2004 M00VE EXPERIENCE</span>
            </div>

            {/* Headline */}
            <div className="space-y-1 relative">
              {/* Bouncing Ball */}
              <div className="bouncing-ball hero-el" />
              <h1 className="headline-massive">
                <span className="block text-primary-foreground hero-el hero-el-the">
                  THE
                </span>
                <span
                  className="block hero-el hero-el-2004"
                  style={{
                    color: 'hsl(42 70% 55%)',
                    backgroundImage: 'linear-gradient(90deg, hsl(42 70% 55%) 0%, hsl(42 70% 55%) 35%, hsl(50 100% 85%) 50%, hsl(42 70% 55%) 65%, hsl(42 70% 55%) 100%)',
                    backgroundSize: '200% 100%',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>

                  2004
                </span>
                <span className="block hero-el hero-el-moove">
                  <span className="text-primary-foreground">M</span>
                  <span className="text-accent">00</span>
                  <span className="text-primary-foreground">VE</span>
                </span>
                <span className="block text-secondary hero-el hero-el-experience">
                  EXPERIENCE
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-xl text-primary-foreground/80 max-w-[85%] sm:max-w-[90%] md:max-w-md leading-relaxed italic font-light hero-el hero-el-subtitle mx-auto md:mx-0">
              Reclaim your vitality. Join the cultural movement that turns 2,004 steps into a lifestyle of strength.
            </p>

            {/* Countdown */}
            <div className="hero-el hero-el-countdown relative">
              <div className="ripple-ring hero-el-ripple-1" />
              <div className="ripple-ring hero-el-ripple-2" />
              <CountdownTimer targetDate="2026-03-29T00:00:00" label="CHALLENGE STARTS IN" />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            className="relative order-2 flex justify-center md:justify-end"
            style={{ transform: `translateY(${-imageParallax}px)` }}>

            <div className="relative hero-energy-trail">
              <div className="absolute -top-8 -left-8 w-32 h-32 md:w-48 md:h-48 rounded-full bg-accent/15 blur-3xl animate-energy-orb-1 pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-28 h-28 md:w-40 md:h-40 rounded-full bg-secondary/20 blur-2xl animate-energy-orb-2 pointer-events-none" />
              <div className="absolute top-1/3 -right-10 w-20 h-20 md:w-32 md:h-32 rounded-full bg-accent/10 blur-2xl animate-energy-orb-3 pointer-events-none" />
              
              {[...Array(12)].map((_, i) =>
              <div
                key={i}
                className="absolute rounded-full pointer-events-none animate-particle"
                style={{
                  width: `${3 + i % 4 * 2}px`,
                  height: `${3 + i % 4 * 2}px`,
                  background: i % 3 === 0 ? 'hsl(120 100% 50%)' : 'hsl(42 70% 55%)',
                  top: `${15 + i * 7 % 75}%`,
                  left: `${5 + i * 11 % 90}%`,
                  animationDelay: `${i * 0.6}s`,
                  animationDuration: `${3 + i % 3 * 2}s`
                }} />

              )}

              <img
                alt="Community member leaping with fist raised in triumph"
                className="relative z-10 w-full max-w-xs md:max-w-sm lg:max-w-xl h-auto object-cover rounded-2xl hero-el hero-el-image"

                style={{ objectPosition: 'center top' }} src="/lovable-uploads/hero-athlete.png" />

            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-center mt-6 px-4 sm:px-0 hero-el hero-el-cta">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-black group relative overflow-hidden text-xs sm:text-base md:text-lg px-4 sm:px-8 py-4 sm:py-6 rounded-full border-2 border-accent hover-lift w-full sm:w-auto" asChild>
            <a href="#prizes" className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
              <HugeiconsIcon icon={FlashIcon} size={16} className="shrink-0" />
              <span className="whitespace-normal sm:whitespace-nowrap text-center">JOIN THE MOVEMENT</span>
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="transition-transform group-hover:translate-x-2" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-secondary/40 text-secondary hover:text-primary-foreground hover:bg-secondary/20 bg-transparent font-bold text-xs sm:text-base md:text-lg px-4 sm:px-8 py-4 sm:py-6 rounded-full w-full sm:w-auto group" onClick={() => setManifestoOpen(true)}>
            <HugeiconsIcon icon={PlayIcon} size={18} className="shrink-0" />
            WATCH THE MANIFESTO
          </Button>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap gap-4 sm:gap-6 justify-center mt-6 md:mt-8 hero-el hero-el-stats">
          <div className="flex items-center gap-1.5 sm:gap-2 text-primary-foreground/90 text-sm sm:text-base">
            <HugeiconsIcon icon={UserGroupIcon} size={16} className="text-secondary" />
            <span className="font-bold">2,000+</span>
            <span className="text-primary-foreground/60 text-xs sm:text-sm">Registered</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 text-primary-foreground/90 text-sm sm:text-base">
            <HugeiconsIcon icon={Calendar01Icon} size={16} className="text-secondary" />
            <span className="font-bold">30</span>
            <span className="text-primary-foreground/60 text-xs sm:text-sm">Day Challenge</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 text-primary-foreground/90 text-sm sm:text-base">
            <HugeiconsIcon icon={Tick02Icon} size={16} className="text-accent" />
            <span className="font-bold text-accent">FREE</span>
            <span className="text-primary-foreground/60 text-xs sm:text-sm">Entry</span>
          </div>
        </div>
      </div>

      <ManifestoVideoDialog open={manifestoOpen} onOpenChange={setManifestoOpen} />
    </section>);

};

export default HeroSection;