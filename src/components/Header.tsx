 import { Moon, Sun, List, X } from '@phosphor-icons/react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
const Header = () => {
  const {
    theme,
    toggleTheme
  } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = [{
    label: 'Home',
    href: '#home'
  }, {
     label: 'How It Works',
    href: '#how-it-works'
  }, {
     label: 'Rewards',
     href: '#rewards'
  }, {
     label: 'Event',
     href: '#event'
  }, {
    label: 'Testimonials',
    href: '#testimonials'
  }, {
    label: 'FAQ',
    href: '#faq'
  }];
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
  return <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
           <div className="flex items-center gap-2">
             <span className="font-display text-2xl tracking-tight">
               <span className="text-foreground">20</span>
               <span className="text-secondary">0</span>
               <span className="text-secondary">4</span>
               <span className="text-foreground ml-1">M</span>
               <span className="text-secondary">00</span>
               <span className="text-foreground">VE</span>
             </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => <button key={item.href} onClick={() => scrollToSection(item.href)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {item.label}
              </button>)}
          </nav>

          {/* Right Side Actions */}
           <div className="flex items-center gap-3">
             {/* Join CTA */}
             <Button size="sm" className="hidden sm:flex bg-secondary hover:bg-secondary-dark text-primary font-semibold">
               Join Now
             </Button>
             
            {/* Theme Toggle */}
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full" aria-label="Toggle theme">
               {theme === 'light' ? <Moon size={20} weight="duotone" /> : <Sun size={20} weight="duotone" />}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden rounded-full" aria-label="Toggle menu">
               {mobileMenuOpen ? <X size={20} weight="duotone" /> : <List size={20} weight="duotone" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && <nav className="md:hidden py-4 border-t border-border/40 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navItems.map(item => <button key={item.href} onClick={() => scrollToSection(item.href)} className="text-left px-4 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                  {item.label}
                </button>)}
               <Button className="mx-4 mt-2 bg-secondary hover:bg-secondary-dark text-primary font-semibold">
                 Join Now
               </Button>
            </div>
          </nav>}
      </div>
    </header>;
};
export default Header;