 import { HugeiconsIcon } from '@hugeicons/react';
 import { Dumbbell01Icon, Home01Icon, Idea01Icon, LinkSquare01Icon } from '@hugeicons/core-free-icons';
 import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.jpg';
 import qshelterLogo from '@/assets/logos/qshelter-logo.png';
 import estateLogo from '@/assets/logos/2004-estate-logo.jpg';
 import dchLogo from '@/assets/logos/dch-logo.png';
 
 const ecosystemPillars = [
   {
     title: 'The Engine',
     name: 'Fitness Religion',
     logo: fitnessReligionLogo,
     icon: Dumbbell01Icon,
     description: 'Culture, UGC, and Grassroots Growth. The movement that drives daily engagement.',
     color: 'text-secondary',
     bgColor: 'bg-secondary/10',
   },
   {
     title: 'The Anchor',
     name: 'QShelter + 2004 Estate',
     logo: qshelterLogo,
     secondaryLogo: estateLogo,
     icon: Home01Icon,
     description: 'Wealth Narrative & Legacy Building. Where fitness meets real estate.',
     color: 'text-accent-energy',
     bgColor: 'bg-accent-energy/10',
   },
   {
     title: 'The Strategy',
     name: 'Digital Creatives Hub',
     logo: dchLogo,
     icon: Idea01Icon,
     description: 'Advocacy, Alignment & Systems. The creative force behind the vision.',
     color: 'text-primary',
     bgColor: 'bg-primary/10',
   },
 ];
 
 const EcosystemSection = () => {
   return (
     <section className="relative py-20 md:py-28 overflow-hidden">
       {/* Blueprint Background */}
       <div className="absolute inset-0 blueprint-grid-dense opacity-50"></div>
       
       {/* Decorative Elements */}
       <div className="geometric-accent-lime w-32 h-32 top-20 -left-16 rotate-12"></div>
       <div className="geometric-accent-coral w-24 h-24 bottom-32 -right-12 -rotate-6"></div>
       
       <div className="section-container relative z-10">
         {/* Section Header */}
         <div className="text-center mb-16">
           <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-4 py-2 mb-6">
             <HugeiconsIcon icon={LinkSquare01Icon} size={18} className="text-secondary" />
             <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">The 2004 Ecosystem</span>
           </div>
           <h2 className="mb-4">
             <span className="text-foreground">The Tripod That</span>
             <br />
             <span className="text-secondary">Powers The Movement</span>
           </h2>
           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
             Three pillars working in harmony to transform fitness into legacy wealth.
           </p>
         </div>
         
         {/* Tripod Diagram */}
         <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
           {ecosystemPillars.map((pillar, index) => (
             <div
               key={pillar.title}
               className="blueprint-frame glass-light-card dark:glass-dark-card rounded-2xl p-8 text-center card-hover"
             >
               {/* Icon */}
               <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${pillar.bgColor} mb-6`}>
                 <HugeiconsIcon icon={pillar.icon} size={32} className={pillar.color} />
               </div>
               
               {/* Title */}
               <p className={`text-xs uppercase tracking-[0.2em] ${pillar.color} font-semibold mb-2`}>
                 {pillar.title}
               </p>
               
               {/* Name */}
               <h4 className="text-xl font-display text-foreground mb-4">{pillar.name}</h4>
               
               {/* Logo(s) */}
               <div className="flex justify-center items-center gap-3 mb-6 h-12">
                 <img
                   src={pillar.logo}
                   alt={pillar.name}
                   className="h-10 w-auto object-contain partner-logo"
                 />
                 {pillar.secondaryLogo && (
                   <img
                     src={pillar.secondaryLogo}
                     alt="2004 Estate"
                     className="h-10 w-auto object-contain partner-logo"
                   />
                 )}
               </div>
               
               {/* Description */}
               <p className="text-sm text-muted-foreground leading-relaxed">
                 {pillar.description}
               </p>
               
               {/* Connection Line (visual only) */}
               {index < ecosystemPillars.length - 1 && (
                 <div className="hidden md:block absolute -right-4 top-1/2 w-8 h-px bg-border"></div>
               )}
             </div>
           ))}
         </div>
         
         {/* Central Connection Text */}
         <div className="mt-12 text-center">
           <div className="inline-flex items-center gap-4 bg-primary text-primary-foreground rounded-full px-8 py-4">
             <span className="font-display text-lg">2004 M00VE</span>
             <span className="text-primary-foreground/60">→</span>
             <span className="text-sm">The Movement That Connects It All</span>
           </div>
         </div>
       </div>
     </section>
   );
 };
 
 export default EcosystemSection;