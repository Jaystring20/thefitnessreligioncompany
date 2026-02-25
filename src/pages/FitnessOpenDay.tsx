import { Link } from 'react-router-dom';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, CalendarBlank, Clock, MapPin } from '@phosphor-icons/react';
import useScrollAnimation from '@/hooks/useScrollAnimation';
import flyerImage from '@/assets/events/fitness-open-day-flyer.jpg';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
import ehaClinicsLogo from '@/assets/logos/eha-clinics-logo.png';

const activities = [
  { emoji: '🏋️', label: 'Workout Sessions' },
  { emoji: '🎮', label: 'Fun Games' },
  { emoji: '🧃', label: 'Juice Bar' },
  { emoji: '🩺', label: 'Free Health Checks' },
  { emoji: '🤝', label: 'Networking' },
  { emoji: '🎶', label: 'Live Music & Vibes' },
];

const FitnessOpenDay = () => {
  const summaryAnim = useScrollAnimation();
  const activitiesAnim = useScrollAnimation();
  const detailsAnim = useScrollAnimation();
  const flyerAnim = useScrollAnimation();
  const ctaAnim = useScrollAnimation();

  return (
    <>
      <InnerPageHero
        title="FITNESS OPEN DAY & MEDICAL OUTREACH"
        accentWord="OPEN DAY"
        subtitle="February 28, 2026 — Novare Mall, Sangotedo, Lagos"
      />

      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          {/* Back link */}
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors mb-10"
          >
            <ArrowLeft size={16} weight="bold" /> Back to Events
          </Link>

          {/* Summary */}
          <div
            ref={summaryAnim.ref}
            className={`max-w-3xl mx-auto text-center mb-16 animate-on-scroll ${summaryAnim.isVisible ? 'visible' : ''}`}
          >
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <Badge className="bg-accent/20 text-accent border-accent/40 font-semibold">
                F.R.E.E. Event
              </Badge>
              <Badge variant="secondary" className="font-semibold">
                Powered by Vaib
              </Badge>
              <Badge variant="outline" className="border-primary-foreground/30 text-primary-foreground/70 font-semibold">
                EHA Clinics (JCI Accredited)
              </Badge>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight mb-4">
              A Community-Driven <span className="text-accent">Fitness & Wellness</span> Experience
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed">
              Join us for a morning of movement, health, and connection. This Fitness Religion
              Experiential Event (F.R.E.E.) brings together fitness enthusiasts and wellness
              seekers for free workouts, medical screenings by EHA Clinics, games, networking,
              and so much more — all powered by Vaib.
            </p>
          </div>

          {/* Activities */}
          <div
            ref={activitiesAnim.ref}
            className={`max-w-4xl mx-auto mb-16 animate-on-scroll ${activitiesAnim.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-xl font-bold text-primary-foreground text-center mb-8">
              What to <span className="text-secondary">Expect</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {activities.map((a) => (
                <div
                  key={a.label}
                  className="rounded-xl border border-accent/20 bg-primary-foreground/5 p-4 text-center hover:border-accent/50 transition-colors"
                >
                  <span className="text-3xl block mb-2">{a.emoji}</span>
                  <span className="text-sm font-semibold text-primary-foreground">{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Details card + flyer */}
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mb-16">
            <div
              ref={detailsAnim.ref}
              className={`animate-on-scroll ${detailsAnim.isVisible ? 'visible' : ''}`}
            >
              <Card className="bg-primary-foreground/5 border border-accent/30 h-full">
                <CardContent className="p-8 flex flex-col justify-center h-full space-y-6">
                  <h3 className="text-2xl font-bold text-primary-foreground">Event Details</h3>
                  <div className="space-y-4 text-primary-foreground/80">
                    <div className="flex items-start gap-3">
                      <CalendarBlank size={22} weight="duotone" className="text-accent mt-0.5" />
                      <div>
                        <p className="font-semibold text-primary-foreground">Date</p>
                        <p>Saturday, February 28, 2026</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={22} weight="duotone" className="text-accent mt-0.5" />
                      <div>
                        <p className="font-semibold text-primary-foreground">Time</p>
                        <p>8:00 AM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin size={22} weight="duotone" className="text-accent mt-0.5" />
                      <div>
                        <p className="font-semibold text-primary-foreground">Venue</p>
                        <p>Novare Mall, Sangotedo, Lekki, Lagos</p>
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-secondary/20 text-secondary border-secondary/40 w-fit font-semibold">
                    FREE Entry
                  </Badge>
                </CardContent>
              </Card>
            </div>

            <div
              ref={flyerAnim.ref}
              className={`animate-on-scroll ${flyerAnim.isVisible ? 'visible' : ''}`}
            >
              <img
                src={flyerImage}
                alt="Fitness Open Day & Medical Outreach event flyer"
                className="rounded-xl w-full h-full object-cover border border-primary-foreground/10"
                loading="lazy"
              />
            </div>
          </div>

          {/* Partners */}
          <div className="max-w-3xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/50 text-center mb-6">
              Brought to you by
            </p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <img src={fitnessReligionLogo} alt="Fitness Religion" className="h-14 md:h-18 w-auto object-contain opacity-80" />
              <img src={ehaClinicsLogo} alt="EHA Clinics" className="h-12 md:h-16 w-auto object-contain opacity-80" />
            </div>
          </div>

          {/* CTA */}
          <div
            ref={ctaAnim.ref}
            className={`text-center animate-on-scroll ${ctaAnim.isVisible ? 'visible' : ''}`}
          >
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg px-10 border-2 border-accent">
              <Link to="/challenge#register">
                Get Involved <ArrowRight size={18} weight="bold" className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default FitnessOpenDay;
