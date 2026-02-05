import { HugeiconsIcon } from '@hugeicons/react';
import { Calendar01Icon, Location01Icon, AwardIcon, MusicNote01Icon, Dumbbell01Icon, Medal02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons';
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
    <section id="event" className="relative overflow-hidden bg-secondary cinematic-vignette">
      {/* Teal Background */}
      <div className="surreal-orb surreal-orb-lime w-[500px] h-[500px] -top-48 -left-48 opacity-20"></div>
      <div className="surreal-orb surreal-orb-coral w-[400px] h-[400px] bottom-0 -right-48 opacity-15"></div>
      
      <div className="section-container relative z-10">
        {/* Event Header */}
        <div className="section-header max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 bg-primary rounded-full px-5 py-3 mb-8 animate-fade-in">
            <HugeiconsIcon icon={Calendar01Icon} size={20} className="text-primary-foreground" />
            <span className="text-lg font-bold text-primary-foreground">APRIL 4TH, 2026</span>
            <span className="text-primary-foreground/60">•</span>
            <HugeiconsIcon icon={Location01Icon} size={20} className="text-primary-foreground" />
            <span className="text-lg font-bold text-primary-foreground">LAGOS, NIGERIA</span>
          </div>
          
          <h2 className="mb-4 animate-slide-up text-white">
            The <span className="text-primary">2004 M00VE</span> Experience
          </h2>
          <p className="text-lg text-white/70 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            After 30 days of discipline, we celebrate like only Nigerians can. <span className="font-bold text-white">10,000+ strong.</span>
          </p>
        </div>

        {/* Event Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center animate-slide-up border-2 border-primary/20 hover:border-primary transition-all duration-300"
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
                <HugeiconsIcon icon={feature.icon as IconSvgElement} size={28} className="text-primary-foreground" />
              </div>
              <h4 className="font-display text-lg mb-2 text-white">{feature.title}</h4>
              <p className="text-white/60 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Event CTA */}
        <div className="text-center space-y-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-primary rounded-full px-4 py-2 flex items-center gap-2">
              <span>🎟️</span>
              <span className="text-primary-foreground font-semibold">FREE for 2004 Ambassadors</span>
            </div>
            <div className="bg-white/10 rounded-full px-4 py-2 flex items-center gap-2 border border-white/20">
              <span>💰</span>
              <span className="text-white font-semibold">₦2,000 general admission</span>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary-dark text-primary-foreground font-black group text-lg px-10 py-7 rounded-xl border-2 border-primary"
          >
            <span className="flex items-center gap-2">
              🎟️ REGISTER FOR APRIL 4TH
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
