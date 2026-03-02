import { useState, useRef, useEffect, useCallback } from 'react';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Play, SpeakerSimpleSlash, SpeakerSimpleHigh } from '@phosphor-icons/react';

// --- Media data -----------------------------------------------------------

type MediaItem = {
  src: string;
  type: 'image' | 'video';
  caption: string;
  aspect: 'tall' | 'wide' | 'square';
  category: 'all' | 'events' | 'training' | 'community';
};

// Community photos
import communityConnect from '@/assets/community/community-connect.jpg';
import communityCrew from '@/assets/community/community-crew.jpg';
import communityDancer from '@/assets/community/community-dancer.jpg';
import communityKickDuo from '@/assets/community/community-kick-duo.jpg';
import communityLeap from '@/assets/community/community-leap.jpg';
import communityMagenta from '@/assets/community/community-magenta.jpg';
import communityMcJump from '@/assets/community/community-mc-jump.jpg';
import communityMcKick from '@/assets/community/community-mc-kick.jpg';
import communitySmile from '@/assets/community/community-smile.jpg';
import cultureOfFitness from '@/assets/community/culture-of-fitness.jpg';

// Batch 2 gallery photos
import plankChallenge from '@/assets/gallery/plank-challenge.jpg';
import coachAddress from '@/assets/gallery/coach-address.jpg';
import skateCrewFlag from '@/assets/gallery/skate-crew-flag.jpg';
import skateSession from '@/assets/gallery/skate-session.jpg';

// Batch 3 gallery photos
import plankRedcarpet from '@/assets/gallery/plank-redcarpet.jpg';
import skateFlagPose from '@/assets/gallery/skate-flag-pose.jpg';
import skateChase from '@/assets/gallery/skate-chase.jpg';
import skateLeader from '@/assets/gallery/skate-leader.jpg';
import skateSquadPose from '@/assets/gallery/skate-squad-pose.jpg';
import skateTrio from '@/assets/gallery/skate-trio.jpg';
import skateGirlSolo from '@/assets/gallery/skate-girl-solo.jpg';
import skateFamily from '@/assets/gallery/skate-family.jpg';
import skateKidFocus from '@/assets/gallery/skate-kid-focus.jpg';

// Batch 4 gallery photos
import djVibes from '@/assets/gallery/dj-vibes.jpg';
import girlsTrio from '@/assets/gallery/girls-trio.jpg';
import crewPose from '@/assets/gallery/crew-pose.jpg';
import confidentQueen from '@/assets/gallery/confident-queen.jpg';
import strikerPose from '@/assets/gallery/striker-pose.jpg';
import girlsTrioAlt from '@/assets/gallery/girls-trio-alt.jpg';
import bikeStance from '@/assets/gallery/bike-stance.jpg';
import fullSquad from '@/assets/gallery/full-squad.jpg';

// Batch 5 gallery photos
import duoStance from '@/assets/gallery/duo-stance.jpg';
import bikeFlex from '@/assets/gallery/bike-flex.jpg';
import soloQueen from '@/assets/gallery/solo-queen.jpg';
import crewGolden from '@/assets/gallery/crew-golden.jpg';
import blueBoss from '@/assets/gallery/blue-boss.jpg';

// Batch 6 gallery photos
import bottleRep from '@/assets/gallery/bottle-rep.jpg';
import physiqueStance from '@/assets/gallery/physique-stance.jpg';
import sprintStartTrio from '@/assets/gallery/sprint-start-trio.jpg';
import magentaReady from '@/assets/gallery/magenta-ready.jpg';
import finishLineJoy from '@/assets/gallery/finish-line-joy.jpg';
import flexSmile from '@/assets/gallery/flex-smile.jpg';
import doubleBicep from '@/assets/gallery/double-bicep.jpg';
import finishLineClose from '@/assets/gallery/finish-line-close.jpg';
import sprintLineup from '@/assets/gallery/sprint-lineup.jpg';
import sprintLineupAlt from '@/assets/gallery/sprint-lineup-alt.jpg';

