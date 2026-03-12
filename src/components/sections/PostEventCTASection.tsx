import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, SmartPhone01Icon, UserGroupIcon, FlashIcon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const PostEventCTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-28">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div
        ref={ref}
        className={`section-container !py-0 relative z-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Phase badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-bold text-xs tracking-widest uppercase mb-8">
            <HugeiconsIcon icon={FlashIcon} size={16} />
            <span>Post-Event Phase · Days 14–30</span>
          </div>

          {/* Headline */}
          <h2 className="font-display text-4xl md:text-6xl text-primary-foreground tracking-tight mb-4">
            D-Day Was Just The{' '}
            <span className="text-accent italic">Beginning.</span>
          </h2>

          <p className="text-lg md:text-xl text-primary-foreground/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            You showed up on April 4th. You felt the energy. Now keep that fire alive — 
            join the <span className="font-bold text-secondary">Fitness Religion</span> community 
            and turn 16 more days into a lifelong habit.
          </p>

          {/* Value props */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
            {[
              {
                icon: SmartPhone01Icon,
                title: 'Join on the App',
                desc: 'Download Fitness Religion, find your Hub, and stay connected with your tribe beyond the challenge.',
              },
              {
                icon: UserGroupIcon,
                title: 'Your Community Awaits',
                desc: 'Campus crews, gym clubs, and fitness families — all building together on one platform.',
              },
              {
                icon: FlashIcon,
                title: 'Keep Your Streak',
                desc: 'The challenge doesn\'t end at D-Day. 16 days remain to lock in Ambassador status.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 text-center hover:border-accent/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <HugeiconsIcon icon={item.icon} size={24} className="text-accent" />
                </div>
                <p className="font-bold text-primary-foreground text-sm mb-2">{item.title}</p>
                <p className="text-primary-foreground/50 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Button
            size="lg"
            className="btn-hero bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black text-base px-10 py-6 rounded-xl border-2 border-secondary group"
            asChild
          >
            <a href="/community">
              JOIN THE FITNESS RELIGION COMMUNITY
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={20}
                className="ml-2 transition-transform group-hover:translate-x-2"
              />
            </a>
          </Button>

          <p className="text-primary-foreground/30 text-xs mt-6 italic">
            "The event ends. The culture doesn't."
          </p>
        </div>
      </div>
    </section>
  );
};

export default PostEventCTASection;
