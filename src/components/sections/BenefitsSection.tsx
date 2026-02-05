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
    <section id="rewards" className="relative bg-primary overflow-hidden">
      {/* Solid Lime Background */}
      
      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground text-secondary font-semibold text-sm mb-6">
            <HugeiconsIcon icon={GiftIcon} size={16} />
            <span>BECOME A 2004 AMBASSADOR</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            Complete 20 of 30 Days. <span className="text-secondary">Become An Ambassador.</span>
          </h2>
          <p className="text-lg text-primary-foreground/80">
            Your consistency doesn't just pay off. It transforms who you are.
          </p>
        </div>

        {/* Two Column Layout - Perks vs Requirements */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* What You Get */}
          <div className="bg-primary-foreground rounded-2xl p-8 animate-slide-up shadow-xl" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <HugeiconsIcon icon={GiftIcon} size={24} className="text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl text-secondary">WHAT YOU GET</h3>
            </div>
            <ul className="space-y-4">
              {perks.map((perk, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                    <HugeiconsIcon icon={Tick02Icon} size={14} className="text-primary-foreground" />
                  </div>
                  <span className="text-secondary/90">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What It Takes */}
          <div className="bg-primary-foreground rounded-2xl p-8 animate-slide-up shadow-xl" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent-energy flex items-center justify-center">
                <HugeiconsIcon icon={Target01Icon} size={24} className="text-white" />
              </div>
              <h3 className="font-display text-2xl text-secondary">WHAT IT TAKES</h3>
            </div>
            <ul className="space-y-4">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full border-2 border-accent-energy flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent-energy"></div>
                  </div>
                  <span className="text-secondary/90">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cultural Anchor */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-sm italic text-primary-foreground/70">
            "Ọmọ tí a kò bá kọ́, ilẹ̀ á kọ́ ọ́" — The child not corrected by people will be corrected by the earth
          </p>
          <p className="text-xs text-primary-foreground/50 mt-1">Yoruba Proverb</p>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
