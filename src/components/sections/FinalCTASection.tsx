import { Button } from '@/components/ui/button';
 import { HugeiconsIcon } from '@hugeicons/react';
 import { ArrowRight02Icon } from '@hugeicons/core-free-icons';

const FinalCTASection = () => {
  return (
    <section className="relative overflow-hidden cinematic-vignette">
      {/* Background */}
       <div className="absolute inset-0 bg-secondary"></div>
       <div className="absolute inset-0 gradient-mesh opacity-20"></div>
       <div className="surreal-orb surreal-orb-navy w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
      
      <div className="section-container relative">
         <div className="max-w-4xl mx-auto text-center space-y-8 text-primary">
           {/* Big Number */}
           <p className="font-display text-8xl md:text-9xl text-glow">2004</p>

           <h2 className="text-primary normal-case">Your Legacy Starts With 2004. But It Doesn't End There.</h2>
          
           <p className="text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed">
             Join 10,000+ Nigerians building discipline, community, and resilience—one step, one second, one rep at a time. The challenge starts now. Will you move?
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button 
              size="lg" 
               className="bg-primary text-secondary hover:bg-primary-dark shadow-xl group font-bold text-lg px-8 py-6"
            >
               JOIN THE #2004M00VE NOW
               <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

           {/* Proverb */}
           <div className="pt-8 text-primary/70 text-sm">
             <p className="italic">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
