// HowItWorksSection — fixed icon imports
import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import type { IconSvgElement } from '@hugeicons/react';
import {
  ArrowRight02Icon,
  UserAdd01Icon,
  RunningShoesIcon,
  BarChartIcon,
  Award01Icon,
} from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { useSiteContent } from '@/hooks/useSiteContent';

const ICON_MAP: Record<string, IconSvgElement> = {
  UserAdd01Icon: UserAdd01Icon as unknown as IconSvgElement,
  RunningShoesIcon: RunningShoesIcon as unknown as IconSvgElement,
  BarChartIcon: BarChartIcon as unknown as IconSvgElement,
  Award01Icon: Award01Icon as unknown as IconSvgElement,
};

const DEFAULT_STEPS = [
  { number: '01', title: 'REGISTER', description: 'Sign up and join a Hub near you. Your journey starts with one decision — say yes to the movement.', accent: 'accent' },
  { number: '02', title: 'M00VE', description: 'Commit to 2,004 steps or 2,004 seconds of activity daily. Walk it, run it, dance it — just move.', accent: 'secondary' },
  { number: '03', title: 'TRACK', description: 'Sync your device and watch your name climb the leaderboard. Every step counts, every second matters.', accent: 'accent' },
  { number: '04', title: 'WIN', description: 'Top the leaderboard and win ₦1,000,000 (1st), ₦500,000 (2nd), or ₦300,000 (3rd). Plus digital trophies and exclusive rewards.', accent: 'secondary' },
];

const STEP_ICONS = [UserAdd01Icon, RunningShoesIcon, BarChartIcon, Award01Icon];

const HowItWorksSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: stepsRef, isVisible: stepsVisible, getDelay } = useStaggerAnimation(4, 150);
  const { content } = useSiteContent('how_it_works', { steps: DEFAULT_STEPS });
  const steps = content.steps || DEFAULT_STEPS;

  return (
    <section id="how-it-works" className="relative bg-primary overflow-hidden py-24 md:py-32">
      {/* Background grid texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        <div className="absolute top-1/3 left-0 w-64 h-64 rounded-full bg-accent/3 blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="section-container !py-0 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/8 text-accent font-semibold text-xs tracking-widest uppercase mb-6">
            <span>The 4-Step System</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            The Process Is Simple.{' '}
            <span className="text-secondary italic">The Transformation Is Profound.</span>
          </h2>
          <div className="w-16 h-0.5 bg-secondary mx-auto my-6" />
          <p className="text-base text-primary-foreground/50 italic">
            "Ana-eme ihe n'ike, ma ana-emezuo ya n'amamihe" — Things are started with strength, but completed with wisdom (Igbo)
          </p>
        </div>

        {/* Steps Grid */}
        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 max-w-6xl mx-auto mt-16 relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent z-0" />

          {steps.map((step, index) => {
            const isAccent = step.accent === 'accent';
            return (
              <div
                key={index}
                className={`relative px-4 transition-all duration-500 ${
                  stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={getDelay(index)}
              >
                <div className="group depth-card bg-primary-light rounded-2xl p-6 h-full border border-secondary/10 hover:border-secondary/30 transition-all duration-300 flex flex-col">
                  {/* Number + Icon row */}
                  <div className="flex items-center gap-3 mb-5 relative z-10">
                    {/* Step number badge */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-sm font-bold shrink-0 ${
                        isAccent
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-secondary text-secondary-foreground'
                      }`}
                    >
                      {step.number}
                    </div>
                    {/* Icon badge */}
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110 ${
                        isAccent
                          ? 'bg-accent/10 border-accent/20 group-hover:bg-accent group-hover:border-accent'
                          : 'bg-secondary/10 border-secondary/20 group-hover:bg-secondary group-hover:border-secondary'
                      }`}
                    >
                      <HugeiconsIcon
                        icon={(STEP_ICONS[index] || STEP_ICONS[0]) as IconSvgElement}
                        size={22}
                        className={`transition-colors duration-300 ${
                          isAccent
                            ? 'text-accent group-hover:text-accent-foreground'
                            : 'text-secondary group-hover:text-secondary-foreground'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Top accent line */}
                  <div
                    className={`w-8 h-0.5 mb-4 ${isAccent ? 'bg-accent' : 'bg-secondary'}`}
                  />

                  {/* Content */}
                  <h4 className="font-display text-3xl text-primary-foreground mb-3 tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-primary-foreground/60 text-sm leading-relaxed flex-1">
                    {step.description}
                  </p>

                  {/* Bottom step indicator */}
                  <div className="mt-5 pt-4 border-t border-secondary/10 flex items-center gap-2">
                    <span className="text-xs text-primary-foreground/30 tracking-widest uppercase">Step</span>
                    <span className={`text-xs font-bold tracking-widest ${isAccent ? 'text-accent' : 'text-secondary'}`}>
                      {step.number} / 04
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-14 transition-all duration-500 delay-700 ${
            stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Button
            size="lg"
            className="btn-hero bg-accent hover:bg-accent/90 text-accent-foreground font-black text-base px-10 py-6 rounded-xl border-2 border-accent group"
            asChild
          >
            <a href="#challenge-guide">
              VIEW SETUP GUIDE
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={20}
                className="ml-2 transition-transform group-hover:translate-x-2"
              />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
