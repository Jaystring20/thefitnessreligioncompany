const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
             © {new Date().getFullYear()} 2004 M00VE by Fitness Religion. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
