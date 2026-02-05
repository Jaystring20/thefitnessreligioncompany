 import { HugeiconsIcon } from '@hugeicons/react';
 import { CancelCircleIcon, AlertCircleIcon } from '@hugeicons/core-free-icons';

const ProblemSection = () => {
  const painPoints = [
     {
       title: "No Community",
       description: "You were doing it alone. No tribe checking on you. No one celebrating when you showed up."
     },
     {
       title: "Too Complex",
       description: "They told you to do an hour, maybe two hours daily. For someone hustling sunrise to sunset, that's not sustainable."
     },
     {
       title: "No Real Purpose",
       description: "They said it's about losing weight or looking good. But after two weeks, 'looking good' won't carry you anymore."
     }
  ];

  return (
    <section className="relative bg-muted/50 overflow-hidden cinematic-vignette">
      {/* Background orbs */}
       <div className="surreal-orb surreal-orb-coral w-72 h-72 -top-36 -right-36 opacity-40" />
       <div className="surreal-orb surreal-orb-navy w-56 h-56 bottom-0 left-1/4 opacity-30" />
       <div className="absolute inset-0 gradient-mesh opacity-50"></div>
      
      <div className="section-container relative z-10">
         {/* Proverb opener */}
         <div className="text-center mb-8 animate-fade-in">
           <p className="text-sm italic text-muted-foreground">"Oke pupa kì í ṣubú, kò sì ní wo"</p>
           <p className="text-xs text-muted-foreground mt-1">A red hill doesn't fall, yet it cannot be climbed — Yoruba</p>
         </div>
 
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <h2 className="mb-4">
             Your New Year Resolutions Didn't Fail. The System Did.
          </h2>
          <p className="text-lg text-muted-foreground">
             Every January, 80% of fitness goals get abandoned by March. Not because people lack willpower. 
             Not because they're lazy. But because the system they followed was broken from the start.
          </p>
        </div>

         {/* What Nigerians Need */}
         <div className="max-w-4xl mx-auto">
           <h3 className="text-center text-xl font-body font-semibold mb-8 text-foreground normal-case">
             The 3 Things Nigerians Need Most
           </h3>
           
           <div className="grid md:grid-cols-3 gap-6">
             {painPoints.map((point, index) => (
               <div 
                 key={index}
                 className={`surreal-card rounded-xl p-6 animate-slide-up hover:border-destructive/30 transition-all duration-300 depth-card`}
                 style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
               >
                 <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                      <HugeiconsIcon icon={CancelCircleIcon} size={20} className="text-destructive" />
                   </div>
                   <h4 className="font-display text-lg text-foreground">{point.title}</h4>
                 </div>
                 <p className="text-muted-foreground text-sm leading-relaxed">{point.description}</p>
               </div>
             ))}
           </div>

           {/* The Pattern */}
           <div className="mt-12 surreal-card rounded-xl p-6 border-l-4 border-l-destructive animate-fade-in neon-highlight-coral">
             <div className="flex items-start gap-4">
                <HugeiconsIcon icon={AlertCircleIcon} size={24} className="text-destructive shrink-0 mt-1" />
               <div>
                 <p className="text-foreground font-semibold mb-2">The Pattern You Know Too Well</p>
                 <p className="text-muted-foreground">
                   You showed up. You put in the work. You even posted about it to hold yourself accountable. 
                   But somewhere around week three, the fire started dying. One missed day became two. 
                   Two became a week. And just like that—<span className="font-semibold text-foreground">e don scatter.</span>
                 </p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
