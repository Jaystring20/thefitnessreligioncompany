import { HugeiconsIcon } from '@hugeicons/react';
import {
  FlashIcon,
  Target01Icon,
  Calendar03Icon,
  SmartPhone01Icon,
  Award01Icon,
  ArrowRight02Icon,
} from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import type { IconSvgElement } from '@hugeicons/react';

const ChallengeBreakdownSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(4, 120);
  const { ref: milestoneRef, isVisible: milestoneVisible } = useScrollAnimation({ threshold: 0.2 });

  const infoCards = [
    {
      icon: Target01Icon,
      title: '2,004',
      subtitle: 'Steps / Seconds',
      description: 'Your non-negotiable daily floor. Anything extra is your personal bonus.',
    },
    {
      icon: Calendar03Icon,
      title: '30 Days',
      subtitle: 'March 22 — April 20',
      description: 'Thirty days of consistent movement. No days off. No excuses.',
    },
    {
      icon: SmartPhone01Icon,
      title: 'Log via App',
      subtitle: 'Track Daily',
      description: 'Track your daily activity and stay accountable with your tribe.',
    },
    {
      icon: Award01Icon,
      title: 'Ambassador',
      subtitle: 'Status Unlocked',
      description: 'Complete all 30 days to earn your badge + D-Day event pass.',
    },
  ];

  const milestones = [
    { day: 13, label: 'Pre-Event Phase', position: '43%' },
    { day: 14, label: '🔥 D-DAY (Apr 4)', position: '47%' },
    { day: 30, label: 'Ambassador Unlocked', position: '100%' },
  ];

  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-secondary via-accent to-secondary" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-semibold text-sm mb-6">
            <HugeiconsIcon icon={FlashIcon} size={16} />
            <span>THE CHALLENGE</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            30 Days of <span className="text-secondary">Evolution</span>
          </h2>
          <p className="text-lg text-primary-foreground/70">
            From March 22 to April 20, 2026 — commit to 2,004 daily steps or seconds of movement.
            Complete the streak. Earn your Ambassador status. The main event hits on Day 14.
          </p>
        </div>

        {/* Timeline strip */}
        <div
          className={`max-w-4xl mx-auto mb-16 transition-all duration-700 delay-200 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center justify-between px-4">
            <div className="text-center">
              <p className="text-xs text-primary-foreground/50 uppercase tracking-wider">Start</p>
              <p className="font-display text-lg text-secondary">MAR 22</p>
            </div>
            <div className="flex-1 mx-4 relative">
              <div className="h-1 bg-primary-foreground/20 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-secondary to-accent rounded-full transition-all duration-1000 delay-500 ${
                    headerVisible ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
              {/* Day markers */}
              <div className="absolute top-3 left-0 right-0 flex justify-between px-0">
                {Array.from({ length: 30 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-1 h-1 rounded-full transition-all duration-300 ${
                      headerVisible ? 'bg-secondary/60' : 'bg-primary-foreground/10'
                    }`}
                    style={{ transitionDelay: `${500 + i * 30}ms` }}
                  />
                ))}
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-primary-foreground/50 uppercase tracking-wider">Finish</p>
              <p className="font-display text-lg text-secondary">APR 20</p>
            </div>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto mb-16">
          {infoCards.map((card, index) => (
            <div
              key={index}
              className={`relative bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-accent/20 hover:border-secondary/60 transition-all duration-300 hover-lift group ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/20 group-hover:bg-accent flex items-center justify-center mb-4 mx-auto transition-colors duration-300">
                <HugeiconsIcon
                  icon={card.icon as IconSvgElement}
                  size={28}
                  className="text-accent-foreground"
                />
              </div>
              <p className="font-display text-3xl md:text-4xl text-secondary mb-1">{card.title}</p>
              <p className="text-xs uppercase tracking-wider text-primary-foreground/50 mb-3">
                {card.subtitle}
              </p>
              <p className="text-sm text-primary-foreground/60 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Milestone Progress Bar */}
        <div
          ref={milestoneRef}
          className={`max-w-4xl mx-auto mb-12 transition-all duration-700 ${
            milestoneVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="relative">
            {/* Bar */}
            <div className="h-3 bg-primary-foreground/10 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r from-secondary via-accent to-secondary rounded-full transition-all duration-1500 delay-300 ${
                  milestoneVisible ? 'w-full' : 'w-0'
                }`}
                style={{ transition: 'width 1.5s ease-out 0.3s' }}
              />
            </div>

            {/* Milestone markers */}
            <div className="relative mt-4">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`absolute -translate-x-1/2 text-center transition-all duration-500 ${
                    milestoneVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    left: milestone.position,
                    transitionDelay: `${600 + index * 300}ms`,
                  }}
                >
                  <div className="w-4 h-4 rounded-full bg-secondary border-2 border-primary mx-auto -mt-6 mb-2" />
                  <p className="font-display text-sm text-secondary">Day {milestone.day}</p>
                  <p className="text-xs text-primary-foreground/50">{milestone.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-500 delay-700 ${
            milestoneVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="#register"
            className="group inline-flex items-center gap-2 btn-hero font-black tracking-wide uppercase text-sm md:text-base rounded-full border-2 border-accent"
          >
            <HugeiconsIcon icon={FlashIcon} size={18} />
            Register Now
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

export default ChallengeBreakdownSection;
