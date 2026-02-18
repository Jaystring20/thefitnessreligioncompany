import { Moon, Sun, List } from '@phosphor-icons/react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.png';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const logoSrc = isHomePage ? fitnessReligionLogo : mooveLogo;
  const logoAlt = isHomePage ? 'Fitness Religion Company' : '2004 M00VE Experience';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close sheet on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'The Challenge', href: '/challenge' },
    { label: 'About', href: '/about' },
    { label: 'Sponsors', href: '/sponsors' },
    { label: 'Leaderboard', href: '/leaderboard', live: true },
    { label: 'Contact', href: '/contact' },
  ];

  const NavItem = ({ item, mobile = false }: { item: typeof navItems[0]; mobile?: boolean }) => {
    const isHash = item.href.includes('#');
    const isActive = !isHash && location.pathname === item.href;
    const El = isHash ? 'a' : Link;
    const linkProps = isHash ? { href: item.href } : { to: item.href };

    return (
      <El
        {...(linkProps as any)}
        onClick={() => mobile && setMobileMenuOpen(false)}
        className={mobile
          ? `text-left px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 ${
              isActive
                ? 'text-accent bg-primary-foreground/5'
                : 'text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5'
            }`
          : `text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
              isActive
                ? 'text-accent'
                : 'text-primary-foreground/80 hover:text-accent'
            }`
        }
      >
        {item.label}
        {item.live && (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
        )}
      </El>
    );
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled 
          ? 'bg-primary/95 backdrop-blur-md shadow-lg border-b border-secondary/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between ${isHomePage ? 'h-20 md:h-20' : 'h-16 md:h-20'}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logoSrc} alt={logoAlt} className={isHomePage ? "h-16 md:h-24 w-auto" : "h-10 md:h-14 w-auto"} style={isHomePage ? { mixBlendMode: 'screen' } : undefined} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <NavItem key={item.href} item={item} />
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <Button 
              size="sm" 
              className="hidden sm:flex bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent"
              asChild
            >
              <a href="/challenge#register">Register Now</a>
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme} 
              className="rounded-full text-primary-foreground hover:text-accent hover:bg-primary-foreground/10" 
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} weight="duotone" /> : <Sun size={20} weight="duotone" />}
            </Button>

            {/* Mobile Menu Sheet */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="md:hidden rounded-full text-primary-foreground hover:text-accent" 
                  aria-label="Toggle menu"
                >
                  <List size={20} weight="duotone" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-primary border-secondary/20 w-72">
                <SheetHeader>
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2 mt-6">
                  {navItems.map(item => (
                    <NavItem key={item.href} item={item} mobile />
                  ))}
                  <Button className="mt-4 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent" asChild>
                    <a href="/challenge#register" onClick={() => setMobileMenuOpen(false)}>Register Now</a>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
