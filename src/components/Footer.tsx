 import PartnersBar from './PartnersBar';
 
 const Footer = () => {
  return (
 <footer className="border-t border-border">
       {/* Partners Bar */}
       <PartnersBar />
       
       {/* Main Footer */}
       <div className="bg-card relative overflow-hidden cinematic-vignette">
         {/* Gradient Mesh */}
         <div className="absolute inset-0 gradient-mesh opacity-40"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo */}
           <div className="flex items-center gap-2">
             <span className="font-display text-xl">
               <span className="text-foreground">20</span>
               <span className="text-secondary">0</span>
               <span className="text-secondary">4</span>
               <span className="text-foreground ml-1">M</span>
               <span className="text-secondary">00</span>
               <span className="text-foreground">VE</span>
             </span>
          </div>

           {/* Copyright & Credits */}
           <div className="text-center md:text-right space-y-1">
             <p className="text-sm text-muted-foreground">
               © {new Date().getFullYear()} 2004 M00VE by Fitness Religion. All rights reserved.
             </p>
             <p className="text-xs text-muted-foreground/60">
               Strategy & Creative by <span className="text-secondary">Digital Creatives Hub</span>
             </p>
           </div>
        </div>
         </div>
       </div>
     </footer>
  );
};

export default Footer;
