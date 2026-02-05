 import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.jpg';
 import qshelterLogo from '@/assets/logos/qshelter-logo.png';
 import estateLogo from '@/assets/logos/2004-estate-logo.jpg';
 import dchLogo from '@/assets/logos/dch-logo.png';
 
 const partners = [
   {
     name: 'Fitness Religion',
     logo: fitnessReligionLogo,
     role: 'The Engine',
   },
   {
     name: 'QShelter',
     logo: qshelterLogo,
     role: 'The Anchor',
   },
   {
     name: '2004 Estate',
     logo: estateLogo,
     role: 'The Vision',
   },
   {
     name: 'Digital Creatives Hub',
     logo: dchLogo,
     role: 'The Strategy',
   },
 ];
 
 const PartnersBar = () => {
   return (
     <div className="w-full bg-primary py-6">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col items-center gap-6">
           {/* Powered By Label */}
           <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/60 font-medium">
             Powered By
           </p>
           
           {/* Logo Strip */}
           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
             {partners.map((partner) => (
               <div
                 key={partner.name}
                 className="group flex flex-col items-center gap-2"
               >
                 <div className="h-10 md:h-12 flex items-center">
                   <img
                     src={partner.logo}
                     alt={partner.name}
                     className="h-full w-auto object-contain partner-logo max-w-[100px] md:max-w-[120px]"
                   />
                 </div>
                 <span className="text-[10px] uppercase tracking-wider text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   {partner.role}
                 </span>
               </div>
             ))}
           </div>
         </div>
       </div>
     </div>
   );
 };
 
 export default PartnersBar;