import { Link } from 'react-router-dom';
import PartnersBar from './PartnersBar';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Leaderboard', href: '/leaderboard' },
  { label: 'Contact', href: '/contact' },
];

const Footer = () => {
  return (
    <footer className="border-t border-border">
      <PartnersBar />
      
      <div className="bg-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Logo */}
            <div className="flex items-center justify-center md:justify-start">
              <Link to="/">
                <img src={mooveLogo} alt="2004 MOOVE Experience" className="h-12 md:h-14 w-auto" />
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-4 justify-center">
              {footerLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Copyright */}
            <div className="text-center md:text-right space-y-1">
              <p className="text-sm text-primary-foreground/70">
                © {new Date().getFullYear()} 2004 M00VE Experience by Fitness Religion.
              </p>
              <p className="text-xs text-primary-foreground/50">
                Strategy & Creative by <span className="text-accent">Digital Creatives Hub</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
