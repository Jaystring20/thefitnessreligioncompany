import { HugeiconsIcon } from '@hugeicons/react';
import { QuoteDownIcon, UserGroupIcon } from '@hugeicons/core-free-icons';
import StatCounter from '@/components/StatCounter';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import communityConnectImg from '@/assets/community/community-connect.jpg';
import communitySmileImg from '@/assets/community/community-smile.jpg';
import communityCrewImg from '@/assets/community/community-crew.jpg';
import { useSiteContent } from '@/hooks/useSiteContent';

const DEFAULT_TESTIMONIALS = [
  { quote: 'I used to be the person who quit everything by week two. Then I joined #2004M00VE. By day 20, something clicked. I\'m on a 47-day streak now—I\'m no longer the person who quits.', author: 'Chioma A.', role: 'UNILAG Student', location: 'Lagos' },
  { quote: '2004 steps felt impossible at first. I work 12-hour days. But I learned that 2004 isn\'t one more thing—it\'s the thing that makes everything else work. I\'ve lost 7kg but the real win? I\'ve gained a community.', author: 'Tunde O.', role: 'Entrepreneur', location: 'Lagos' },
  { quote: 'My 8-year-old son now asks me every evening, \'Daddy, you do your 2004 today?\' That question alone is worth more than any weight I could lose. I\'m modeling discipline for my children.', author: 'Amaka N.', role: 'Civil Servant', location: 'Abuja' },
  { quote: 'When you show up for 2004 every day, discipline spreads. I started showing up differently at work, for my marriage, for my family. This thing pass gym.', author: 'Emeka K.', role: 'Business Owner', location: 'Ibadan' },
  { quote: 'I started for the rewards, but I stayed for the energy. Reclaiming my morning walk was the best thing I did this year.', author: 'Funke D.', role: 'Past Participant', location: 'Lagos' },
];

const TestimonialsSection = () => {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: testimonialsRef, isVisible: testimonialsVisible, getDelay } = useStaggerAnimation(4, 150);
  const { content } = useSiteContent('testimonials', { items: DEFAULT_TESTIMONIALS });
  const testimonials = content.items || DEFAULT_TESTIMONIALS;
    {
      quote:
        'I used to be the person who quit everything by week two. Then I joined #2004M00VE. By day 20, something clicked. I\'m on a 47-day streak now—I\'m no longer the person who quits.',
      author: 'Chioma A.',
      role: 'UNILAG Student',
      location: 'Lagos',
    },
    {
      quote:
        '2004 steps felt impossible at first. I work 12-hour days. But I learned that 2004 isn\'t one more thing—it\'s the thing that makes everything else work. I\'ve lost 7kg but the real win? I\'ve gained a community.',
      author: 'Tunde O.',
      role: 'Entrepreneur',
      location: 'Lagos',
    },
    {
      quote:
        'My 8-year-old son now asks me every evening, \'Daddy, you do your 2004 today?\' That question alone is worth more than any weight I could lose. I\'m modeling discipline for my children.',
      author: 'Amaka N.',
      role: 'Civil Servant',
      location: 'Abuja',
    },
    {
      quote:
        'When you show up for 2004 every day, discipline spreads. I started showing up differently at work, for my marriage, for my family. This thing pass gym.',
      author: 'Emeka K.',
      role: 'Business Owner',
      location: 'Ibadan',
    },
    {
      quote:
        'I started for the rewards, but I stayed for the energy. Reclaiming my morning walk was the best thing I did this year.',
      author: 'Funke D.',
      role: 'Past Participant',
      location: 'Lagos',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-secondary/15 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-secondary/15 to-transparent" />
      </div>

      <div className="section-container !py-0 relative z-10">

        {/* Community photo proof strip */}
        <div
          className={`relative max-w-5xl mx-auto mb-12 rounded-2xl overflow-hidden transition-all duration-700 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-4 h-52 md:h-64">
            {[
              { src: communityConnectImg, position: 'object-top' },
              { src: '/images/fr-coaching-2.jpg', position: 'object-center' },
              { src: '/images/fr-coaching-4.jpg', position: 'object-center' },
              { src: communityCrewImg, position: 'object-center' },
            ].map((photo, i) => (
              <div key={i} className="relative overflow-hidden">
                <img src={photo.src} alt="" className={`w-full h-full object-cover ${photo.position}`} />
                <div className="absolute inset-0 bg-primary/50" />
              </div>
            ))}
          </div>
          {/* Overlay text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/30 backdrop-blur-[1px]">
            <p className="font-display italic text-2xl md:text-3xl text-primary-foreground text-center px-4">
              2,000+ Builders. <span className="text-secondary">One Movement.</span>
            </p>
            <div className="w-12 h-0.5 bg-secondary mt-3" />
          </div>
        </div>

        {/* Stats Bar — editorial numbers */}
        <div
          ref={statsRef}
          className={`grid grid-cols-3 gap-4 max-w-xl mx-auto mb-20 transition-all duration-500 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { end: 2000, suffix: '+', label: 'Builders Registered' },
            { end: 21, suffix: '', label: 'Day Challenge' },
            { end: 47, suffix: '', label: 'Longest Streak' },
          ].map((s, i) => (
            <div key={i} className="text-center py-6 border border-secondary/10 rounded-2xl bg-primary/30 hover:border-secondary/25 transition-all duration-300 cursor-default group">
              <div className="font-display text-4xl md:text-5xl text-accent dark:text-secondary italic group-hover:scale-105 transition-transform duration-300">
                <StatCounter end={s.end} suffix={s.suffix} />
              </div>
              <p className="text-muted-foreground mt-2 text-xs tracking-wider uppercase">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary rounded-full px-4 py-2 mb-6 border border-secondary/15">
            <HugeiconsIcon icon={UserGroupIcon} size={16} className="text-secondary" />
            <span className="text-sm font-semibold text-primary-foreground">Strong Feels Good. Join the 2,000+.</span>
          </div>
          <h2 className="mb-4 text-primary">
            <span className="dark:text-secondary">Real People.</span> <span className="text-secondary">Real Transformation.</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </div>

        {/* Testimonials Grid */}
        <div ref={testimonialsRef} className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group depth-card bg-card rounded-2xl p-8 relative cursor-default transition-all duration-500 border border-border hover:border-secondary/25 ${
                testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                <HugeiconsIcon
                  icon={QuoteDownIcon}
                  size={18}
                  className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
                />
              </div>

              {/* Top accent line */}
              <div className="w-8 h-0.5 bg-secondary mb-6" />

              {/* Quote */}
              <p className="text-foreground/80 mb-8 leading-relaxed text-base md:text-lg pr-12">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-border/50">
                <div className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-display text-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {testimonial.role} · {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
