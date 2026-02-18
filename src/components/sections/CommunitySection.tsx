import communityKickDuoImg from '@/assets/community/community-kick-duo.jpg';
import communityLeapImg from '@/assets/community/community-leap.jpg';
import communityMagentaImg from '@/assets/community/community-magenta.jpg';
import communityDancerImg from '@/assets/community/community-dancer.jpg';
import communityConnectImg from '@/assets/community/community-connect.jpg';
import communitySmileImg from '@/assets/community/community-smile.jpg';
import communityCrewImg from '@/assets/community/community-crew.jpg';
import communityMcJumpImg from '@/assets/community/community-mc-jump.jpg';
import communityMcKickImg from '@/assets/community/community-mc-kick.jpg';
import cultureOfFitnessImg from '@/assets/community/culture-of-fitness.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface GalleryPhoto {
  src: string;
  caption: string;
  position: string;
}

const row1: GalleryPhoto[] = [
  { src: communityLeapImg,       caption: 'Pure liberation',       position: 'object-top' },
  { src: communityKickDuoImg,    caption: 'The city is your gym',  position: 'object-center' },
  { src: '/images/fr-coaching-3.jpg', caption: 'Arms wide open',  position: 'object-center' },
  { src: communityMagentaImg,    caption: 'Bold. Fearless. You.',  position: 'object-top' },
  { src: communityMcJumpImg,     caption: 'Elevation',             position: 'object-top' },
  { src: '/images/fr-coaching-1.jpg', caption: 'Coach in motion', position: 'object-center' },
  { src: communityConnectImg,    caption: 'Stronger together',     position: 'object-top' },
  { src: cultureOfFitnessImg,    caption: 'Culture of Fitness',    position: 'object-center' },
  { src: communityDancerImg,     caption: 'Every step counts',     position: 'object-top' },
];

const row2: GalleryPhoto[] = [
  { src: communitySmileImg,      caption: 'Joy is the goal',       position: 'object-top' },
  { src: '/images/fr-coaching-2.jpg', caption: 'Everyone moves',  position: 'object-center' },
  { src: communityCrewImg,       caption: 'Your crew awaits',      position: 'object-center' },
  { src: communityMcKickImg,     caption: 'Move with power',       position: 'object-center' },
  { src: '/images/fr-coaching-4.jpg', caption: 'Lead the stretch', position: 'object-center' },
  { src: cultureOfFitnessImg,    caption: 'Culture of Fitness',    position: 'object-top' },
  { src: communityDancerImg,     caption: 'Every step counts',     position: 'object-top' },
  { src: communityLeapImg,       caption: 'Pure liberation',       position: 'object-top' },
  { src: communityMagentaImg,    caption: 'Bold. Fearless. You.',  position: 'object-top' },
];

const GalleryTile = ({ photo }: { photo: GalleryPhoto }) => (
  <div className="community-gallery-tile group">
    <img
      src={photo.src}
      alt={photo.caption}
      className={`w-full h-full object-cover ${photo.position} group-hover:scale-105 transition-transform duration-700`}
    />
    {/* Base gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/20 to-transparent" />
    {/* Hover overlay */}
    <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    {/* Caption — slides up on hover */}
    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
      <div className="w-6 h-0.5 bg-secondary mb-2" />
      <p className="text-primary-foreground text-sm font-bold tracking-wide uppercase">{photo.caption}</p>
    </div>
    {/* Corner accent on hover */}
    <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-secondary/0 group-hover:border-secondary/60 transition-all duration-300 rounded-tr-sm" />
  </div>
);

const CommunitySection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section className="relative bg-primary overflow-hidden py-24 md:py-32">
      {/* Top/bottom rules */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />

      <div className="relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto px-4 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-secondary" />
            <span className="text-xs font-bold tracking-[0.4em] text-secondary uppercase">Real People. Real Streets.</span>
            <div className="h-px w-8 bg-secondary" />
          </div>
          <h2 className="text-primary-foreground mb-4">
            THIS IS YOUR{' '}
            <span className="text-secondary italic">COMMUNITY.</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4 mb-4" />
          <p className="text-primary-foreground/55 text-base md:text-lg max-w-xl mx-auto">
            Real people. Real streets. Real movement. 2,000+ builders already inside.
          </p>
        </div>

        {/* Row 1 — scrolls left */}
        <div className="community-gallery-slider mt-14">
          <div className="community-gallery-track-left">
            {[...row1, ...row1, ...row1].map((photo, i) => (
              <GalleryTile key={`r1-${i}`} photo={photo} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="community-gallery-slider mt-3">
          <div className="community-gallery-track-right">
            {[...row2, ...row2, ...row2].map((photo, i) => (
              <GalleryTile key={`r2-${i}`} photo={photo} />
            ))}
          </div>
        </div>

        {/* Bottom pull quote */}
        <div
          className={`mt-14 text-center px-4 transition-all duration-700 delay-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-display italic text-2xl md:text-3xl text-secondary/80 max-w-2xl mx-auto leading-snug">
            "Strength is not given. It's built — together."
          </p>
          <p className="text-primary-foreground/30 text-xs tracking-widest uppercase mt-3">Fitness Religion, Lagos</p>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
