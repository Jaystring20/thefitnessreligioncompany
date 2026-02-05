 import { HugeiconsIcon } from '@hugeicons/react';
 import { Calendar01Icon, Location01Icon, AwardIcon, MusicNote01Icon, Dumbbell01Icon, Medal02Icon } from '@hugeicons/core-free-icons';
 import type { IconSvgElement } from '@hugeicons/react';
 import { Button } from '@/components/ui/button';

 const EventSection = () => {
   const features = [
    {
       icon: AwardIcon,
       title: "20K 4 GLORY MARATHON",
       description: "Run it. Jog it. Walk it. Finish it. For glory, endurance, and prizes."
    },
    {
       icon: Dumbbell01Icon,
       title: "HYDROX 2004SECS BOOTCAMP",
       description: "Elite 25-person rotations every 33 minutes. E go hot. E go sweet."
    },
    {
       icon: MusicNote01Icon,
       title: "THE VIBE VILLAGE",
       description: "Food, smoothies, music, TikTok challenges, and masterclasses."
    },
    {
       icon: Medal02Icon,
       title: "REDEMPTION PAVILION",
       description: "Exchange your digital certificate for your physical Ambassador lanyard."
    }
  ];

  return (
     <section id="event" className="relative overflow-hidden bg-primary text-primary-foreground cinematic-vignette">
       {/* Background - Surreal Style */}
       <div className="absolute inset-0 gradient-mesh opacity-30"></div>
       <div className="surreal-orb surreal-orb-lime w-96 h-96 -top-48 -left-48 opacity-30"></div>
       <div className="surreal-orb surreal-orb-coral w-72 h-72 bottom-20 -right-36 opacity-25"></div>
      
      <div className="section-container relative z-10">
         <div className="section-header max-w-3xl mx-auto text-center">
           <div className="inline-flex items-center gap-2 bg-secondary text-primary rounded-full px-4 py-2 mb-6 animate-fade-in">
              <HugeiconsIcon icon={Calendar01Icon} size={16} />
             <span className="text-sm font-semibold">APRIL 4TH, 2026</span>
          </div>
           <h2 className="mb-4 animate-slide-up text-primary-foreground">The 2004 M00VE Experience</h2>
           <p className="text-lg text-primary-foreground/80 animate-fade-in" style={{ animationDelay: '0.2s' }}>
             After 30 days of discipline, we celebrate like only Nigerians can. 10,000+ strong.
          </p>
        </div>

         {/* Event Features Grid */}
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
           {features.map((feature, index) => (
            <div 
              key={index}
               className="glass-intense rounded-xl p-6 text-center animate-slide-up depth-card neon-highlight"
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
               <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-4 surreal-glow">
                  <HugeiconsIcon icon={feature.icon as IconSvgElement} size={24} className="text-secondary" />
              </div>
               <h4 className="font-display text-lg mb-2">{feature.title}</h4>
               <p className="text-primary-foreground/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

         {/* Event Details */}
         <div className="text-center space-y-4">
           <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-2"><HugeiconsIcon icon={Location01Icon} size={16} className="text-secondary" /> Lagos, Nigeria</span>
             <span>🎟️ FREE for 2004 Ambassadors | ₦2,000 general</span>
           </div>
           <Button size="lg" className="bg-secondary hover:bg-secondary-dark text-primary font-bold mt-6">
             REGISTER FOR APRIL 4TH
           </Button>
         </div>
      </div>
    </section>
  );
};

 export default EventSection;
