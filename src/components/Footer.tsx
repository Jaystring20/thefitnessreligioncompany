import { Link, useLocation } from 'react-router-dom';
import PartnersBar from './PartnersBar';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Fitness Religion', href: '/about' },
  { label: 'The Challenge', href: '/challenge' },
  { label: 'About the M00VE', href: '/about-moove' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Leaderboard', href: '/leaderboard' },
  { label: 'Contact', href: '/contact' },
];

const Footer = () => {
  const location = useLocation();
  const isFitnessReligionPage = ['/', '/about', '/contact'].includes(location.pathname);
  const logoSrc = isFitnessReligionPage ? fitnessReligionLogo : mooveLogo;
  const logoAlt = isFitnessReligionPage ? 'Fitness Religion Company' : '2004 M00VE Experience';

  return (
    <footer className="border-t border-border">
      <PartnersBar />

      <div className="bg-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center md:text-left">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link to="/">
                <img
                  src={logoSrc}
                  alt={logoAlt}
                  className="h-12 md:h-14 w-auto mx-auto md:mx-0"
                  style={isFitnessReligionPage ? { mixBlendMode: 'screen' } : undefined}
                />
              </Link>
              <p className="text-sm text-primary-foreground/60 leading-relaxed max-w-xs mx-auto md:mx-0">
                A movement built to inspire thousands. One challenge. One community. One legacy.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-4">
              <h4 className="font-display text-sm uppercase tracking-[0.2em] text-secondary">
                Quick Links
              </h4>
              <nav className="flex flex-col gap-2">
                {quickLinks.map(link => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Get Involved + Connect Column */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-display text-sm uppercase tracking-[0.2em] text-secondary">
                  Get Involved
                </h4>
                <nav className="flex flex-col gap-2">
                  <a href="/#register" className="text-sm text-accent hover:text-accent/80 transition-colors font-medium">
                    Register Now
                  </a>
                  <Link to="/leaderboard" className="text-sm text-accent hover:text-accent/80 transition-colors font-medium">
                    View Leaderboard
                  </Link>
                </nav>
              </div>

              <div className="space-y-3">
                <h4 className="font-display text-sm uppercase tracking-[0.2em] text-secondary">
                  Connect
                </h4>
                <div className="space-y-1">
                  <a
                    href="mailto:info@thefitnessreligioncompany.com.ng"
                    className="text-sm text-primary-foreground/60 hover:text-accent transition-colors block"
                  >
                    info@thefitnessreligioncompany.com.ng
                  </a>
                  <p className="text-sm text-primary-foreground/40">
                    Novare Lekki Mall, Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-xs text-primary-foreground/50">
              © {new Date().getFullYear()} 2004 M00VE Experience by Fitness Religion.
            </p>
            <p className="text-xs text-primary-foreground/40">
              Strategy & Creative by <span className="text-accent">Digital Creatives Hub</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
