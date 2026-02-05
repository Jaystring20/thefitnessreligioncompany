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
    <section id="event" className="relative overflow-hidden bg-background cinematic-vignette">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-50"></div>
      <div className="surreal-orb surreal-orb-lime w-[600px] h-[600px] -top-64 -left-64 opacity-40"></div>
      <div className="surreal-orb surreal-orb-coral w-[500px] h-[500px] bottom-0 -right-48 opacity-35"></div>
      
      <div className="section-container relative z-10">
        {/* Event Header */}
        <div className="section-header max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 glass-intense rounded-full px-5 py-3 mb-8 animate-fade-in neon-highlight">
            <HugeiconsIcon icon={Calendar01Icon} size={20} className="text-secondary" />
            <span className="text-lg font-bold text-foreground">APRIL 4TH, 2026</span>
            <span className="text-muted-foreground">•</span>
            <HugeiconsIcon icon={Location01Icon} size={20} className="text-secondary" />
            <span className="text-lg font-bold text-foreground">LAGOS, NIGERIA</span>
          </div>
          
          <h2 className="mb-4 animate-slide-up">
            The <span className="text-secondary text-glow">2004 M00VE</span> Experience
          </h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
            After 30 days of discipline, we celebrate like only Nigerians can. <span className="font-bold text-foreground">10,000+ strong.</span>
          </p>
        </div>

        {/* Event Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="surreal-card rounded-xl p-6 text-center animate-slide-up depth-card"
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mx-auto mb-4 surreal-glow">
                <HugeiconsIcon icon={feature.icon as IconSvgElement} size={28} className="text-secondary" />
              </div>
              <h4 className="font-display text-lg mb-2 text-foreground">{feature.title}</h4>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Event CTA */}
        <div className="text-center space-y-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="glass-intense rounded-full px-4 py-2 flex items-center gap-2">
              <span className="text-secondary">🎟️</span>
              <span className="text-foreground font-semibold">FREE for 2004 Ambassadors</span>
            </div>
            <div className="glass-intense rounded-full px-4 py-2 flex items-center gap-2">
              <span>💰</span>
              <span className="text-foreground font-semibold">₦2,000 general admission</span>
            </div>
          </div>
          
          <Button 
            size="lg" 
            className="urgency-pulse bg-secondary hover:bg-secondary-dark text-primary font-black group text-lg px-10 py-7 rounded-xl"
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
