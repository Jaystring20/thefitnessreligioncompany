import { Moon, Sun, List, X } from '@phosphor-icons/react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Sponsors', href: '/sponsors' },
    { label: 'Leaderboard', href: '/leaderboard', live: true },
    { label: 'Register', href: '/#register' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled 
          ? 'bg-primary/95 backdrop-blur-md shadow-lg border-b border-secondary/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={mooveLogo} alt="2004 MOOVE Experience" className="h-10 md:h-14 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => {
              const isHash = item.href.includes('#');
              const isActive = !isHash && location.pathname === item.href;
              const El = isHash ? 'a' : Link;
              const linkProps = isHash ? { href: item.href } : { to: item.href };
              return (
                <El
                  key={item.href}
                  {...(linkProps as any)}
                  className={`text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-accent'
                      : 'text-primary-foreground/80 hover:text-accent'
                  }`}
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
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <Button 
              size="sm" 
              className="hidden sm:flex bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent"
              asChild
            >
              <a href="/#register">Register Now</a>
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

            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden rounded-full text-primary-foreground hover:text-accent" 
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} weight="duotone" /> : <List size={20} weight="duotone" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-secondary/20 animate-fade-in bg-primary">
            <div className="flex flex-col gap-2">
              {navItems.map(item => {
                const isHash = item.href.includes('#');
                const isActive = !isHash && location.pathname === item.href;
                const El = isHash ? 'a' : Link;
                const linkProps = isHash ? { href: item.href } : { to: item.href };
                return (
                  <El
                    key={item.href}
                    {...(linkProps as any)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-left px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 ${
                      isActive
                        ? 'text-accent bg-primary-foreground/5'
                        : 'text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5'
                    }`}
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
              })}
              <Button className="mx-4 mt-2 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent" asChild>
                <a href="/#register">Register Now</a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
