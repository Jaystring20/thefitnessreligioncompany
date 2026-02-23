import { Link } from 'react-router-dom';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarBlank, MapPin, ArrowRight } from '@phosphor-icons/react';
import useScrollAnimation from '@/hooks/useScrollAnimation';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';
import marathonHero from '@/assets/marathon-hero-1.jpg';

interface EventCard {
  title: string;
  date: string;
  location: string;
  description: string;
  href: string;
  image: string;
  status: 'upcoming' | 'past';
  cta: string;
}

const events: EventCard[] = [
  {
    title: '2004 M00VE Experience',
    date: 'Coming Soon',
    location: 'Lagos, Nigeria',
    description:
      'The flagship Fitness Religion movement challenge — a city-wide fitness experience blending competition, community, and culture.',
    href: '/challenge',
    image: mooveLogo,
    status: 'upcoming',
    cta: 'View Challenge',
  },
  {
    title: 'Brit Mini Marathon',
    date: 'April 2025',
    location: 'Lagos, Nigeria',
    description:
      'A high-energy mini marathon that brought together runners of all levels for a day of movement, music, and community.',
    href: '/events/brit-mini-marathon',
    image: marathonHero,
    status: 'past',
    cta: 'View Recap',
  },
];

const Events = () => {
  const headerAnim = useScrollAnimation();
  const upcomingAnim = useScrollAnimation();
  const pastAnim = useScrollAnimation();

  const upcoming = events.filter((e) => e.status === 'upcoming');
  const past = events.filter((e) => e.status === 'past');

  return (
    <>
      <InnerPageHero
        title="OUR EVENTS"
        accentWord="EVENTS"
        subtitle="From the track to the streets — every F.R.E.E. event is a movement."
      />

      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          {/* Section header */}
          <div
            ref={headerAnim.ref}
            className={`text-center mb-16 animate-on-scroll ${headerAnim.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight">
              Upcoming <span className="text-accent">Events</span>
            </h2>
            <p className="mt-3 text-primary-foreground/60 max-w-xl mx-auto">
              Don't miss what's next.
            </p>
          </div>

          {/* Upcoming */}
          <div
            ref={upcomingAnim.ref}
            className={`grid gap-8 md:grid-cols-1 max-w-3xl mx-auto mb-20 animate-on-scroll ${upcomingAnim.isVisible ? 'visible' : ''}`}
          >
            {upcoming.map((event) => (
              <Card
                key={event.href}
                className="bg-primary-foreground/5 border border-accent/30 overflow-hidden hover:border-accent/60 transition-colors group"
              >
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden bg-primary/50 flex items-center justify-center p-6">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="max-h-24 md:max-h-32 w-auto object-contain"
                      style={{ mixBlendMode: 'screen' }}
                    />
                  </div>
                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-accent/20 text-accent border-accent/40 font-semibold">
                        Upcoming
                      </Badge>
                    </div>
                    <h3 className="text-2xl font-bold text-primary-foreground mb-2">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-primary-foreground/60 mb-4">
                      <span className="flex items-center gap-1.5">
                        <CalendarBlank size={16} weight="duotone" /> {event.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} weight="duotone" /> {event.location}
                      </span>
                    </div>
                    <p className="text-primary-foreground/70 mb-6">{event.description}</p>
                    <Button asChild className="w-fit bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent">
                      <Link to={event.href}>
                        {event.cta} <ArrowRight size={16} weight="bold" className="ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Past events header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight">
              Past <span className="text-secondary">Events</span>
            </h2>
            <p className="mt-3 text-primary-foreground/60 max-w-xl mx-auto">
              Relive the moments.
            </p>
          </div>

          {/* Past */}
          <div
            ref={pastAnim.ref}
            className={`grid gap-8 md:grid-cols-1 max-w-3xl mx-auto animate-on-scroll ${pastAnim.isVisible ? 'visible' : ''}`}
          >
            {past.map((event) => (
              <Card
                key={event.href}
                className="bg-primary-foreground/5 border border-secondary/20 overflow-hidden hover:border-secondary/40 transition-colors group"
              >
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
                  </div>
                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary" className="font-semibold">
                        Past Event
                      </Badge>
                    </div>
                    <h3 className="text-2xl font-bold text-primary-foreground mb-2">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-primary-foreground/60 mb-4">
                      <span className="flex items-center gap-1.5">
                        <CalendarBlank size={16} weight="duotone" /> {event.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} weight="duotone" /> {event.location}
                      </span>
                    </div>
                    <p className="text-primary-foreground/70 mb-6">{event.description}</p>
                    <Button asChild variant="outline" className="w-fit border-secondary/30 text-primary-foreground hover:border-accent hover:text-accent">
                      <Link to={event.href}>
                        {event.cta} <ArrowRight size={16} weight="bold" className="ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Events;