// Batch 7 gallery photos
import speakerChill from '@/assets/gallery/speaker-chill.jpg';
import trioStanding from '@/assets/gallery/trio-standing.jpg';
import trioSquat from '@/assets/gallery/trio-squat.jpg';
import jumpEnergy from '@/assets/gallery/jump-energy.jpg';
import glamPose from '@/assets/gallery/glam-pose.jpg';
import muscleFlex from '@/assets/gallery/muscle-flex.jpg';
import bottleCloseup from '@/assets/gallery/bottle-closeup.jpg';

// Fitness Open Day event photos
import fodDancingWarmup from '@/assets/events/fitness-open-day/dancing-warmup.jpg';
import fodFinishEmbrace from '@/assets/events/fitness-open-day/finish-embrace.jpg';
import fodPlankChallenge from '@/assets/events/fitness-open-day/plank-challenge.jpg';
import fodCoachStance from '@/assets/events/fitness-open-day/coach-stance.jpg';
import fodVaibBanner from '@/assets/events/fitness-open-day/vaib-banner.jpg';
import fodJuiceStation from '@/assets/events/fitness-open-day/juice-station.jpg';
import fodMcAddress from '@/assets/events/fitness-open-day/mc-address.jpg';
import fodPlankWide from '@/assets/events/fitness-open-day/plank-wide.jpg';
import fodAthletePrep from '@/assets/events/fitness-open-day/athlete-prep.jpg';
import fodCrowdWorkout from '@/assets/events/fitness-open-day/crowd-workout.jpg';
import fodGroupWarmup from '@/assets/events/fitness-open-day/group-warmup.jpg';
import fodJuiceBarCrew from '@/assets/events/fitness-open-day/juice-bar-crew.jpg';
import fodSkaterVibes from '@/assets/events/fitness-open-day/skater-vibes.jpg';
import fodCyclingCrew from '@/assets/events/fitness-open-day/cycling-crew.jpg';
import fodCoachDrills from '@/assets/events/fitness-open-day/coach-drills.jpg';
import fodVaibTentScene from '@/assets/events/fitness-open-day/vaib-tent-scene.jpg';
import fodYogaMatEnergy from '@/assets/events/fitness-open-day/yoga-mat-energy.jpg';
import fodVaibFlagCloseup from '@/assets/events/fitness-open-day/vaib-flag-closeup.jpg';
import fodVaibFlagWide from '@/assets/events/fitness-open-day/vaib-flag-wide.jpg';
import fodSquatSession from '@/assets/events/fitness-open-day/squat-session.jpg';

