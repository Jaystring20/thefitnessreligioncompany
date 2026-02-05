import { HugeiconsIcon } from '@hugeicons/react';
import { FlashIcon, Target01Icon, UserGroupIcon, FireIcon } from '@hugeicons/core-free-icons';
import type { IconSvgElement } from '@hugeicons/react';

const SolutionSection = () => {
  const benefits = [
    {
      icon: Target01Icon,
      title: "2004 Is The Floor",
      description: "We don't position 2004 as the maximum. We position it as the minimum. Do your 2004—anything extra is your personal bonus."
    },
    {
      icon: UserGroupIcon,
      title: "Built For Community",
      description: "When you're grinding solo, e hard to maintain. We need our people. The #2004M00VE tribe keeps you accountable."
    },
    {
      icon: FireIcon,
      title: "Purpose Beyond Appearance",
      description: "You need a reason bigger than your reflection. You need a reason connected to your legacy."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-background cinematic-vignette">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-lime w-[600px] h-[600px] top-0 -left-64 opacity-50" />
      <div className="surreal-orb surreal-orb-coral w-[400px] h-[400px] bottom-20 -right-48 opacity-40" />
      <div className="absolute inset-0 gradient-mesh opacity-50"></div>

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-6 neon-highlight">
            <HugeiconsIcon icon={FlashIcon} size={16} />
            <span>CHOOSE YOUR PATH</span>
          </div>
          <h2 className="mb-4">
            2004 Wasn't Invented. <span className="text-secondary">It Was Discovered Through Struggle.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our founder was stuck in the same cycle. Then one day, he stopped asking "How do I get motivated?" and started asking: 
            <span className="font-semibold text-foreground"> "What's the absolute minimum I can do today that would still count as progress?"</span>
          </p>
        </div>

        {/* The Answer: 2004 - MASSIVE */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative text-center py-16 animate-slide-up">
            {/* Giant 2004 Number */}
            <div className="relative inline-block">
              <p className="hero-number text-secondary">2004</p>
              {/* Glow layers */}
              <div className="absolute inset-0 blur-3xl opacity-30 bg-secondary rounded-full"></div>
            </div>
            <div className="mt-8 space-y-2">
              <p className="text-xl md:text-2xl text-foreground font-bold">The answer wasn't zero.</p>
              <p className="text-lg text-muted-foreground">But it also wasn't the punishing two-hour gym session.</p>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                A number small enough that excuses couldn't touch it, but significant enough to create real momentum.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="surreal-card rounded-xl p-8 transition-all duration-300 animate-slide-up depth-card text-center"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 mx-auto surreal-glow">
                <HugeiconsIcon icon={benefit.icon as IconSvgElement} size={32} className="text-secondary" />
              </div>
              <h4 className="font-display text-xl text-foreground mb-3">{benefit.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Proverb */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-sm italic text-muted-foreground">"Sannu sannu, da gudu, rago ya kama kura"</p>
          <p className="text-xs text-muted-foreground/70 mt-1">Slowly with speed, the tortoise caught the rat — Hausa</p>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
