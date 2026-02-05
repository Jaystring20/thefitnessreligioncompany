import PartnersBar from './PartnersBar';

const Footer = () => {
  return (
    <footer className="border-t border-border">
      {/* Partners Bar */}
      <PartnersBar />
      
      {/* Main Footer */}
      <div className="bg-primary relative overflow-hidden">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 gradient-mesh opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl">
                <span className="text-primary-foreground">20</span>
                <span className="text-secondary">0</span>
                <span className="text-secondary">4</span>
                <span className="text-primary-foreground ml-1">M</span>
                <span className="text-secondary">00</span>
                <span className="text-primary-foreground">VE</span>
              </span>
            </div>

            {/* Copyright & Credits */}
            <div className="text-center md:text-right space-y-1">
              <p className="text-sm text-primary-foreground/70">
                © {new Date().getFullYear()} 2004 M00VE by Fitness Religion. All rights reserved.
              </p>
              <p className="text-xs text-primary-foreground/50">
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
