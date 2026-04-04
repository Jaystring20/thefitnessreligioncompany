import { HugeiconsIcon } from '@hugeicons/react';
import {
  FlashIcon,
  RunningShoesIcon,
  MusicNote01Icon,
  Dumbbell01Icon,
  Award01Icon,
  Target01Icon,
  ArrowRight02Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import type { IconSvgElement } from '@hugeicons/react';
import { useSiteContent } from '@/hooks/useSiteContent';

const DDAY_DEFAULTS = {
  header_title: 'April 18th — The Grand Finale',
  header_description: 'Here\'s what\'s going down. Five pillars of energy, competition, and community — all in one epic day.',
  schedule: [
    { time: '7 AM', event: 'Gates Open' },
    { time: '8 AM', event: 'Race Start' },
    { time: '10 AM', event: 'Bootcamp' },
    { time: '12 PM', event: 'Masterclasses' },
    { time: '2 PM', event: 'Vibe Village' },
    { time: '5 PM', event: 'Awards' },
  ],
};

const DDayActivitiesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(5, 120);
  const { ref: scheduleRef, isVisible: scheduleVisible } = useScrollAnimation({ threshold: 0.2 });
  const { content } = useSiteContent('dday', DDAY_DEFAULTS);
  const schedule = (content.schedule || DDAY_DEFAULTS.schedule).map((item: any, i: number) => ({ ...item, active: i > 0 }));

  const activities = [
    {
      icon: RunningShoesIcon,
      title: '22K 4 GLORY Race',
      description: '22KM race route through Lekki. The ultimate test of endurance and willpower.',
      accent: 'border-secondary/40 hover:border-secondary',
      iconBg: 'bg-secondary/20 group-hover:bg-secondary',
    },
    {
      icon: MusicNote01Icon,
      title: 'Vibe Village',
      description: 'Live DJs, food vendors, chill zones, and good energy all day long.',
      accent: 'border-accent/40 hover:border-accent',
      iconBg: 'bg-accent/20 group-hover:bg-accent',
    },
    {
      icon: UserGroupIcon,
      title: 'Masterclasses',
      description: 'Learn from top coaches, nutritionists, and wellness experts.',
      accent: 'border-secondary/40 hover:border-secondary',
      iconBg: 'bg-secondary/20 group-hover:bg-secondary',
    },
    {
      icon: Dumbbell01Icon,
      title: '2004s Extreme Bootcamp',
      description: 'High-intensity bootcamp stations. Push past your limits with the tribe.',
      accent: 'border-accent/40 hover:border-accent',
      iconBg: 'bg-accent/20 group-hover:bg-accent',
    },
    {
      icon: Target01Icon,
      title: 'Fitness Challenges',
      description: 'Plank-offs, sprint duels, and team relay competitions with prizes.',
      accent: 'border-secondary/40 hover:border-secondary',
      iconBg: 'bg-secondary/20 group-hover:bg-secondary',
    },
  ];

  const schedule = [
    { time: '7 AM', event: 'Gates Open', active: false },
    { time: '8 AM', event: 'Race Start', active: true },
    { time: '10 AM', event: 'Bootcamp', active: true },
    { time: '12 PM', event: 'Masterclasses', active: true },
    { time: '2 PM', event: 'Vibe Village', active: true },
    { time: '5 PM', event: 'Awards', active: true },
  ];

  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Top accent */}
      <div className="h-1 bg-gradient-to-r from-accent via-secondary to-accent" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm mb-6">
            <HugeiconsIcon icon={FlashIcon} size={16} />
            <span>D-DAY</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            April 18th — <span className="text-secondary">The Grand Finale</span>
          </h2>
          <p className="text-lg text-primary-foreground/70">
            Here's what's going down. Five pillars of energy, competition, and community — all in one epic day.
          </p>
        </div>

        {/* Activity Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-16">
          {activities.map((activity, index) => (
            <div
              key={index}
              className={`relative bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 ${activity.accent} transition-all duration-300 hover-lift group ${
                index >= 3 ? 'sm:col-span-1 lg:col-span-1' : ''
              } ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              {/* Number badge */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <span className="font-display text-sm text-primary-foreground/40">{index + 1}</span>
              </div>

              <div className={`w-16 h-16 rounded-2xl ${activity.iconBg} flex items-center justify-center mb-5 transition-colors duration-300`}>
                <HugeiconsIcon
                  icon={activity.icon as IconSvgElement}
                  size={32}
                  className="text-primary-foreground"
                />
              </div>
              <h4 className="font-display text-xl text-primary-foreground mb-2">{activity.title}</h4>
              <p className="text-sm text-primary-foreground/60 leading-relaxed">{activity.description}</p>
            </div>
          ))}
        </div>

        {/* Event Schedule Strip */}
        <div
          ref={scheduleRef}
          className={`max-w-4xl mx-auto mb-12 transition-all duration-700 ${
            scheduleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h3 className="font-display text-lg text-primary-foreground/60 uppercase tracking-wider text-center mb-8">
            Event Day Schedule
          </h3>

          {/* Horizontal timeline */}
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-primary-foreground/10 hidden md:block" />

            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className={`text-center transition-all duration-500 ${
                    scheduleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  {/* Dot */}
                  <div
                    className={`w-3 h-3 rounded-full mx-auto mb-3 ${
                      item.active ? 'bg-secondary' : 'bg-primary-foreground/30'
                    }`}
                  />
                  <p className={`font-display text-base ${item.active ? 'text-secondary' : 'text-primary-foreground/50'}`}>
                    {item.time}
                  </p>
                  <p className="text-xs text-primary-foreground/50 mt-1">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-500 delay-700 ${
            scheduleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="https://www.mooveexperience.ng/register"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 btn-hero font-black tracking-wide uppercase text-sm md:text-base rounded-full border-2 border-accent"
          >
            <HugeiconsIcon icon={Award01Icon} size={18} />
            Register for Main Event
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default DDayActivitiesSection;
