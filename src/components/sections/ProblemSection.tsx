import { HugeiconsIcon } from '@hugeicons/react';
import {
  SmartPhone01Icon,
  UserLove01Icon,
  RunningShoesIcon,
  AlertCircleIcon,
} from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const ProblemSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(3, 150);
  const { ref: patternRef, isVisible: patternVisible } = useScrollAnimation();

  const painPoints = [
    {
      icon: SmartPhone01Icon,
      title: 'Connected but Sedentary',
      description:
        'We got faster online but slower in real life. Our bodies pay the price for a world optimized for sitting and scrolling.',
    },
    {
      icon: UserLove01Icon,
      title: 'Consumers, Not Builders',
      description:
        'We consume content, consume calories, consume time. But we stopped building — building health, building discipline, building community.',
    },
    {
      icon: RunningShoesIcon,
      title: 'Comfort Over Challenge',
      description:
        'We chose the path of least resistance — and it led to standing still. It\'s time to reclaim the power of the step.',
    },
  ];

  return (
    <section className="relative bg-background overflow-hidden py-24 md:py-32">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/3 blur-3xl pointer-events-none" />

      <div className="section-container !py-0 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/30 bg-secondary/5 text-secondary font-semibold text-xs tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            <span>The Narrative</span>
          </div>
          <h2 className="mb-4 text-primary">
            <span className="dark:text-secondary">The World Kept Moving.</span>{' '}
            <span className="text-secondary">We Stopped.</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto my-6" />
          <p className="text-lg text-muted-foreground leading-relaxed">
            Somewhere along the way, we stopped treating movement as non-negotiable. Not because we're lazy — because
            we lost our floor. No one gave us a minimum. So we defaulted to zero. The 2004 M00VE Experience is a
            cultural reset — built around one powerful question: what's the least you can do today that still counts?
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="max-w-5xl mx-auto mt-16">
          <p
            className={`text-center text-xs font-bold tracking-[0.3em] text-secondary/70 uppercase mb-8 transition-all duration-500 delay-200 ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            What We've Been Missing
          </p>

          <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
            {painPoints.map((point, index) => (
              <div
                key={index}
                className={`group depth-card bg-card rounded-2xl p-6 border-t-2 border-t-secondary hover:border-t-accent transition-all duration-300 cursor-default ${
                  cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={getDelay(index)}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-5 group-hover:bg-secondary/20 group-hover:scale-110 transition-all duration-300">
                  <HugeiconsIcon icon={point.icon} size={24} className="text-secondary" />
                </div>
                <h4 className="font-display text-xl text-primary mb-3">{point.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>

          {/* The Pattern — editorial callout block */}
          <div
            ref={patternRef}
            className={`mt-10 relative overflow-hidden bg-primary rounded-2xl p-8 border border-secondary/15 shadow-lg transition-all duration-500 ${
              patternVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary via-accent to-secondary rounded-l-2xl" />

            <div className="flex items-start gap-4 pl-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <HugeiconsIcon icon={AlertCircleIcon} size={26} className="text-secondary" />
              </div>
              <div>
                <p className="text-primary-foreground font-bold text-lg mb-3">
                  We Aren't Just Building a Fitness Challenge
                </p>
                <p className="text-primary-foreground/75 leading-relaxed">
                  Born from the vision of 2004 Estate and powered by Fitness Religion, we are choosing to move
                  with intention — to reclaim the power of the step. We are building a community of{' '}
                  <span className="font-bold text-secondary">Builders, not just consumers.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Proverb */}
          <div
            className={`text-center mt-10 transition-all duration-500 delay-500 ${
              patternVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <p className="text-sm italic text-muted-foreground">
              "Oke pupa kì í ṣubú, kò sì ní wo"
            </p>
            <p className="text-xs text-muted-foreground/50 mt-1">
              A red hill doesn't fall, yet it cannot be climbed — Yoruba
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
