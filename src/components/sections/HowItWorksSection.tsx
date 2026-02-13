import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, CheckmarkCircle01Icon, Camera01Icon, UserGroupIcon, SentIcon } from '@hugeicons/core-free-icons';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import type { IconSvgElement } from '@hugeicons/react';

const HowItWorksSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: stepsRef, isVisible: stepsVisible, getDelay } = useStaggerAnimation(4, 150);

  const steps = [
    {
      number: "01",
      title: "REGISTER",
      description: "Sign up and join a Hub near you. Your journey starts with one decision—say yes to the movement.",
      icon: CheckmarkCircle01Icon
    },
    {
      number: "02",
      title: "M00VE",
      description: "Commit to 2,004 steps or 2,004 seconds of activity daily. Walk it, run it, dance it—just move.",
      icon: Camera01Icon
    },
    {
      number: "03",
      title: "TRACK",
      description: "Sync your device and watch your name climb the leaderboard. Every step counts, every second matters.",
      icon: UserGroupIcon
    },
    {
      number: "04",
      title: "WIN",
      description: "Earn digital trophies, exclusive rewards, and the ultimate bragging rights. Builders get recognized.",
      icon: SentIcon
    }
  ];

  return (
    <section id="how-it-works" className="relative bg-primary overflow-hidden">
      <div className="section-container relative z-10">
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-semibold text-sm mb-6">
            <span>THE 4-STEP SYSTEM</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            The Process Is Simple. <span className="text-secondary">The Transformation Is Profound.</span>
          </h2>
          <p className="text-lg text-primary-foreground/70">
            "Ana-eme ihe n'ike, ma ana-emezuo ya n'amamihe" — Things are started with strength, but completed with wisdom (Igbo)
          </p>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`relative transition-all duration-500 ${
                stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 h-full group border-2 border-accent/20 hover:border-accent transition-all duration-200 hover-lift">
                {/* Number Badge */}
                <div className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground font-display text-lg flex items-center justify-center mb-4">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors duration-200">
                  <HugeiconsIcon icon={step.icon as IconSvgElement} size={28} className="text-accent group-hover:text-secondary-foreground transition-colors duration-200" />
                </div>
                
                {/* Content */}
                <h4 className="font-display text-2xl text-primary-foreground mb-3">{step.title}</h4>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 transition-all duration-500 delay-700 ${
          stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold group text-lg px-8 py-6 rounded-xl border-2 border-accent hover-lift" asChild>
            <a href="/#register">
              REGISTER NOW
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
