import { HugeiconsIcon } from '@hugeicons/react';
import {
  Tick02Icon,
  Target01Icon,
  GiftIcon,
  CheckmarkCircle02Icon,
  ArrowRight02Icon } from
'@hugeicons/core-free-icons';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useSiteContent } from '@/hooks/useSiteContent';

const DEFAULT_PERKS = [
  '💰 Cash prizes: ₦1M (1st), ₦500K (2nd), ₦300K (3rd)',
  'Official 2004 Ambassador digital certificate',
  'Physical event lanyard at April 18th Experience',
  'FREE VIP access to the grand finale event',
  'Exclusive prizes: gym memberships & wearable tech',
  'Leaderboard recognition across all channels',
  'Lifetime access to the 2004 Ambassador community',
];

const DEFAULT_REQUIREMENTS = [
  'Commit to all 21 days of the 2004 challenge',
  'Complete your daily 2004 (steps, seconds, or reps)',
  'Post your proof with #2004M00VE',
  'Tag @fitnessreligion on Instagram/TikTok',
  'Nominate two friends to join the movement',
  'Stay consistent — Streak Insurance available',
];

const BenefitsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: perksRef, isVisible: perksVisible } = useScrollAnimation();
  const { ref: reqRef, isVisible: reqVisible } = useScrollAnimation();
  const { content } = useSiteContent('benefits', { perks: DEFAULT_PERKS, requirements: DEFAULT_REQUIREMENTS });
  const perks = content.perks || DEFAULT_PERKS;
  const requirements = content.requirements || DEFAULT_REQUIREMENTS;


  return (
    <section id="rewards" className="relative bg-background overflow-hidden py-24 md:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent/3 blur-3xl" />
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-secondary/3 blur-3xl" />
      </div>

      <div className="section-container !py-0 relative z-10">
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
          headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
          }>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold text-xs tracking-widest uppercase mb-6">
            <HugeiconsIcon icon={GiftIcon} size={16} />
            <span>Become A 2004 Ambassador</span>
          </div>
          <h2 className="mb-4 text-accent">
            Complete All 21 Days.{' '}
            <span className="text-secondary">Become An Ambassador.</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto my-6" />
          <p className="text-lg text-muted-foreground">
            Your consistency doesn't just pay off. It transforms who you are.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12">
          {/* What You Get */}
          <div
            ref={perksRef}
            className={`group depth-card bg-card rounded-2xl p-8 border border-border transition-all duration-500 ${
            perksVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`
            }>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0">
                <HugeiconsIcon icon={GiftIcon} size={24} className="text-secondary-foreground" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-bold">Unlock</p>
                <h3 className="font-display text-2xl text-primary">WHAT YOU GET</h3>
              </div>
            </div>

            {/* Accent top bar */}
            <div className="w-full h-px bg-gradient-to-r from-secondary/40 to-transparent mb-6" />

            <ul className="space-y-4">
              {perks.map((perk, index) =>
              <li
                key={index}
                className={`flex items-center gap-3 transition-all duration-500 ${
                perksVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`
                }
                style={{ transitionDelay: `${index * 80}ms` }}>

                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <HugeiconsIcon icon={Tick02Icon} size={13} className="text-accent-foreground" />
                  </div>
                  <span className="text-foreground/90 text-sm md:text-base">{perk}</span>
                </li>
              )}
            </ul>
          </div>

          {/* What It Takes */}
          <div
            ref={reqRef}
            className={`group depth-card bg-primary rounded-2xl p-8 border border-secondary/10 hover:border-secondary/25 transition-all duration-500 ${
            reqVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`
            }>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0">
                <HugeiconsIcon icon={Target01Icon} size={24} className="text-secondary-foreground" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50 font-bold">Commit</p>
                <h3 className="font-display text-2xl text-primary-foreground">WHAT IT TAKES</h3>
              </div>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-secondary/40 to-transparent mb-6" />

            <ul className="space-y-4">
              {requirements.map((req, index) =>
              <li
                key={index}
                className={`flex items-center gap-3 transition-all duration-500 ${
                reqVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`
                }
                style={{ transitionDelay: `${index * 80}ms` }}>

                  <div className="w-6 h-6 rounded-full border-2 border-secondary/50 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                  </div>
                  <span className="text-primary-foreground/80 text-sm md:text-base">{req}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom CTA hint */}
        <div
          className={`text-center mt-12 transition-all duration-500 delay-700 ${
          reqVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`
          }>

          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} className="text-accent" />
            <span className="italic">"Ọmọ tí a kò bá kọ́, ilẹ̀ á kọ́ ọ́" — The child not corrected by people will be corrected by the earth</span>
          </div>
          <p className="text-xs text-muted-foreground/50 mt-1">Yoruba Proverb</p>
        </div>
      </div>
    </section>);

};

export default BenefitsSection;