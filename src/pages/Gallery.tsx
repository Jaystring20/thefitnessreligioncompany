import { useState, useRef } from 'react';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { useScrollAnimation, useStaggerAnimation, animationVariants } from '@/hooks/useScrollAnimation';
import { Play, SpeakerSimpleSlash, SpeakerSimpleHigh } from '@phosphor-icons/react';

// --- Media data -----------------------------------------------------------

type MediaItem = {
  src: string;
  type: 'image' | 'video';
  caption: string;
  aspect: 'tall' | 'wide' | 'square';
  category: 'all' | 'events' | 'training' | 'community';
};

// Community photos (imported via src/assets so Vite hashes them)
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

// Coaching & event photos from public/images
import coachingImg1 from '@/assets/activities/battle-ropes.jpg';
import coachingImg2 from '@/assets/activities/kettlebell.jpg';
import coachingImg3 from '@/assets/activities/box-jump.jpg';
import coachingImg4 from '@/assets/activities/deadlift.jpg';
import sprintImg from '@/assets/activities/sprint.jpg';
import femaleSprint from '@/assets/activities/female-sprint.jpg';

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
  { src: coachingImg1, type: 'image', caption: 'Battle Ropes Burn', aspect: 'wide', category: 'training' },
  { src: coachingImg2, type: 'image', caption: 'Kettlebell Power', aspect: 'square', category: 'training' },
  { src: coachingImg3, type: 'image', caption: 'Box Jump Explosiveness', aspect: 'tall', category: 'training' },
  { src: coachingImg4, type: 'image', caption: 'Deadlift Form', aspect: 'wide', category: 'training' },
  { src: sprintImg, type: 'image', caption: 'Full Speed', aspect: 'wide', category: 'training' },
  { src: femaleSprint, type: 'image', caption: 'Blazing the Track', aspect: 'tall', category: 'training' },
  // Batch 2 photos
  { src: plankChallenge, type: 'image', caption: 'Plank Challenge', aspect: 'wide', category: 'events' },
  { src: coachAddress, type: 'image', caption: 'Coach Addresses the Crew', aspect: 'wide', category: 'events' },
  { src: skateCrewFlag, type: 'image', caption: 'Skate Crew Represent', aspect: 'tall', category: 'community' },
  { src: skateSession, type: 'image', caption: 'Skate Session', aspect: 'wide', category: 'community' },
  // Batch 3 photos
  { src: plankRedcarpet, type: 'image', caption: 'Red Carpet Planks', aspect: 'wide', category: 'events' },
  { src: skateFlagPose, type: 'image', caption: 'Flag Bearers', aspect: 'wide', category: 'community' },
  { src: skateChase, type: 'image', caption: 'The Chase Is On', aspect: 'wide', category: 'community' },
  { src: skateLeader, type: 'image', caption: 'Leading the Pack', aspect: 'wide', category: 'community' },
  { src: skateSquadPose, type: 'image', caption: 'Squad Goals', aspect: 'wide', category: 'community' },
  { src: skateTrio, type: 'image', caption: 'The Trio', aspect: 'tall', category: 'community' },
  { src: skateGirlSolo, type: 'image', caption: 'Young & Fearless', aspect: 'tall', category: 'community' },
  { src: skateFamily, type: 'image', caption: 'Family on Wheels', aspect: 'tall', category: 'community' },
  { src: skateKidFocus, type: 'image', caption: 'Locked In', aspect: 'square', category: 'community' },
];

// --- Filter pills ----------------------------------------------------------

const categories = ['All', 'Events', 'Training', 'Community'] as const;

// --- Video tile ------------------------------------------------------------

const VideoTile = ({ item, index }: { item: MediaItem; index: number }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const handlePlay = () => {
    videoRef.current?.play();
    setPlaying(true);
  };
  const handlePause = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const aspectClass =
    item.aspect === 'tall' ? 'aspect-[3/4]' : item.aspect === 'wide' ? 'aspect-video' : 'aspect-square';

  return (
    <div
      className={`group relative overflow-hidden rounded-xl break-inside-avoid mb-4 cursor-pointer ${aspectClass}`}
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={playing ? handlePause : handlePlay}
    >
      <video
        ref={videoRef}
        src={item.src}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />
      {/* Play badge */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary/30 transition-opacity">
          <div className="w-14 h-14 rounded-full bg-accent/90 flex items-center justify-center shadow-lg">
            <Play size={28} weight="fill" className="text-accent-foreground ml-0.5" />
          </div>
        </div>
      )}
      {/* Mute/Unmute toggle */}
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
      {/* Caption overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-primary/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-sm font-semibold text-primary-foreground">{item.caption}</p>
      </div>
    </div>
  );
};

// --- Image tile ------------------------------------------------------------

const ImageTile = ({ item }: { item: MediaItem }) => {
  const aspectClass =
    item.aspect === 'tall' ? 'aspect-[3/4]' : item.aspect === 'wide' ? 'aspect-video' : 'aspect-square';

  return (
    <div className={`group relative overflow-hidden rounded-xl break-inside-avoid mb-4 ${aspectClass}`}>
      <img
        src={item.src}
        alt={item.caption}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();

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
                onClick={() => setActiveCategory(cat)}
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

          {/* Masonry grid */}
          <div
            ref={gridRef}
            className={`columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 transition-all duration-700 ${
              gridVisible ? animationVariants.fadeUpVisible : animationVariants.fadeUp
            }`}
          >
            {filtered.map((item, i) =>
              item.type === 'video' ? (
                <VideoTile key={item.src} item={item} index={i} />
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
