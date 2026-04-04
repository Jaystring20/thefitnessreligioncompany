import { HugeiconsIcon } from '@hugeicons/react';
import { Award01Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { useSiteContent } from '@/hooks/useSiteContent';

const DEFAULT_PRIZES = [
  { place: '1st', amount: '₦1,000,000', label: 'Grand Champion' },
  { place: '2nd', amount: '₦500,000', label: 'Elite Performer' },
  { place: '3rd', amount: '₦300,000', label: 'Rising Star' },
];

const prizeStyles = [
  { emoji: '🥇', glow: 'shadow-[0_0_40px_hsl(42_70%_55%/0.25)]', border: 'border-secondary', bg: 'bg-secondary/10', scale: 'md:scale-110 md:order-2 order-1' },
  { emoji: '🥈', glow: 'shadow-[0_0_25px_hsl(220_10%_60%/0.15)]', border: 'border-primary-foreground/30', bg: 'bg-primary-foreground/5', scale: 'md:order-1 order-2' },
  { emoji: '🥉', glow: 'shadow-[0_0_25px_hsl(25_60%_55%/0.15)]', border: 'border-[hsl(25_60%_55%)]/30', bg: 'bg-[hsl(25_60%_55%)]/5', scale: 'md:order-3 order-3' },
];

const PrizeSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getDelay } = useStaggerAnimation(3, 200);
  const { content } = useSiteContent('prizes', { items: DEFAULT_PRIZES });
  const prizes = content.items || DEFAULT_PRIZES;

  return (
    <section id="prizes" className="relative bg-primary overflow-hidden py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-secondary/3 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-accent/3 blur-3xl" />
      </div>

      <div className="section-container !py-0 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold text-xs tracking-widest uppercase mb-6">
            <HugeiconsIcon icon={Award01Icon} size={16} />
            <span>Cash Prizes</span>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/40 font-bold mb-2">
            21-Day Steps Challenge
          </p>
          <h2 className="mb-4 text-primary-foreground">
            Walk Your Way To{' '}
            <span className="text-secondary italic">₦1,000,000</span>
          </h2>
          <div className="w-16 h-0.5 bg-secondary mx-auto my-6" />
          <p className="text-lg text-primary-foreground/60">
            Complete the 21-day challenge. Top the leaderboard. Win life-changing prizes.
          </p>
        </div>

        {/* Prize Cards */}
        <div
          ref={cardsRef}
          className="flex flex-col md:flex-row items-center md:items-end justify-center gap-6 max-w-4xl mx-auto mt-16"
        >
          {prizes.map((prize, index) => {
            const style = prizeStyles[index] || prizeStyles[0];
            return (
            <div
              key={prize.place}
              className={`w-full md:w-1/3 rounded-2xl p-8 border-2 ${style.border} ${style.bg} ${style.glow} text-center transition-all duration-500 ${style.scale} ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={getDelay(index)}
            >
              <p className="text-5xl mb-3">{style.emoji}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/40 font-bold mb-1">
                {prize.place} Place
              </p>
              <p
                className="font-display text-4xl md:text-5xl text-secondary mb-2"
                style={{ textShadow: '0 0 20px hsl(42 70% 55% / 0.2)' }}
              >
                {prize.amount}
              </p>
              <p className="text-primary-foreground/60 text-sm font-medium">{prize.label}</p>
            </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-14 transition-all duration-500 delay-700 ${
            cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Button
            size="lg"
            className="btn-hero bg-accent hover:bg-accent/90 text-accent-foreground font-black text-base px-10 py-6 rounded-xl border-2 border-accent group"
            asChild
          >
            <a href="#how-it-works">
              SEE HOW IT WORKS
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={20}
                className="ml-2 transition-transform group-hover:translate-x-2"
              />
            </a>
          </Button>
          <p className="text-primary-foreground/30 text-xs mt-4">
            21 days · 2,004 daily steps · March 29 – April 18, 2026
          </p>
          <a
            href="#race"
            className="inline-block mt-4 text-accent text-sm font-semibold hover:text-accent/80 transition-colors"
          >
            Racing? The 22K 4 GLORY has ₦6M in prizes →
          </a>
        </div>
      </div>
    </section>
  );
};

export default PrizeSection;
