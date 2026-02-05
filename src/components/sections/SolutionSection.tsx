 import { HugeiconsIcon } from '@hugeicons/react';
 import { FlashIcon, Target01Icon, UserGroupIcon, FireIcon } from '@hugeicons/core-free-icons';
 import type { IconSvgElement } from '@hugeicons/react';

const SolutionSection = () => {
  const benefits = [
     {
       icon: Target01Icon,
       title: "2004 Is The Floor, Not The Ceiling",
       description: "We don't position 2004 as the maximum. We position it as the minimum. Do your 2004—anything extra is your personal bonus."
     },
     {
       icon: UserGroupIcon,
       title: "Built For Community",
       description: "When you're grinding solo, e hard to maintain. We need our people. The #2004M00VE tribe keeps you accountable."
     },
     {
       icon: FireIcon,
       title: "Purpose Beyond Appearance",
       description: "You need a reason bigger than your reflection. You need a reason connected to your legacy."
     }
  ];

  return (
    <section className="relative overflow-hidden cinematic-vignette">
      {/* Background orbs */}
       <div className="surreal-orb surreal-orb-lime w-80 h-80 top-20 -left-40 opacity-40" />
       <div className="surreal-orb surreal-orb-coral w-64 h-64 bottom-20 -right-32 opacity-30" />
       <div className="absolute inset-0 gradient-mesh opacity-40"></div>

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary-dark dark:text-secondary font-semibold text-sm mb-6">
              <HugeiconsIcon icon={FlashIcon} size={16} />
             <span>The Birth of 2004</span>
          </div>
           <h2 className="mb-4 normal-case">
             2004 Wasn't Invented. It Was Discovered Through Struggle.
          </h2>
           <p className="text-lg text-muted-foreground mb-4">
             Our founder was stuck in the same cycle. Gym memberships gathering dust. Fitness apps he couldn't sustain. 
             Promises to himself that he kept breaking.
           </p>
           <p className="text-lg text-muted-foreground">
             One day, he stopped asking "How do I get motivated?" and started asking: 
             <span className="font-semibold text-foreground"> "What's the absolute minimum I can do today that would still count as progress?"</span>
          </p>
        </div>

         {/* The Answer: 2004 */}
         <div className="max-w-4xl mx-auto mb-12">
           <div className="surreal-card rounded-2xl p-8 border-l-4 border-l-secondary text-center animate-slide-up neon-highlight depth-card">
             <p className="font-display text-6xl md:text-8xl text-secondary mb-4 text-glow">2004</p>
             <p className="text-lg text-foreground font-semibold">The answer wasn't zero. But it also wasn't the punishing two-hour gym session.</p>
             <p className="text-muted-foreground mt-2">A number small enough that excuses couldn't touch it, but significant enough to create real momentum.</p>
           </div>
         </div>

         {/* Benefits Grid */}
         <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
           {benefits.map((benefit, index) => (
             <div 
               key={index}
               className="surreal-card rounded-xl p-6 transition-all duration-300 animate-slide-up depth-card"
               style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
             >
               <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 surreal-glow">
                  <HugeiconsIcon icon={benefit.icon as IconSvgElement} size={24} className="text-secondary" />
               </div>
               <h4 className="font-display text-lg text-foreground mb-2 normal-case">{benefit.title}</h4>
               <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
             </div>
           ))}
         </div>
 
         {/* Proverb */}
         <div className="text-center mt-12 animate-fade-in">
           <p className="text-sm italic text-muted-foreground">"Sannu sannu, da gudu, rago ya kama kura"</p>
           <p className="text-xs text-muted-foreground mt-1">Slowly with speed, the tortoise caught the rat — Hausa</p>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
