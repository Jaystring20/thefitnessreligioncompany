import { HugeiconsIcon } from '@hugeicons/react';
import { Tick02Icon, Target01Icon, GiftIcon } from '@hugeicons/core-free-icons';

const BenefitsSection = () => {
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
    <section id="rewards" className="relative bg-primary overflow-hidden cinematic-vignette">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-lime w-96 h-96 -top-48 -left-48 opacity-50" />
      <div className="surreal-orb surreal-orb-coral w-[500px] h-[500px] top-1/2 -right-64 opacity-40" />
      <div className="surreal-orb surreal-orb-navy w-72 h-72 bottom-10 left-1/3 opacity-30" />
      <div className="absolute inset-0 gradient-mesh opacity-50"></div>

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary font-semibold text-sm mb-6 neon-highlight">
            <HugeiconsIcon icon={GiftIcon} size={16} />
            <span>BECOME A 2004 AMBASSADOR</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            Complete 20 of 30 Days. <span className="text-secondary">Become An Ambassador.</span>
          </h2>
          <p className="text-lg text-primary-foreground/70">
            Your consistency doesn't just pay off. It transforms who you are.
          </p>
        </div>

        {/* Two Column Layout - Perks vs Requirements */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* What You Get */}
          <div className="event-card rounded-2xl p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center surreal-glow">
                <HugeiconsIcon icon={GiftIcon} size={24} className="text-secondary" />
              </div>
              <h3 className="font-display text-2xl text-primary-foreground">WHAT YOU GET</h3>
            </div>
            <ul className="space-y-4">
              {perks.map((perk, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <HugeiconsIcon icon={Tick02Icon} size={14} className="text-primary" />
                  </div>
                  <span className="text-primary-foreground/90">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What It Takes */}
          <div className="event-card rounded-2xl p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent-energy/20 flex items-center justify-center surreal-glow-coral">
                <HugeiconsIcon icon={Target01Icon} size={24} className="text-accent-energy" />
              </div>
              <h3 className="font-display text-2xl text-primary-foreground">WHAT IT TAKES</h3>
            </div>
            <ul className="space-y-4">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full border-2 border-accent-energy/50 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent-energy"></div>
                  </div>
                  <span className="text-primary-foreground/90">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cultural Anchor */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-sm italic text-primary-foreground/50">
            "Ọmọ tí a kò bá kọ́, ilẹ̀ á kọ́ ọ́" — The child not corrected by people will be corrected by the earth
          </p>
          <p className="text-xs text-primary-foreground/40 mt-1">Yoruba Proverb</p>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
