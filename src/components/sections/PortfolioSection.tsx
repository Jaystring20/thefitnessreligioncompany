 import { Calendar, MapPin, Trophy, Music, Dumbbell, Medal } from 'lucide-react';
 import { Button } from '@/components/ui/button';

 const EventSection = () => {
   const features = [
    {
       icon: Trophy,
       title: "20K 4 GLORY MARATHON",
       description: "Run it. Jog it. Walk it. Finish it. For glory, endurance, and prizes."
    },
    {
       icon: Dumbbell,
       title: "HYDROX 2004SECS BOOTCAMP",
       description: "Elite 25-person rotations every 33 minutes. E go hot. E go sweet."
    },
    {
       icon: Music,
       title: "THE VIBE VILLAGE",
       description: "Food, smoothies, music, TikTok challenges, and masterclasses."
    },
    {
       icon: Medal,
       title: "REDEMPTION PAVILION",
       description: "Exchange your digital certificate for your physical Ambassador lanyard."
    }
  ];

  return (
     <section id="event" className="relative overflow-hidden bg-primary text-primary-foreground">
       {/* Background */}
       <div className="absolute inset-0 blueprint-grid opacity-20"></div>
      
      <div className="section-container relative z-10">
         <div className="section-header max-w-3xl mx-auto text-center">
           <div className="inline-flex items-center gap-2 bg-secondary text-primary rounded-full px-4 py-2 mb-6 animate-fade-in">
             <Calendar className="w-4 h-4" />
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
               className="bg-primary-light/20 backdrop-blur rounded-xl p-6 text-center animate-slide-up hover:-translate-y-1 transition-transform"
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
               <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                 <feature.icon className="w-6 h-6 text-secondary" />
              </div>
               <h4 className="font-display text-lg mb-2">{feature.title}</h4>
               <p className="text-primary-foreground/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

         {/* Event Details */}
         <div className="text-center space-y-4">
           <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/80">
             <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" /> Lagos, Nigeria</span>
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
