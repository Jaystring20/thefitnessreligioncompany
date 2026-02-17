import communityKickDuoImg from '@/assets/community/community-kick-duo.jpg';
import communityLeapImg from '@/assets/community/community-leap.jpg';
import communityMagentaImg from '@/assets/community/community-magenta.jpg';
import communityDancerImg from '@/assets/community/community-dancer.jpg';
import communityConnectImg from '@/assets/community/community-connect.jpg';
import communitySmileImg from '@/assets/community/community-smile.jpg';
import communityCrewImg from '@/assets/community/community-crew.jpg';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const photos = [
  {
    src: communityLeapImg,
    caption: 'Pure liberation',
    span: 'row-span-2',
    position: 'object-top',
  },
  {
    src: communityKickDuoImg,
    caption: 'The city is your gym',
    span: '',
    position: 'object-center',
  },
  {
    src: communityMagentaImg,
    caption: 'Bold. Fearless. You.',
    span: '',
    position: 'object-top',
  },
  {
    src: communityDancerImg,
    caption: 'Every step counts',
    span: '',
    position: 'object-top',
  },
  {
    src: communitySmileImg,
    caption: 'Joy is the goal',
    span: '',
    position: 'object-top',
  },
  {
    src: communityConnectImg,
    caption: 'Stronger together',
    span: '',
    position: 'object-top',
  },
  {
    src: communityCrewImg,
    caption: 'Your crew awaits',
    span: 'col-span-2',
    position: 'object-center',
  },
];

const CommunitySection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible, getDelay } = useStaggerAnimation(photos.length, 100);

  return (
    <section className="relative bg-primary overflow-hidden py-24 md:py-32">
      {/* Top/bottom rules */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />

      <div className="section-container !py-0 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-700 ${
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

        {/* Photo Mosaic Grid */}
        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-2 md:grid-cols-3 auto-rows-[240px] gap-3 max-w-5xl mx-auto"
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl border border-secondary/10 hover:border-secondary/35 transition-all duration-500 cursor-default ${photo.span} ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(i)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className={`w-full h-full object-cover ${photo.position} group-hover:scale-105 transition-transform duration-700`}
              />
              {/* Base overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/20 to-transparent" />
              {/* Hover overlay — more intense */}
              <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-6 h-0.5 bg-secondary mb-2" />
                <p className="text-primary-foreground text-sm font-bold tracking-wide uppercase">{photo.caption}</p>
              </div>
              {/* Corner accent on hover */}
              <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-secondary/0 group-hover:border-secondary/60 transition-all duration-300 rounded-tr-sm" />
            </div>
          ))}
        </div>

        {/* Bottom pull quote */}
        <div
          className={`mt-14 text-center transition-all duration-700 delay-500 ${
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
