import { Link, useLocation } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import PartnersBar from './PartnersBar';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-new.png';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Fitness Religion', href: '/about' },
  { label: 'The Challenge', href: '/challenge' },
  { label: 'About the M00VE', href: '/about-moove' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Leaderboard', href: '/leaderboard' },
  { label: 'Community Hub', href: '/community' },
  { label: 'Contact', href: '/contact' },
];

const Footer = () => {
  const location = useLocation();
  const isFitnessReligionPage = ['/', '/about', '/contact', '/gallery', '/community', '/auth'].includes(location.pathname) || location.pathname.startsWith('/community/');
  const logoSrc = isFitnessReligionPage ? fitnessReligionLogo : mooveLogo;
  const logoAlt = isFitnessReligionPage ? 'Fitness Religion Company' : '2004 M00VE Experience';

  return (
    <footer className="border-t border-border pb-16 md:pb-0">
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
                  style={isFitnessReligionPage ? { mixBlendMode: 'multiply' } : undefined}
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
                  <div className="flex gap-4 justify-center md:justify-start mt-3">
                    <a href="https://www.instagram.com/fitnessreligionng?igsh=dzZreW0zN2U4cW92&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-accent transition-colors">
                      <Instagram size={20} />
                    </a>
                    <a href="https://web.facebook.com/profile.php?id=61588534437957" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-accent transition-colors">
                      <Facebook size={20} />
                    </a>
                    <a href="https://www.tiktok.com/@fitnessreligionng?_r=1&_t=ZS-946uSfK2a1p" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-accent transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-xs text-primary-foreground/50">
              © {new Date().getFullYear()} {isFitnessReligionPage ? 'Fitness Religion Company. All rights reserved.' : '2004 M00VE Experience by Fitness Religion.'}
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
