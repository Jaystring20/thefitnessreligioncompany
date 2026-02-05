import { HugeiconsIcon } from '@hugeicons/react';
import { CancelCircleIcon, AlertCircleIcon } from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const ProblemSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(3, 150);
  const { ref: patternRef, isVisible: patternVisible } = useScrollAnimation();

  const painPoints = [
    {
      title: "No Community",
      description: "You were doing it alone. No tribe checking on you. No one celebrating when you showed up."
    },
    {
      title: "Too Complex",
      description: "They told you to do an hour, maybe two hours daily. For someone hustling sunrise to sunset, that's not sustainable."
    },
    {
      title: "No Real Purpose",
      description: "They said it's about losing weight or looking good. But after two weeks, 'looking good' won't carry you anymore."
    }
  ];

  return (
    <section className="relative bg-background overflow-hidden">
      {/* Subtle background orbs */}
      <div className="surreal-orb surreal-orb-coral w-[400px] h-[400px] -top-32 -right-32 opacity-20 animate-float-slow" />
      <div className="surreal-orb surreal-orb-teal w-[300px] h-[300px] bottom-0 -left-32 opacity-15 animate-parallax" />
      
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm mb-6">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} />
            <span>WHY THIS MATTERS</span>
          </div>
          <h2 className="mb-4 text-primary">
            Your New Year Resolutions Didn't Fail. <span className="text-secondary">The System Did.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every January, 80% of fitness goals get abandoned by March. Not because people lack willpower. 
            Not because they're lazy. But because the system they followed was broken from the start.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="max-w-5xl mx-auto">
          <h3 className={`text-center text-xl font-display font-semibold mb-8 text-primary transition-all duration-700 delay-200 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            THE 3 THINGS NIGERIANS NEED MOST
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
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <HugeiconsIcon icon={CancelCircleIcon} size={24} className="text-secondary" />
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
            className={`mt-12 bg-primary rounded-xl p-8 border-l-4 border-l-secondary shadow-lg transition-all duration-700 ${
              patternVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="flex items-start gap-4">
              <HugeiconsIcon icon={AlertCircleIcon} size={28} className="text-secondary shrink-0 mt-1" />
              <div>
                <p className="text-primary-foreground font-bold text-lg mb-3">The Pattern You Know Too Well</p>
                <p className="text-primary-foreground/80 leading-relaxed">
                  You showed up. You put in the work. You even posted about it to hold yourself accountable. 
                  But somewhere around week three, the fire started dying. One missed day became two. 
                  Two became a week. And just like that—<span className="font-bold text-secondary">e don scatter.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Proverb */}
          <div className={`text-center mt-10 transition-all duration-700 delay-500 ${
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
