import { Link } from 'react-router-dom';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CalendarBlank, MapPin } from '@phosphor-icons/react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
import pocariSweatLogo from '@/assets/logos/pocari-sweat-logo.png';

import sprintLineup from '@/assets/gallery/sprint-lineup.jpg';
import sprintLineupAlt from '@/assets/gallery/sprint-lineup-alt.jpg';
import sprintStartTrio from '@/assets/gallery/sprint-start-trio.jpg';
import plankChallenge from '@/assets/gallery/plank-challenge.jpg';
import plankRedcarpet from '@/assets/gallery/plank-redcarpet.jpg';
import finishLineJoy from '@/assets/gallery/finish-line-joy.jpg';
import finishLineClose from '@/assets/gallery/finish-line-close.jpg';
import crewPose from '@/assets/gallery/crew-pose.jpg';
import crewGolden from '@/assets/gallery/crew-golden.jpg';
import fullSquad from '@/assets/gallery/full-squad.jpg';
import djVibes from '@/assets/gallery/dj-vibes.jpg';
import jumpEnergy from '@/assets/gallery/jump-energy.jpg';

const videos = [
  { src: '/gallery/video-1.mp4', caption: 'Sprint Showdown' },
  { src: '/gallery/video-2.mp4', caption: 'Plank Challenge' },
  { src: '/gallery/video-3.mp4', caption: 'Community Energy' },
  { src: '/gallery/video-4.mp4', caption: 'DJ-Powered Workouts' },
  { src: '/gallery/video-5.mp4', caption: 'Finish Line Moments' },
  { src: '/gallery/video-6.mp4', caption: 'Squad Goals' },
];

const photos = [
  { src: sprintLineup, caption: 'Sprint Lineup' },
  { src: sprintLineupAlt, caption: 'Ready to Run' },
  { src: sprintStartTrio, caption: 'On Your Marks' },
  { src: plankChallenge, caption: 'Plank Challenge' },
  { src: plankRedcarpet, caption: 'Red Carpet Plank' },
  { src: finishLineJoy, caption: 'Finish Line Joy' },
  { src: finishLineClose, caption: 'Crossing the Line' },
  { src: crewPose, caption: 'Crew Pose' },
  { src: crewGolden, caption: 'Golden Hour Crew' },
  { src: fullSquad, caption: 'Full Squad' },
  { src: djVibes, caption: 'DJ Vibes' },
  { src: jumpEnergy, caption: 'Jump Energy' },
];

const FREEMiniSeries = () => {
  const summaryAnim = useScrollAnimation();
  const galleryAnim = useScrollAnimation();

  return (
    <>
      <InnerPageHero
        title="F.R.E.E MINI SERIES"
        accentWord="SERIES"
        subtitle="2025 · Lagos, Nigeria"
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
                <CalendarBlank size={16} weight="duotone" /> 2025
              </span>
              <span className="flex items-center gap-1.5 text-sm text-primary-foreground/60">
                <MapPin size={16} weight="duotone" /> Lagos, Nigeria
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight mb-6">
              Powered by <span className="text-accent">Pocari Sweat</span>
            </h2>
            <div className="space-y-4 text-primary-foreground/70 text-lg leading-relaxed">
              <p>
                The F.R.E.E Mini Series was an experiential fitness series powered by Pocari Sweat, bringing high-octane energy to Lagos. From sprint showdowns and plank challenges to community workouts and DJ-fuelled vibes — every edition was a celebration of movement.
              </p>
              <p>
                Participants pushed their limits, competed for bragging rights, and connected with a growing community of fitness enthusiasts across the city. It set the stage for everything the Fitness Religion Company is building.
              </p>
            </div>
          </div>

          {/* Partners */}
          <div className="flex items-center justify-center gap-8 mb-16">
            <img src={fitnessReligionLogo} alt="Fitness Religion" className="h-10 md:h-14 object-contain opacity-80" />
            <span className="text-primary-foreground/30 text-2xl font-thin">×</span>
            <img src={pocariSweatLogo} alt="Pocari Sweat" className="h-10 md:h-14 object-contain opacity-80" />
          </div>

          {/* Gallery */}
          <div
            ref={galleryAnim.ref}
            className={`animate-on-scroll ${galleryAnim.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground text-center mb-10">
              Event <span className="text-secondary">Highlights</span>
            </h3>

            {/* Videos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {videos.map((v) => (
                <div key={v.src} className="relative rounded-xl overflow-hidden group aspect-video">
                  <video
                    src={v.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-primary/80 to-transparent pointer-events-none">
                    <p className="text-sm font-semibold text-primary-foreground">{v.caption}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Photos */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              {photos.map((p) => (
                <div key={p.src} className="relative overflow-hidden rounded-xl mb-4 group break-inside-avoid">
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

export default FREEMiniSeries;