const mediaItems: MediaItem[] = [
  // Videos
  { src: '/gallery/video-1.mp4', type: 'video', caption: 'The Energy Never Stops', aspect: 'tall', category: 'events' },
  { src: '/gallery/video-2.mp4', type: 'video', caption: 'Moving as One', aspect: 'square', category: 'events' },
  { src: '/gallery/video-3.mp4', type: 'video', caption: 'Push Beyond Limits', aspect: 'tall', category: 'training' },
  { src: '/gallery/video-4.mp4', type: 'video', caption: 'Strength in Numbers', aspect: 'square', category: 'community' },
  { src: '/gallery/video-5.mp4', type: 'video', caption: 'Community in Motion', aspect: 'square', category: 'community' },
  { src: '/gallery/video-6.mp4', type: 'video', caption: 'Never Stop Moving', aspect: 'tall', category: 'events' },
  // Photos
  { src: communityMcJump, type: 'image', caption: 'Air Time', aspect: 'tall', category: 'events' },
  { src: communityKickDuo, type: 'image', caption: 'Kick Duo', aspect: 'wide', category: 'training' },
  { src: communityDancer, type: 'image', caption: 'Dance Floor Energy', aspect: 'tall', category: 'community' },
  { src: cultureOfFitness, type: 'image', caption: 'Culture of Fitness', aspect: 'wide', category: 'community' },
  { src: communityConnect, type: 'image', caption: 'Real Connections', aspect: 'square', category: 'community' },
  { src: communityCrew, type: 'image', caption: 'The Crew', aspect: 'wide', category: 'community' },
  { src: communityLeap, type: 'image', caption: 'Take the Leap', aspect: 'tall', category: 'events' },
  { src: communityMagenta, type: 'image', caption: 'Bold & Fearless', aspect: 'square', category: 'community' },
  { src: communityMcKick, type: 'image', caption: 'High Kick', aspect: 'tall', category: 'events' },
  { src: communitySmile, type: 'image', caption: 'Joy in Motion', aspect: 'square', category: 'community' },
  // Batch 2
  { src: plankChallenge, type: 'image', caption: 'Plank Challenge', aspect: 'wide', category: 'events' },
  { src: coachAddress, type: 'image', caption: 'Coach Addresses the Crew', aspect: 'wide', category: 'events' },
  { src: skateCrewFlag, type: 'image', caption: 'Skate Crew Represent', aspect: 'tall', category: 'community' },
  { src: skateSession, type: 'image', caption: 'Skate Session', aspect: 'wide', category: 'community' },
  // Batch 3
  { src: plankRedcarpet, type: 'image', caption: 'Red Carpet Planks', aspect: 'wide', category: 'events' },
  { src: skateFlagPose, type: 'image', caption: 'Flag Bearers', aspect: 'wide', category: 'community' },
  { src: skateChase, type: 'image', caption: 'The Chase Is On', aspect: 'wide', category: 'community' },
  { src: skateLeader, type: 'image', caption: 'Leading the Pack', aspect: 'wide', category: 'community' },
  { src: skateSquadPose, type: 'image', caption: 'Squad Goals', aspect: 'wide', category: 'community' },
  { src: skateTrio, type: 'image', caption: 'The Trio', aspect: 'tall', category: 'community' },
  { src: skateGirlSolo, type: 'image', caption: 'Young & Fearless', aspect: 'tall', category: 'community' },
  { src: skateFamily, type: 'image', caption: 'Family on Wheels', aspect: 'tall', category: 'community' },
  { src: skateKidFocus, type: 'image', caption: 'Locked In', aspect: 'square', category: 'community' },
  // Batch 4
  { src: djVibes, type: 'image', caption: 'DJ Vibes', aspect: 'tall', category: 'community' },
  { src: girlsTrio, type: 'image', caption: 'Squad Energy', aspect: 'tall', category: 'community' },
  { src: crewPose, type: 'image', caption: 'The Full Lineup', aspect: 'wide', category: 'community' },
  { src: confidentQueen, type: 'image', caption: 'Confident & Ready', aspect: 'tall', category: 'community' },
  { src: strikerPose, type: 'image', caption: 'Strike a Pose', aspect: 'tall', category: 'community' },
  { src: girlsTrioAlt, type: 'image', caption: 'Ready for Action', aspect: 'tall', category: 'community' },
  { src: bikeStance, type: 'image', caption: 'Ride or Die', aspect: 'tall', category: 'community' },
  { src: fullSquad, type: 'image', caption: 'Movement Family', aspect: 'wide', category: 'community' },
  // Batch 5
  { src: duoStance, type: 'image', caption: 'Built Different', aspect: 'tall', category: 'community' },
  { src: bikeFlex, type: 'image', caption: 'Flex Zone', aspect: 'tall', category: 'community' },
  { src: soloQueen, type: 'image', caption: 'Own the Moment', aspect: 'tall', category: 'community' },
  { src: crewGolden, type: 'image', caption: 'Golden Hour Crew', aspect: 'wide', category: 'community' },
  { src: blueBoss, type: 'image', caption: 'Boss Energy', aspect: 'square', category: 'community' },
  // Batch 6
  { src: bottleRep, type: 'image', caption: 'Repping the Brand', aspect: 'tall', category: 'community' },
  { src: physiqueStance, type: 'image', caption: 'Built for This', aspect: 'tall', category: 'training' },
  { src: sprintStartTrio, type: 'image', caption: 'On Your Marks', aspect: 'tall', category: 'training' },
  { src: magentaReady, type: 'image', caption: 'Set Position', aspect: 'tall', category: 'training' },
  { src: finishLineJoy, type: 'image', caption: 'Crossing the Line', aspect: 'wide', category: 'events' },
  { src: flexSmile, type: 'image', caption: 'All Smiles', aspect: 'tall', category: 'training' },
  { src: doubleBicep, type: 'image', caption: 'Double Up', aspect: 'tall', category: 'training' },
  { src: finishLineClose, type: 'image', caption: 'Victory Moment', aspect: 'wide', category: 'events' },
  { src: sprintLineup, type: 'image', caption: 'Ready to Launch', aspect: 'wide', category: 'events' },
  { src: sprintLineupAlt, type: 'image', caption: 'The Starting Line', aspect: 'wide', category: 'events' },
  // Batch 7
  { src: speakerChill, type: 'image', caption: 'Sound Check', aspect: 'tall', category: 'community' },
  { src: trioStanding, type: 'image', caption: 'Fit & Fierce', aspect: 'tall', category: 'community' },
  { src: trioSquat, type: 'image', caption: 'Squad Low', aspect: 'tall', category: 'community' },
  { src: jumpEnergy, type: 'image', caption: 'Full Send', aspect: 'tall', category: 'events' },
  { src: glamPose, type: 'image', caption: 'Style Meets Strength', aspect: 'tall', category: 'community' },
  { src: muscleFlex, type: 'image', caption: 'Raw Power', aspect: 'tall', category: 'training' },
  { src: bottleCloseup, type: 'image', caption: 'Hydrate & Hustle', aspect: 'wide', category: 'community' },
  // Fitness Open Day
  { src: fodDancingWarmup, type: 'image', caption: 'Dancing Warmup', aspect: 'wide', category: 'events' },
  { src: fodFinishEmbrace, type: 'image', caption: 'Finish Line Embrace', aspect: 'tall', category: 'events' },
  { src: fodPlankChallenge, type: 'image', caption: 'Plank Challenge', aspect: 'wide', category: 'events' },
  { src: fodCoachStance, type: 'image', caption: 'Coach in Action', aspect: 'tall', category: 'events' },
  { src: fodVaibBanner, type: 'image', caption: 'Vaib Nation', aspect: 'wide', category: 'events' },
  { src: fodJuiceStation, type: 'image', caption: 'Juice Station', aspect: 'square', category: 'events' },
  { src: fodMcAddress, type: 'image', caption: 'MC Address', aspect: 'wide', category: 'events' },
  { src: fodPlankWide, type: 'image', caption: 'Plank Wide Shot', aspect: 'wide', category: 'events' },
  { src: fodAthletePrep, type: 'image', caption: 'Athlete Prep', aspect: 'tall', category: 'events' },
  { src: fodCrowdWorkout, type: 'image', caption: 'Crowd Workout', aspect: 'wide', category: 'events' },
  // Fitness Open Day Batch 2
  { src: fodGroupWarmup, type: 'image', caption: 'Group Warmup Session', aspect: 'wide', category: 'events' },
  { src: fodJuiceBarCrew, type: 'image', caption: 'Juice Bar Crew', aspect: 'wide', category: 'events' },
  { src: fodSkaterVibes, type: 'image', caption: 'Skater Vibes', aspect: 'tall', category: 'events' },
  { src: fodCyclingCrew, type: 'image', caption: 'Cycling Crew', aspect: 'wide', category: 'events' },
  { src: fodCoachDrills, type: 'image', caption: 'Coach Leading Drills', aspect: 'tall', category: 'events' },
  { src: fodVaibTentScene, type: 'image', caption: 'Vaib Tent Scene', aspect: 'wide', category: 'events' },
  { src: fodYogaMatEnergy, type: 'image', caption: 'Yoga Mat Energy', aspect: 'tall', category: 'events' },
  { src: fodVaibFlagCloseup, type: 'image', caption: 'Vaib Flag Close-Up', aspect: 'tall', category: 'events' },
  { src: fodVaibFlagWide, type: 'image', caption: 'Vaib Flag Wide Shot', aspect: 'wide', category: 'events' },
  { src: fodSquatSession, type: 'image', caption: 'Squat Session', aspect: 'wide', category: 'events' },
];

