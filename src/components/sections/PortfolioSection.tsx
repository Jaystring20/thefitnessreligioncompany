import { HugeiconsIcon } from '@hugeicons/react';
import { Calendar01Icon, Location01Icon, AwardIcon, MusicNote01Icon, Dumbbell01Icon, Medal02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons';
import type { IconSvgElement } from '@hugeicons/react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import eventVenueMap from '@/assets/event-venue-map.png';

const EventSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: featuresRef, isVisible: featuresVisible, getDelay } = useStaggerAnimation(4, 150);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation();
  const { ref: demoRef, isVisible: demoVisible } = useScrollAnimation();

  const features = [
    {
      icon: AwardIcon,
      title: "20K 4 GLORY MARATHON",
      description: "Run it. Jog it. Walk it. Finish it. For glory, endurance, and prizes."
    },
    {
      icon: Dumbbell01Icon,
      title: "HYDROX 2004SECS BOOTCAMP",
      description: "Elite 25-person rotations every 33 minutes. E go hot. E go sweet."
    },
    {
      icon: MusicNote01Icon,
      title: "THE VIBE VILLAGE",
      description: "Food, smoothies, music, TikTok challenges, and masterclasses."
    },
    {
      icon: Medal02Icon,
      title: "REDEMPTION PAVILION",
      description: "Exchange your digital certificate for your physical Ambassador lanyard."
    }
  ];

  return (
    <section id="event" className="relative overflow-hidden bg-primary">
      <div className="section-container relative z-10">
        {/* Event Header */}
        <div 
          ref={headerRef}
          className={`section-header max-w-4xl mx-auto text-center transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-3 bg-secondary rounded-full px-5 py-3 mb-8 animate-bounce-in">
            <HugeiconsIcon icon={Calendar01Icon} size={20} className="text-secondary-foreground" />
            <span className="text-lg font-bold text-secondary-foreground">APRIL 4TH, 2026</span>
            <span className="text-secondary-foreground/60">•</span>
            <HugeiconsIcon icon={Location01Icon} size={20} className="text-secondary-foreground" />
            <span className="text-lg font-bold text-secondary-foreground">LAGOS, NIGERIA</span>
          </div>
          
          <h2 className="mb-4 text-primary-foreground">
            The <span className="text-secondary">2004 M00VE</span> Experience
          </h2>
          <p className={`text-lg text-primary-foreground/70 transition-all duration-500 delay-200 ${
            headerVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            After 30 days of discipline, we celebrate like only Nigerians can. <span className="font-bold text-primary-foreground">10,000+ strong.</span>
          </p>
        </div>

        {/* Event Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 text-center border-2 border-accent/20 hover:border-accent transition-all duration-300 hover-lift ${
                featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                <HugeiconsIcon icon={feature.icon as IconSvgElement} size={28} className="text-accent-foreground" />
              </div>
              <h4 className="font-display text-lg mb-2 text-primary-foreground">{feature.title}</h4>
              <p className="text-primary-foreground/60 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Venue Map */}
        <div
          ref={mapRef}
          className={`max-w-5xl mx-auto mb-12 transition-all duration-700 ${
            mapVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-center text-sm font-bold tracking-[0.2em] text-accent mb-4">VENUE LAYOUT</p>
          <div className="rounded-2xl border border-secondary/20 overflow-hidden shadow-[0_0_40px_-10px_hsl(var(--secondary)/0.15)]">
            <img src={eventVenueMap} alt="2004 M00VE event venue layout" className="w-full object-contain" />
          </div>
        </div>

        {/* Event CTA */}
        <div 
          ref={ctaRef}
          className={`text-center space-y-6 transition-all duration-500 ${
            ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-accent rounded-full px-4 py-2 flex items-center gap-2">
              <span>🎟️</span>
              <span className="text-accent-foreground font-semibold">FREE for 2004 Ambassadors</span>
            </div>
            <div className="bg-primary-foreground/10 rounded-full px-4 py-2 flex items-center gap-2 border border-primary-foreground/20">
              <span>💰</span>
              <span className="text-primary-foreground font-semibold">₦2,000 general admission</span>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-black group text-lg px-10 py-7 rounded-xl border-2 border-accent hover-lift"
          >
            <span className="flex items-center gap-2">
              🎟️ REGISTER FOR APRIL 4TH
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="transition-transform group-hover:translate-x-2" />
            </span>
          </Button>
        </div>

        {/* Event Day Demo */}
        <div
          ref={demoRef}
          className={`max-w-5xl mx-auto mt-16 transition-all duration-700 delay-200 ${
            demoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-center text-sm font-bold tracking-[0.2em] text-secondary mb-2">EVENT DAY DEMO</p>
          <p className="text-center text-primary-foreground/50 text-sm mb-6">A preview of what April 4th looks like</p>
          <div className="rounded-2xl overflow-hidden border border-primary-foreground/10 shadow-[0_0_60px_-15px_hsl(var(--accent)/0.2)]">
            <img src={eventVenueMap} alt="Event day demo prototype" className="w-full object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
