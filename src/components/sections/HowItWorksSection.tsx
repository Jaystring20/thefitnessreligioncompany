 import { Button } from '@/components/ui/button';
 import { HugeiconsIcon } from '@hugeicons/react';
 import { ArrowRight02Icon, CheckmarkCircle01Icon, Camera01Icon, UserGroupIcon, SentIcon } from '@hugeicons/core-free-icons';
 import type { IconSvgElement } from '@hugeicons/react';

const HowItWorksSection = () => {
  const steps = [
    {
       number: "01",
       title: "DO",
       description: "Complete your daily 2004—whether steps, seconds, or your daily share of the 2004-rep Legacy Target. This is your non-negotiable. Your daily promise to yourself.",
       icon: CheckmarkCircle01Icon,
       color: "secondary"
    },
    {
      number: "02",
       title: "POST (Drop Your Receipt)",
       description: "Share a screenshot or 7–15 second video on Instagram, TikTok, or Facebook. Use #2004M00VE and tag @fitnessreligion. When you post am, you don put mouth for public.",
       icon: Camera01Icon,
      color: "secondary"
    },
    {
      number: "03",
       title: "TAG",
       description: "Nominate two friends to join the movement. Keep it growing. Because there's strength in numbers—igwe bu ike—and the more people who join, the stronger the tribe becomes.",
       icon: UserGroupIcon,
       color: "secondary"
     },
     {
       number: "04",
       title: "VALIDATE",
       description: "Submit your proof via our WhatsApp Channel. We track your streak, update the leaderboard, and keep your progress on record. Your consistency counts.",
       icon: SentIcon,
       color: "secondary"
    }
  ];

  return (
    <section className="relative bg-muted/30 overflow-hidden cinematic-vignette">
      {/* Background orbs */}
       <div className="surreal-orb surreal-orb-lime w-80 h-80 -top-40 left-1/4 opacity-40" />
       <div className="surreal-orb surreal-orb-coral w-64 h-64 bottom-20 -right-32 opacity-35" />
       <div className="surreal-orb surreal-orb-navy w-48 h-48 bottom-0 left-10 opacity-25" />
       <div className="absolute inset-0 gradient-mesh opacity-50"></div>

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-semibold text-sm mb-6">
             <span>THE 4-STEP SYSTEM</span>
           </div>
           <h2 className="mb-4">The Process Is Simple. The Transformation Is Profound.</h2>
          <p className="text-lg text-muted-foreground">
             "Ana-eme ihe n'ike, ma ana-emezuo ya n'amamihe" — Things are started with strength, but completed with wisdom (Igbo)
          </p>
        </div>

        {/* Steps */}
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
               className="relative animate-slide-up"
               style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
               <div className="surreal-card rounded-xl p-6 h-full group transition-all duration-300 depth-card">
                 {/* Number Badge */}
                 <div className="w-10 h-10 rounded-full bg-secondary text-primary font-display text-lg flex items-center justify-center mb-4 surreal-glow">
                   {step.number}
                </div>
                 
                 {/* Icon */}
                 <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <HugeiconsIcon icon={step.icon as IconSvgElement} size={24} className="text-secondary" />
                </div>
                 
                 {/* Content */}
                 <h4 className="font-display text-xl text-foreground mb-2">{step.title}</h4>
                 <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
         <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
           <Button size="lg" className="bg-secondary hover:bg-secondary-dark text-primary font-bold group">
             JOIN THE WHATSAPP CHANNEL
             <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
