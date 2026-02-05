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
      title: "DO",
      description: "Complete your daily 2004—whether steps, seconds, or reps. This is your non-negotiable. Your daily promise to yourself.",
      icon: CheckmarkCircle01Icon
    },
    {
      number: "02",
      title: "POST",
      description: "Share a screenshot or 7–15 second video on Instagram, TikTok, or Facebook. Use #2004M00VE and tag @fitnessreligion.",
      icon: Camera01Icon
    },
    {
      number: "03",
      title: "TAG",
      description: "Nominate two friends to join the movement. Keep it growing. Because there's strength in numbers—igwe bu ike.",
      icon: UserGroupIcon
    },
    {
      number: "04",
      title: "VALIDATE",
      description: "Submit your proof via our WhatsApp Channel. We track your streak and keep your progress on record.",
      icon: SentIcon
    }
  ];

  return (
    <section id="how-it-works" className="relative bg-primary overflow-hidden cinematic-vignette">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-lime w-[400px] h-[400px] -top-32 left-1/4 opacity-20 animate-float" />
      <div className="surreal-orb surreal-orb-coral w-[300px] h-[300px] bottom-20 -right-32 opacity-15 animate-float-slow" />

      <div className="section-container relative z-10">
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-700 ${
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
              className={`relative transition-all duration-700 ${
                stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 h-full group border-2 border-accent/20 hover:border-secondary transition-all duration-300 hover-lift">
                {/* Number Badge */}
                <div className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground font-display text-lg flex items-center justify-center mb-4">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors duration-300">
                  <HugeiconsIcon icon={step.icon as IconSvgElement} size={28} className="text-accent group-hover:text-secondary-foreground transition-colors duration-300" />
                </div>
                
                {/* Content */}
                <h4 className="font-display text-2xl text-primary-foreground mb-3">{step.title}</h4>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-700 ${
          stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Button size="lg" className="bg-secondary hover:bg-secondary-dark text-secondary-foreground font-bold group text-lg px-8 py-6 rounded-xl border-2 border-secondary hover-lift">
            JOIN THE WHATSAPP CHANNEL
            <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
