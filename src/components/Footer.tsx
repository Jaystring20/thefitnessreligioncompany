import PartnersBar from './PartnersBar';

const Footer = () => {
  return (
    <footer className="border-t border-border">
      {/* Partners Bar */}
      <PartnersBar />
      
      {/* Main Footer */}
      <div className="bg-secondary relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl">
                <span className="text-white">20</span>
                <span className="text-primary">0</span>
                <span className="text-primary">4</span>
                <span className="text-white ml-1">M</span>
                <span className="text-primary">00</span>
                <span className="text-white">VE</span>
              </span>
            </div>

            {/* Copyright & Credits */}
            <div className="text-center md:text-right space-y-1">
              <p className="text-sm text-white/70">
                © {new Date().getFullYear()} 2004 M00VE by Fitness Religion. All rights reserved.
              </p>
              <p className="text-xs text-white/50">
                Strategy & Creative by <span className="text-primary">Digital Creatives Hub</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
