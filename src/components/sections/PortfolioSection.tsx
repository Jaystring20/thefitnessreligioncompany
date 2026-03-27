import { Link } from 'react-router-dom';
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
  const { ref: quarterlyRef, isVisible: quarterlyVisible } = useScrollAnimation();


  const features = [
    {
      icon: AwardIcon,
      title: "F — FITNESS",
      description: "The 22K 4 GLORY Race, Hydrox-style extreme bootcamps, and mass group workouts."
    },
    {
      icon: Dumbbell01Icon,
      title: "R — RECREATION",
      description: "Vibe Village, Green Carpet Football, Live Music, and Chill Zones."
    },
    {
      icon: MusicNote01Icon,
      title: "E — EXPLORATION",
      description: "VR Real Estate experiences, Art & Makeup Masterclasses, and Networking."
    },
    {
      icon: Medal02Icon,
      title: "E — EXPERIENCE",
      description: "A high-energy fusion of nostalgia, pop culture, and future-proof health."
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
            <span className="text-lg font-bold text-secondary-foreground">APRIL 18TH, 2026</span>
            <span className="text-secondary-foreground/60">•</span>
            <HugeiconsIcon icon={Location01Icon} size={20} className="text-secondary-foreground" />
            <span className="text-lg font-bold text-secondary-foreground">NOVARE LEKKI MALL, LAGOS</span>
          </div>
          
          <h2 className="mb-4 text-primary-foreground">
            More Than a Workout. <span className="text-secondary">An Experiential Event.</span>
          </h2>
          <p className={`text-lg text-primary-foreground/70 transition-all duration-500 delay-200 ${
            headerVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            On Day 14 of the challenge, we gather for the <span className="font-bold text-secondary">FREE</span> (Fitness Religion Experiential Event)—a massive celebration of movement and culture. Then we finish the final 16 days stronger than ever.
          </p>

          {/* Venue Address Block */}
          <div className={`mt-6 flex flex-col items-center gap-1 transition-all duration-500 delay-300 ${
            headerVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <p className="text-primary-foreground font-bold text-base">📍 Novare Lekki Mall</p>
            <p className="text-primary-foreground/50 text-sm text-center">Cnr of Lekki-Epe Expressway & Monastery Road, Sangotedo, Lagos 106104</p>
            <a
              href="https://www.google.com/maps/dir//Novare+Mall+Lekki,+Cnr+of+Lekki-Epe+Expressway+%26+Monastery+Rd,+Sangotedo,+Lagos+106104"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold text-sm mt-1 hover:underline"
            >
              Get Directions →
            </a>
          </div>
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

        {/* Quarterly Event Schedule */}
        <div
          ref={quarterlyRef}
          className={`max-w-6xl mx-auto mb-16 transition-all duration-700 ${
            quarterlyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-center text-primary-foreground/70 text-base mb-8 max-w-3xl mx-auto">
            The <span className="font-bold text-secondary">F.R.E.E.</span> is a quarterly experiential event series organized by the <span className="font-bold text-accent">Fitness Religion Company</span>.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { edition: "Edition 1", quarter: "Q1", date: "April 4th, 2026", location: "Novare Lekki Mall, Lagos", active: true },
              { edition: "Edition 2", quarter: "Q2", date: "Coming Soon", location: "Location TBD", active: false },
              { edition: "Edition 3", quarter: "Q3", date: "Coming Soon", location: "Location TBD", active: false },
              { edition: "Edition 4", quarter: "Q4", date: "Coming Soon", location: "Location TBD", active: false },
            ].map((event, i) => (
              <div
                key={i}
                className={`rounded-xl p-5 text-center border-2 transition-all duration-300 ${
                  event.active
                    ? 'border-accent bg-accent/10'
                    : 'border-primary-foreground/10 bg-primary-foreground/5'
                }`}
              >
                <span className={`text-xs font-bold tracking-widest ${event.active ? 'text-accent' : 'text-primary-foreground/40'}`}>
                  {event.quarter}
                </span>
                <h5 className={`font-display text-lg mt-1 ${event.active ? 'text-primary-foreground' : 'text-primary-foreground/50'}`}>
                  {event.edition}
                </h5>
                <div className="mt-3 space-y-1">
                  <p className={`text-sm font-semibold flex items-center justify-center gap-1 ${event.active ? 'text-secondary' : 'text-primary-foreground/30'}`}>
                    <HugeiconsIcon icon={Calendar01Icon} size={14} /> {event.date}
                  </p>
                  <p className={`text-xs flex items-center justify-center gap-1 ${event.active ? 'text-primary-foreground/60' : 'text-primary-foreground/25'}`}>
                    <HugeiconsIcon icon={Location01Icon} size={14} /> {event.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-accent/40 text-accent hover:bg-accent/10 hover:border-accent font-semibold">
              <Link to="/events">
                Explore All Events <HugeiconsIcon icon={ArrowRight02Icon} size={16} className="ml-1.5" />
              </Link>
            </Button>
          </div>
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

        {/* Google Map Embed */}
        <div className="max-w-5xl mx-auto mb-12">
          <p className="text-center text-sm font-bold tracking-[0.2em] text-accent mb-4">FIND US HERE</p>
          <div className="rounded-2xl border border-secondary/20 overflow-hidden shadow-[0_0_40px_-10px_hsl(var(--secondary)/0.15)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.8377!2d3.5372!3d6.4398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf70a0a3028e7%3A0x5c0a4b6b6e6b6e6b!2sNovare%20Mall%20Lekki!5e0!3m2!1sen!2sng!4v1700000000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Novare Lekki Mall location"
              className="w-full"
            />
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

      </div>
    </section>
  );
};

export default EventSection;
