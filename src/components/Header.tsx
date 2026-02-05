import { Moon, Sun, List, X } from '@phosphor-icons/react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'The Movement', href: '#solution' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Rewards', href: '#rewards' },
    { label: 'April 4th', href: '#event' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-primary/95 backdrop-blur-md shadow-lg border-b border-accent/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-display text-xl md:text-2xl tracking-tight">
              <span className="text-white">20</span>
              <span className="text-secondary">0</span>
              <span className="text-secondary">4</span>
              <span className="text-white ml-0.5">M</span>
              <span className="text-accent">00</span>
              <span className="text-white">VE</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button 
                key={item.href} 
                onClick={() => scrollToSection(item.href)} 
                className="text-sm font-medium text-white/80 hover:text-secondary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Join CTA */}
            <Button 
              size="sm" 
              className="hidden sm:flex bg-secondary hover:bg-secondary-dark text-secondary-foreground font-semibold border-2 border-secondary"
            >
              Join Now
            </Button>
            
            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme} 
              className="rounded-full text-white hover:text-accent hover:bg-white/10" 
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} weight="duotone" /> : <Sun size={20} weight="duotone" />}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden rounded-full text-white hover:text-secondary" 
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} weight="duotone" /> : <List size={20} weight="duotone" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-accent/20 animate-fade-in bg-primary">
            <div className="flex flex-col gap-2">
              {navItems.map(item => (
                <button 
                  key={item.href} 
                  onClick={() => scrollToSection(item.href)} 
                  className="text-left px-4 py-3 text-base font-medium text-white/80 hover:text-secondary hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button className="mx-4 mt-2 bg-secondary hover:bg-secondary-dark text-secondary-foreground font-semibold border-2 border-secondary">
                Join Now
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
