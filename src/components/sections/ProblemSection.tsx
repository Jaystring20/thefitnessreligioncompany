import { HugeiconsIcon } from '@hugeicons/react';
import { CancelCircleIcon, AlertCircleIcon } from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const ProblemSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(3, 150);
  const { ref: patternRef, isVisible: patternVisible } = useScrollAnimation();

  const painPoints = [
    {
      title: "Connected but Sedentary",
      description: "We got faster online but slower in real life. Our bodies pay the price for a world optimized for sitting and scrolling."
    },
    {
      title: "Consumers, Not Builders",
      description: "We consume content, consume calories, consume time. But we stopped building—building health, building discipline, building community."
    },
    {
      title: "Screens Over Streets",
      description: "The pavement lost to the scroll. We traded sweat for the stream. It's time to step out from behind the blue light."
    }
  ];

  return (
    <section className="relative bg-background overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm mb-6">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} />
            <span>THE NARRATIVE</span>
          </div>
          <h2 className="mb-4 text-primary">
            Two Decades Ago, the World Changed. <span className="text-secondary">Now, It's Your Turn.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            In 2004, a digital revolution began. We got connected, we got faster, and we got smarter. But as our screens grew brighter, our worlds grew smaller. 
            We traded the pavement for the scroll, and the sweat for the stream. The 2004 M00VE Experience is a cultural reset.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="max-w-5xl mx-auto">
          <h3 className={`text-center text-xl font-display font-semibold mb-8 text-primary transition-all duration-500 delay-200 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            WHAT WE LOST IN THE DIGITAL AGE
          </h3>
          
          <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
            {painPoints.map((point, index) => (
              <div 
                key={index}
                className={`bg-card rounded-xl p-6 border-l-4 border-l-secondary hover-lift transition-all duration-500 ${
                  cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={getDelay(index)}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <HugeiconsIcon icon={CancelCircleIcon} size={24} className="text-accent" />
                  </div>
                  <h4 className="font-display text-xl text-primary">{point.title}</h4>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>

          {/* The Pattern */}
          <div 
            ref={patternRef}
            className={`mt-12 bg-primary rounded-xl p-8 border-l-4 border-l-secondary shadow-lg transition-all duration-500 ${
              patternVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="flex items-start gap-4">
              <HugeiconsIcon icon={AlertCircleIcon} size={28} className="text-secondary shrink-0 mt-1" />
              <div>
                <p className="text-primary-foreground font-bold text-lg mb-3">We Aren't Just Building a Fitness Challenge</p>
                <p className="text-primary-foreground/80 leading-relaxed">
                  Born from the vision of 2004 Estate and powered by Fitness Religion, we are stepping out from behind the blue light to reclaim the power of the step. 
                  We are building a community of <span className="font-bold text-secondary">Builders, not just consumers.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Proverb */}
          <div className={`text-center mt-10 transition-all duration-500 delay-500 ${
            patternVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <p className="text-sm italic text-muted-foreground">"Oke pupa kì í ṣubú, kò sì ní wo"</p>
            <p className="text-xs text-muted-foreground/60 mt-1">A red hill doesn't fall, yet it cannot be climbed — Yoruba</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
