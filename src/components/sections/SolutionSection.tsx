import { HugeiconsIcon } from '@hugeicons/react';
import { FlashIcon, Target01Icon, UserGroupIcon, FireIcon } from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import type { IconSvgElement } from '@hugeicons/react';

const SolutionSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: numberRef, isVisible: numberVisible } = useScrollAnimation({ threshold: 0.3 });
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(3, 150);

  const benefits = [
    {
      icon: Target01Icon,
      title: "2004 Is The Floor",
      description: "We don't position 2004 as the maximum. We position it as the minimum. Do your 2004—anything extra is your personal bonus."
    },
    {
      icon: UserGroupIcon,
      title: "Built For Community",
      description: "When you're grinding solo, it's hard to maintain. We need our people. The #2004M00VE tribe keeps you accountable."
    },
    {
      icon: FireIcon,
      title: "Purpose Beyond Appearance",
      description: "You need a reason bigger than your reflection. You need a reason connected to your legacy."
    }
  ];

  return (
    <section id="solution" className="relative overflow-hidden bg-primary cinematic-vignette">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-lime w-[500px] h-[500px] top-0 -left-48 opacity-20 animate-float-slow" />
      <div className="surreal-orb surreal-orb-coral w-[400px] h-[400px] bottom-20 -right-48 opacity-15 animate-parallax" />

      <div className="section-container relative z-10">
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-semibold text-sm mb-6">
            <HugeiconsIcon icon={FlashIcon} size={16} />
            <span>CHOOSE YOUR PATH</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            2004 Wasn't Invented. <span className="text-secondary">It Was Discovered.</span>
          </h2>
          <p className="text-lg text-primary-foreground/70">
            Our founder was stuck in the same cycle. Then one day, he stopped asking "How do I get motivated?" and started asking: 
            <span className="font-semibold text-primary-foreground"> "What's the absolute minimum I can do today that would still count as progress?"</span>
          </p>
        </div>

        {/* The Answer: 2004 - MASSIVE, CORAL COLOR */}
        <div className="max-w-5xl mx-auto mb-16">
          <div 
            ref={numberRef}
            className={`relative text-center py-16 transition-all duration-1000 ${
              numberVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
          >
            <div className="relative inline-block">
              <p className="hero-number text-secondary">2004</p>
            </div>
            <div className={`mt-8 space-y-2 transition-all duration-700 delay-300 ${
              numberVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <p className="text-xl md:text-2xl text-primary-foreground font-bold">The answer wasn't zero.</p>
              <p className="text-lg text-primary-foreground/70">But it also wasn't the punishing two-hour gym session.</p>
              <p className="text-primary-foreground/60 mt-4 max-w-2xl mx-auto">
                A number small enough that excuses couldn't touch it, but significant enough to create real momentum.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-8 text-center border-2 border-accent/30 hover:border-secondary transition-all duration-500 hover-lift ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6 mx-auto">
                <HugeiconsIcon icon={benefit.icon as IconSvgElement} size={32} className="text-accent-foreground" />
              </div>
              <h4 className="font-display text-xl text-primary-foreground mb-3">{benefit.title}</h4>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Proverb */}
        <div className={`text-center mt-16 transition-all duration-700 delay-500 ${
          cardsVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <p className="text-sm italic text-primary-foreground/50">"Sannu sannu, da gudu, rago ya kama kura"</p>
          <p className="text-xs text-primary-foreground/40 mt-1">Slowly with speed, the tortoise caught the rat — Hausa</p>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
