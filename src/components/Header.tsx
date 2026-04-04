import { Moon, Sun, List, CaretDown, CaretUp, ShieldCheck, SignIn, SignOut, UserCircle } from '@phosphor-icons/react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-new.png';
import { useAdmin } from '@/hooks/useAdmin';
import { useAuth } from '@/hooks/useAuth';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type NavChild = { label: string; href: string };
type NavItem =
  | { label: string; href: string; dropdown?: false; live?: boolean; children?: never }
  | { label: string; dropdown: true; children: NavChild[]; href?: never; live?: never };

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Events',
    dropdown: true,
    children: [
      { label: 'Events Hub', href: '/events' },
      { label: '2004 M00VE Challenge', href: '/challenge' },
      { label: 'Brit Mini Marathon', href: '/events/brit-mini-marathon' },
      { label: '22K 4 GLORY Race', href: '/challenge#race' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Sponsors', href: '/sponsors' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Leaderboard', href: '/leaderboard', live: true },
  { label: 'Community', href: '/community' },
  { label: 'Contact', href: '/contact' },
];

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useAdmin();
  const { user, signOut } = useAuth();
  const isFitnessReligionPage = ['/', '/about', '/contact', '/gallery', '/community', '/auth', '/events'].includes(location.pathname) || location.pathname.startsWith('/community/') || location.pathname.startsWith('/events/');
  const logoSrc = isFitnessReligionPage ? fitnessReligionLogo : mooveLogo;
  const logoAlt = isFitnessReligionPage ? 'Fitness Religion Company' : '2004 M00VE Experience';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setEventsOpen(false);
  }, [location.pathname, location.hash]);

  const isEventsActive = navItems
    .find((i) => i.dropdown)
    ?.children?.some((c) => location.pathname === c.href);

  const alwaysSolid = location.pathname === '/auth';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled || alwaysSolid
          ? 'bg-primary/95 backdrop-blur-md shadow-lg border-b border-secondary/20'
          : 'bg-primary/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between ${isFitnessReligionPage ? 'h-20 md:h-20' : 'h-16 md:h-20'}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logoSrc}
              alt={logoAlt}
              className={`w-auto ${isFitnessReligionPage ? 'h-16 md:h-24' : 'h-10 md:h-14'}`}
              style={isFitnessReligionPage ? { mixBlendMode: 'screen' } : undefined}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              if (item.dropdown) {
                return (
                  <DropdownMenu key="events">
                    <DropdownMenuTrigger asChild>
                      <button
                        className={`text-sm font-medium transition-colors duration-200 flex items-center gap-1 outline-none ${
                          isEventsActive ? 'text-accent' : 'text-primary-foreground/80 hover:text-accent'
                        }`}
                      >
                        {item.label}
                        <CaretDown size={14} weight="bold" className="mt-px" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      sideOffset={12}
                      className="bg-primary border border-secondary/20 rounded-xl p-1.5 min-w-[200px] shadow-xl z-[100]"
                    >
                      {item.children.map((child) => (
                        <DropdownMenuItem key={child.href} asChild className="rounded-lg focus:bg-secondary/10 focus:text-accent cursor-pointer">
                          <Link
                            to={child.href}
                            className={`px-4 py-2.5 text-sm font-medium block w-full ${
                              location.pathname === child.href
                                ? 'text-accent'
                                : 'text-primary-foreground/80 hover:text-accent'
                            }`}
                          >
                            {child.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href!}
                  className={`text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                    isActive ? 'text-accent' : 'text-primary-foreground/80 hover:text-accent'
                  }`}
                >
                  {item.label}
                  {item.live && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                    </span>
                  )}
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                to="/admin"
                className={`p-1.5 rounded-full transition-colors duration-200 ${
                  location.pathname.startsWith('/admin') ? 'text-accent' : 'text-primary-foreground/40 hover:text-accent hover:bg-primary-foreground/10'
                }`}
                aria-label="Admin dashboard"
                title="Admin"
              >
                <ShieldCheck size={18} weight="duotone" />
              </Link>
            )}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden md:flex items-center gap-2 text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/10"
                  >
                    <UserCircle size={20} weight="duotone" />
                    <span className="text-sm font-medium max-w-[120px] truncate">
                      {user.user_metadata?.display_name || user.email?.split('@')[0]}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={12}
                  className="bg-primary border border-secondary/20 rounded-xl p-1.5 min-w-[160px] shadow-xl z-[100]"
                >
                  <DropdownMenuItem
                    onClick={async () => { await signOut(); navigate('/'); }}
                    className="rounded-lg focus:bg-secondary/10 focus:text-accent cursor-pointer px-4 py-2.5 text-sm font-medium text-primary-foreground/80 hover:text-accent flex items-center gap-2"
                  >
                    <SignOut size={16} weight="duotone" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                size="sm"
                variant="ghost"
                className="hidden md:flex text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/10 font-medium"
                asChild
              >
                <Link to="/auth">
                  <SignIn size={18} weight="duotone" />
                  Sign In
                </Link>
              </Button>
            )}

            <Button
              size="sm"
              className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent"
              asChild
            >
              <a href="https://www.mooveexperience.ng/register" target="_blank" rel="noopener noreferrer">Register Now</a>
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
                <nav className="flex flex-col gap-1 mt-6">
                  {navItems.map((item) => {
                    if (item.dropdown) {
                      return (
                        <div key="events-mobile">
                          <button
                            onClick={() => setEventsOpen((v) => !v)}
                            className={`w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center justify-between gap-2 ${
                              isEventsActive
                                ? 'text-accent bg-primary-foreground/5'
                                : 'text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5'
                            }`}
                          >
                            {item.label}
                            {eventsOpen ? (
                              <CaretUp size={14} weight="bold" />
                            ) : (
                              <CaretDown size={14} weight="bold" />
                            )}
                          </button>
                          {eventsOpen && (
                            <div className="flex flex-col gap-0.5 pl-4 mt-0.5">
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  to={child.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 block ${
                                    location.pathname === child.href
                                      ? 'text-accent bg-primary-foreground/5'
                                      : 'text-primary-foreground/60 hover:text-accent hover:bg-primary-foreground/5'
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href!}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 ${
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
                      </Link>
                    );
                  })}
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 ${
                          location.pathname.startsWith('/admin')
                            ? 'text-accent bg-primary-foreground/5'
                            : 'text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5'
                        }`}
                      >
                        <ShieldCheck size={18} weight="duotone" />
                        Admin
                      </Link>
                    )}
                    <div className="border-t border-secondary/20 mt-2 pt-2">
                      {user ? (
                        <button
                          onClick={async () => { setMobileMenuOpen(false); await signOut(); navigate('/'); }}
                          className="w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5"
                        >
                          <SignOut size={18} weight="duotone" />
                          Sign Out
                        </button>
                      ) : (
                        <Link
                          to="/auth"
                          onClick={() => setMobileMenuOpen(false)}
                          className="px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200 flex items-center gap-2 text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5"
                        >
                          <SignIn size={18} weight="duotone" />
                          Sign In
                        </Link>
                      )}
                    </div>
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
