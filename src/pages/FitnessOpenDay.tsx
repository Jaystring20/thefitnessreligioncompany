import { Link } from 'react-router-dom';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CalendarBlank, MapPin } from '@phosphor-icons/react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
import ehaClinicsLogo from '@/assets/logos/eha-clinics-logo.png';

import dancingWarmup from '@/assets/events/fitness-open-day/dancing-warmup.jpg';
import finishEmbrace from '@/assets/events/fitness-open-day/finish-embrace.jpg';
import plankChallenge from '@/assets/events/fitness-open-day/plank-challenge.jpg';
import coachStance from '@/assets/events/fitness-open-day/coach-stance.jpg';
import vaibBanner from '@/assets/events/fitness-open-day/vaib-banner.jpg';
import juiceStation from '@/assets/events/fitness-open-day/juice-station.jpg';
import mcAddress from '@/assets/events/fitness-open-day/mc-address.jpg';
import plankWide from '@/assets/events/fitness-open-day/plank-wide.jpg';
import athletePrep from '@/assets/events/fitness-open-day/athlete-prep.jpg';
import crowdWorkout from '@/assets/events/fitness-open-day/crowd-workout.jpg';
import groupWarmup from '@/assets/events/fitness-open-day/group-warmup.jpg';
import juiceBarCrew from '@/assets/events/fitness-open-day/juice-bar-crew.jpg';
import skaterVibes from '@/assets/events/fitness-open-day/skater-vibes.jpg';
import cyclingCrew from '@/assets/events/fitness-open-day/cycling-crew.jpg';
import coachDrills from '@/assets/events/fitness-open-day/coach-drills.jpg';
import vaibTentScene from '@/assets/events/fitness-open-day/vaib-tent-scene.jpg';
import yogaMatEnergy from '@/assets/events/fitness-open-day/yoga-mat-energy.jpg';
import vaibFlagCloseup from '@/assets/events/fitness-open-day/vaib-flag-closeup.jpg';
import vaibFlagWide from '@/assets/events/fitness-open-day/vaib-flag-wide.jpg';
import squatSession from '@/assets/events/fitness-open-day/squat-session.jpg';

const photos = [
  { src: dancingWarmup, caption: 'Dancing Warm-Up' },
  { src: vaibBanner, caption: 'Vaib Nation Banner' },
  { src: plankChallenge, caption: 'Plank Challenge' },
  { src: coachStance, caption: 'Coach in Action' },
  { src: crowdWorkout, caption: 'Crowd Workout' },
  { src: mcAddress, caption: 'MC Address' },
  { src: plankWide, caption: 'Plank Challenge Wide' },
  { src: athletePrep, caption: 'Athlete Prep' },
  { src: juiceStation, caption: 'Juice Station' },
  { src: finishEmbrace, caption: 'Finish Line Embrace' },
  { src: groupWarmup, caption: 'Group Warmup Session' },
  { src: juiceBarCrew, caption: 'Juice Bar Crew' },
  { src: skaterVibes, caption: 'Skater Vibes' },
  { src: cyclingCrew, caption: 'Cycling Crew' },
  { src: coachDrills, caption: 'Coach Leading Drills' },
  { src: vaibTentScene, caption: 'Vaib Tent Scene' },
  { src: yogaMatEnergy, caption: 'Yoga Mat Energy' },
  { src: vaibFlagCloseup, caption: 'Vaib Flag Close-Up' },
  { src: vaibFlagWide, caption: 'Vaib Flag Wide Shot' },
  { src: squatSession, caption: 'Squat Session' },
];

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
  const galleryAnim = useScrollAnimation();
  const activitiesAnim = useScrollAnimation();

  return (
    <>
      <InnerPageHero
        title="FITNESS OPEN DAY & MEDICAL OUTREACH"
        accentWord="OPEN DAY"
        subtitle="February 28, 2026 · Novare Mall, Sangotedo, Lagos"
      />

      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          {/* Back link */}
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-accent transition-colors mb-10"
          >
            <ArrowLeft size={16} weight="bold" /> Back to Events
          </Link>

          {/* Summary */}
          <div
            ref={summaryAnim.ref}
            className={`max-w-3xl mx-auto mb-20 animate-on-scroll ${summaryAnim.isVisible ? 'visible' : ''}`}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="secondary" className="font-semibold">Past Event</Badge>
              <span className="flex items-center gap-1.5 text-sm text-primary-foreground/60">
                <CalendarBlank size={16} weight="duotone" /> February 28, 2026
              </span>
              <span className="flex items-center gap-1.5 text-sm text-primary-foreground/60">
                <MapPin size={16} weight="duotone" /> Novare Mall, Sangotedo, Lagos
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight mb-6">
              A Community-Driven <span className="text-accent">Fitness & Wellness</span> Experience
            </h2>
            <div className="space-y-4 text-primary-foreground/70 text-lg leading-relaxed">
              <p>
                The Fitness Open Day & Medical Outreach brought together fitness lovers, families, and wellness
                seekers for a morning of movement, health screenings, and genuine community connection — all
                powered by Vaib with medical support from EHA Clinics.
              </p>
              <p>
                From high-energy workout sessions and plank challenges to free health checks and a live juice bar,
                the day was packed with activities that celebrated what it means to move together. It was more than
                an event — it was the culture of fitness in action.
              </p>
            </div>
          </div>

          {/* What Went Down */}
          <div
            ref={activitiesAnim.ref}
            className={`max-w-4xl mx-auto mb-20 animate-on-scroll ${activitiesAnim.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-xl font-bold text-primary-foreground text-center mb-8">
              What Went <span className="text-secondary">Down</span>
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

          {/* Photo Gallery */}
          <div
            ref={galleryAnim.ref}
            className={`animate-on-scroll ${galleryAnim.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground text-center mb-10">
              Event <span className="text-secondary">Highlights</span>
            </h3>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              {photos.map((p) => (
                <div key={p.caption} className="relative overflow-hidden rounded-xl mb-4 group break-inside-avoid">
                  <img
                    src={p.src}
                    alt={p.caption}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-semibold text-primary-foreground">{p.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Partners */}
          <div className="max-w-3xl mx-auto my-16">
            <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/50 text-center mb-6">
              Brought to you by
            </p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <img src={fitnessReligionLogo} alt="Fitness Religion" className="h-14 md:h-18 w-auto object-contain opacity-80" />
              <img src={ehaClinicsLogo} alt="EHA Clinics" className="h-12 md:h-16 w-auto object-contain opacity-80" />
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-primary-foreground/60 mb-6 text-lg italic">
              Ready for the next one?
            </p>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent">
              <a href="/challenge#register">Register for 2004 M00VE</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default FitnessOpenDay;
