 import { HugeiconsIcon } from '@hugeicons/react';
 import { ArrowRight02Icon, FlashIcon, BodyPartMuscleIcon, Timer02Icon, Dumbbell01Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated Background Orbs */}
       <div className="surreal-orb surreal-orb-lime w-[600px] h-[600px] -top-32 -left-48 animate-float opacity-70"></div>
       <div className="surreal-orb surreal-orb-coral w-[500px] h-[500px] top-1/2 -right-40 animate-float-delayed opacity-60"></div>
       <div className="surreal-orb surreal-orb-navy w-[400px] h-[400px] bottom-0 left-1/3 animate-pulse-glow opacity-50"></div>
      
       {/* Gradient Mesh Background */}
       <div className="absolute inset-0 gradient-mesh"></div>
       <div className="absolute inset-0 cinematic-vignette"></div>
      
      <div className="section-container relative z-10">
         <div className="max-w-5xl mx-auto text-center">
          {/* Content */}
           <div className="space-y-8">
            {/* Badge */}
             <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-4 py-2 animate-fade-in">
                <HugeiconsIcon icon={FlashIcon} size={16} />
               <span className="text-sm font-semibold tracking-wide">THE 2004 M00VE EXPERIENCE</span>
            </div>
            
            <div className="space-y-6 animate-slide-up">
               <h1 className="leading-[1.05]">
                 <span className="text-foreground">A Strong Body Is The Foundation Of</span>
                 <br />
                 <span className="text-secondary">Every Legacy You'll Ever Build</span>
              </h1>
               <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                 What if the gap between who you are today and who you're meant to become isn't about doing more—but about doing <span className="font-bold text-foreground">2004</span>? Not 10,000 steps. Not two hours at the gym. Just <span className="font-bold text-secondary">2004 steps, seconds, or reps</span>. Every single day.
              </p>
            </div>

             {/* 2004 Principle Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
               <div className="surreal-card rounded-xl p-5 text-center animate-slide-up depth-card" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
                  <HugeiconsIcon icon={BodyPartMuscleIcon} size={32} className="text-secondary mx-auto mb-2" />
                 <p className="font-display text-2xl text-foreground">2004 STEPS</p>
                 <p className="text-sm text-muted-foreground">For walkers & runners</p>
               </div>
               <div className="surreal-card rounded-xl p-5 text-center animate-slide-up depth-card" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                  <HugeiconsIcon icon={Timer02Icon} size={32} className="text-secondary mx-auto mb-2" />
                 <p className="font-display text-2xl text-foreground">2004 SECONDS</p>
                 <p className="text-sm text-muted-foreground">For home workouts</p>
               </div>
               <div className="surreal-card rounded-xl p-5 text-center animate-slide-up depth-card" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
                  <HugeiconsIcon icon={Dumbbell01Icon} size={32} className="text-secondary mx-auto mb-2" />
                 <p className="font-display text-2xl text-foreground">2004 REPS</p>
                 <p className="text-sm text-muted-foreground">For gym enthusiasts</p>
               </div>
             </div>
 
             {/* Supporting Benefits */}
             <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
               <span className="flex items-center gap-2"><span className="w-2 h-2 bg-secondary rounded-full"></span>Completely free to join</span>
               <span className="flex items-center gap-2"><span className="w-2 h-2 bg-secondary rounded-full"></span>No gym required</span>
               <span className="flex items-center gap-2"><span className="w-2 h-2 bg-secondary rounded-full"></span>Join 10,000+ Nigerians</span>
             </div>

            {/* CTAs */}
             <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
               <Button size="lg" className="bg-secondary hover:bg-secondary-dark text-primary font-bold group relative overflow-hidden text-lg px-8 py-6">
                <span className="relative z-10 flex items-center">
                   JOIN THE #2004M00VE NOW
                   <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
               <Button size="lg" variant="outline" className="border-2 border-foreground/20 hover:border-secondary hover:text-secondary transition-all duration-300 text-lg px-8 py-6">
                 Watch Success Stories
              </Button>
            </div>

             {/* Cultural Anchor */}
             <div className="pt-6 animate-fade-in" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
               <p className="text-sm italic text-muted-foreground">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
               <p className="text-xs text-muted-foreground mt-1">Yoruba Proverb</p>
            </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