// --- Filter pills ----------------------------------------------------------

const categories = ['All', 'Events', 'Training', 'Community'] as const;

// --- Intersection Observer hook for lazy loading ---------------------------

const useInView = (rootMargin = '200px') => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return { ref, inView };
};

// --- Height helper ---------------------------------------------------------

const heightClass = (aspect: MediaItem['aspect']) =>
  aspect === 'tall' ? 'h-[400px] sm:h-[450px]' : aspect === 'wide' ? 'h-[220px] sm:h-[250px]' : 'h-[280px] sm:h-[300px]';

// --- Video tile ------------------------------------------------------------

const VideoTile = ({ item }: { item: MediaItem }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const { ref: wrapRef, inView } = useInView('300px');

  const handlePlay = useCallback(() => { videoRef.current?.play(); setPlaying(true); }, []);
  const handlePause = useCallback(() => { videoRef.current?.pause(); setPlaying(false); }, []);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) { videoRef.current.muted = !muted; setMuted(!muted); }
  }, [muted]);

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden rounded-xl break-inside-avoid inline-block w-full mb-4 cursor-pointer gallery-tile ${heightClass(item.aspect)}`}
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={playing ? handlePause : handlePlay}
    >
      {inView ? (
        <video
          ref={videoRef}
          src={item.src}
          muted={muted}
          loop
          playsInline
          preload="none"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-secondary/20 animate-pulse" />
      )}
      {/* Play badge */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary/30 transition-opacity">
          <div className="w-14 h-14 rounded-full bg-accent/90 flex items-center justify-center shadow-lg">
            <Play size={28} weight="fill" className="text-accent-foreground ml-0.5" />
          </div>
        </div>
      )}
      {/* Mute toggle */}
      {playing && (
        <button
          onClick={toggleMute}
          className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-primary/70 backdrop-blur-sm flex items-center justify-center hover:bg-primary/90 transition-colors"
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? (
            <SpeakerSimpleSlash size={18} weight="fill" className="text-primary-foreground" />
          ) : (
            <SpeakerSimpleHigh size={18} weight="fill" className="text-accent" />
          )}
        </button>
      )}
      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-primary/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-sm font-semibold text-primary-foreground">{item.caption}</p>
      </div>
    </div>
  );
};

// --- Image tile ------------------------------------------------------------

const ImageTile = ({ item }: { item: MediaItem }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`group relative overflow-hidden rounded-xl break-inside-avoid inline-block w-full mb-4 gallery-tile ${heightClass(item.aspect)}`}>
      {/* Skeleton */}
      {!loaded && <div className="absolute inset-0 bg-secondary/20 animate-pulse rounded-xl" />}
      <img
        src={item.src}
        alt={item.caption}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Gradient + caption */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-sm font-semibold text-primary-foreground">{item.caption}</p>
      </div>
      {/* Corner accent */}
      <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-accent/40 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

// --- Page ------------------------------------------------------------------

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [fadeKey, setFadeKey] = useState(0);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setFadeKey((k) => k + 1);
  };

  const filtered =
    activeCategory === 'All'
      ? mediaItems
      : mediaItems.filter((m) => m.category === activeCategory.toLowerCase());

  return (
    <>
      <InnerPageHero title="THE GALLERY" accentWord="GALLERY" subtitle="Every frame tells a story." />

      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          {/* Filter pills */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-accent text-accent-foreground border-accent'
                    : 'bg-transparent text-primary-foreground/70 border-secondary/20 hover:border-accent/50 hover:text-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry grid with fade transition */}
          <div
            key={fadeKey}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 animate-gallery-fade"
          >
            {filtered.map((item) =>
              item.type === 'video' ? (
                <VideoTile key={item.src} item={item} />
              ) : (
                <ImageTile key={item.src} item={item} />
              ),
            )}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-primary-foreground/50 mt-12 text-lg">
              More content coming soon…
            </p>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary border-t border-secondary/10 py-16">
        <div className="section-container text-center">
          <p className="text-xl md:text-2xl text-primary-foreground/70 italic font-light max-w-2xl mx-auto mb-8">
            "The best stories are lived, not told."
          </p>
          <a
            href="/challenge#register"
            className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 rounded-lg border-2 border-accent transition-colors"
          >
            Write Your Chapter — Register Now
          </a>
        </div>
      </section>
    </>
  );
};

export default Gallery;
