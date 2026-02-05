import { HugeiconsIcon } from '@hugeicons/react';
import { Tick02Icon, Target01Icon, GiftIcon } from '@hugeicons/core-free-icons';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const BenefitsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: perksRef, isVisible: perksVisible } = useScrollAnimation();
  const { ref: reqRef, isVisible: reqVisible } = useScrollAnimation();

  const perks = [
    "Official 2004 Ambassador digital certificate",
    "Physical event lanyard at April 4th Experience",
    "FREE VIP access to the grand finale event",
    "Exclusive prizes: gym memberships, wearable tech, cash",
    "Leaderboard recognition across all channels",
    "Lifetime access to the 2004 Ambassador community"
  ];

  const requirements = [
    "Commit to 30 days of the 2004 challenge",
    "Complete your daily 2004 (steps, seconds, or reps)",
    "Post your proof with #2004M00VE",
    "Tag @fitnessreligion on Instagram/TikTok",
    "Nominate two friends to join the movement",
    "Stay consistent—Streak Insurance available"
  ];

  return (
    <section id="rewards" className="relative bg-background overflow-hidden">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-teal w-[400px] h-[400px] -top-32 -left-32 opacity-15 animate-float" />
      <div className="surreal-orb surreal-orb-coral w-[350px] h-[350px] bottom-0 -right-32 opacity-20 animate-parallax" />
      
      <div className="section-container relative z-10">
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm mb-6">
            <HugeiconsIcon icon={GiftIcon} size={16} />
            <span>BECOME A 2004 AMBASSADOR</span>
          </div>
          <h2 className="mb-4 text-primary">
            Complete 20 of 30 Days. <span className="text-secondary">Become An Ambassador.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Your consistency doesn't just pay off. It transforms who you are.
          </p>
        </div>

        {/* Two Column Layout - Perks vs Requirements */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* What You Get */}
          <div 
            ref={perksRef}
            className={`bg-card rounded-2xl p-8 shadow-lg hover-lift transition-all duration-700 ${
              perksVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <HugeiconsIcon icon={GiftIcon} size={24} className="text-accent-foreground" />
              </div>
              <h3 className="font-display text-2xl text-primary">WHAT YOU GET</h3>
            </div>
            <ul className="space-y-4">
              {perks.map((perk, index) => (
                <li 
                  key={index} 
                  className={`flex items-start gap-3 transition-all duration-500 ${
                    perksVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5">
                    <HugeiconsIcon icon={Tick02Icon} size={14} className="text-accent-foreground" />
                  </div>
                  <span className="text-foreground/90">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What It Takes */}
          <div 
            ref={reqRef}
            className={`bg-card rounded-2xl p-8 shadow-lg hover-lift transition-all duration-700 ${
              reqVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <HugeiconsIcon icon={Target01Icon} size={24} className="text-secondary-foreground" />
              </div>
              <h3 className="font-display text-2xl text-primary">WHAT IT TAKES</h3>
            </div>
            <ul className="space-y-4">
              {requirements.map((req, index) => (
                <li 
                  key={index} 
                  className={`flex items-start gap-3 transition-all duration-500 ${
                    reqVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-6 h-6 rounded-full border-2 border-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  </div>
                  <span className="text-foreground/90">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cultural Anchor */}
        <div className={`text-center mt-12 transition-all duration-700 delay-700 ${
          reqVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <p className="text-sm italic text-muted-foreground">
            "Ọmọ tí a kò bá kọ́, ilẹ̀ á kọ́ ọ́" — The child not corrected by people will be corrected by the earth
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">Yoruba Proverb</p>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
