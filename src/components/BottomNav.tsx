import { House, CalendarBlank, Users, Trophy, ClipboardText } from '@phosphor-icons/react';
import { Link, useLocation } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

const tabs = [
  { icon: House, label: 'Home', href: '/' },
  { icon: CalendarBlank, label: 'Events', href: '/events' },
  { icon: Users, label: 'Community', href: '/community' },
  { icon: Trophy, label: 'Board', href: '/leaderboard' },
  { icon: ClipboardText, label: 'Register', href: '/challenge#register' },
];

const BottomNav = () => {
  const isMobile = useIsMobile();
  const location = useLocation();

  if (!isMobile) return null;

  const currentPath = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-t border-secondary/20 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-14">
        {tabs.map(({ icon: Icon, label, href }) => {
          const isActive =
            href === '/'
              ? currentPath === '/'
              : currentPath.startsWith(href.split('#')[0]);

          return (
            <Link
              key={href}
              to={href}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors ${
                isActive
                  ? 'text-accent'
                  : 'text-primary-foreground/50 active:text-accent'
              }`}
            >
              <Icon size={20} weight={isActive ? 'fill' : 'duotone'} />
              <span className="text-[10px] font-medium leading-none">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
