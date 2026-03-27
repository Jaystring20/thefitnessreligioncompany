import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight02Icon,
  ArrowLeft02Icon,
  SmartPhone01Icon,
  UserAdd01Icon,
  Tick02Icon,
  FlashIcon,
  Link01Icon,
} from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

interface OnboardingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CHALLENGE_CODE = 'J5WOPZ';
const CHALLENGE_LINK = 'https://link.stridekick.com/join?groupCode=J5WOPZ';

const slides = [
  {
    id: 'cover',
    badge: 'ONBOARDING',
    title: 'Your Challenge Is All Set! 🚶‍♂️🔥',
    description:
      'Ready to move, sweat, and track your 2,004 steps daily for 21 days? Here\'s how to get started.',
    icon: FlashIcon,
    accent: 'accent' as const,
  },
  {
    id: 'download',
    badge: 'STEP 1',
    title: 'Download the App',
    description:
      'Download the Stridekick app on your mobile device to start tracking your steps.',
    icon: SmartPhone01Icon,
    accent: 'secondary' as const,
    extra: 'app-links',
  },
  {
    id: 'account',
    badge: 'STEP 2',
    title: 'Create Your Account',
    description:
      'Sign up and connect your device to start tracking your steps. This helps the app record your daily progress during the 30-day challenge.',
    icon: UserAdd01Icon,
    accent: 'accent' as const,
    extra: 'device-info',
  },
  {
    id: 'join',
    badge: 'STEP 3',
    title: 'Join the Challenge',
    description: 'Open the Stridekick app and join using the link or challenge code below.',
    icon: Link01Icon,
    accent: 'secondary' as const,
    extra: 'challenge-code',
  },
  {
    id: 'done',
    badge: "YOU'RE IN! 🎉",
    title: 'Start Walking. Stay Consistent.',
    description:
      'March 22 – April 20. 30 days. 2,004 steps daily. Track your steps, climb the leaderboard, and let\'s hit those #2004StepsDaily together.',
    icon: Tick02Icon,
    accent: 'accent' as const,
  },
];

const OnboardingDialog = ({ open, onOpenChange }: OnboardingDialogProps) => {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  const isLast = current === slides.length - 1;
  const isFirst = current === 0;
  const isAccent = slide.accent === 'accent';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CHALLENGE_CODE);
    } catch {
      /* fallback — select text */
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 gap-0 bg-primary border-secondary/20 overflow-hidden rounded-2xl">
        <DialogTitle className="sr-only">Challenge Onboarding</DialogTitle>

        {/* Progress bar */}
        <div className="flex gap-1.5 px-6 pt-6">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                i <= current
                  ? i === current
                    ? isAccent ? 'bg-accent' : 'bg-secondary'
                    : 'bg-primary-foreground/20'
                  : 'bg-primary-foreground/10'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="px-6 pt-8 pb-6 text-center space-y-5 min-h-[340px] flex flex-col justify-center">
          {/* Badge */}
          <div className="flex justify-center">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs tracking-widest uppercase ${
                isAccent
                  ? 'bg-accent/15 text-accent border border-accent/30'
                  : 'bg-secondary/15 text-secondary border border-secondary/30'
              }`}
            >
              <HugeiconsIcon icon={slide.icon} size={16} />
              <span>{slide.badge}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display text-2xl md:text-3xl text-primary-foreground tracking-tight leading-tight">
            {slide.title}
          </h3>

          {/* Description */}
          <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-sm mx-auto">
            {slide.description}
          </p>

          {/* Extra content per slide */}
          {slide.extra === 'app-links' && (
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="https://apps.apple.com/us/app/stridekick-activity-challenges/id1484402218"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground text-sm font-semibold hover:bg-primary-foreground/15 transition-colors"
              >
                📱 iOS (Apple)
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.stridekick.Stridekick"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground text-sm font-semibold hover:bg-primary-foreground/15 transition-colors"
              >
                📱 Android
              </a>
            </div>
          )}

          {slide.extra === 'device-info' && (
            <div className="grid grid-cols-2 gap-3 pt-2 max-w-xs mx-auto">
              <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-4 text-left">
                <p className="text-xs font-bold text-accent mb-2">🍎 Apple Users</p>
                <ul className="text-xs text-primary-foreground/50 space-y-1">
                  <li>• Apple Watch</li>
                  <li>• Apple Health</li>
                </ul>
              </div>
              <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-4 text-left">
                <p className="text-xs font-bold text-secondary mb-2">🤖 Android Users</p>
                <ul className="text-xs text-primary-foreground/50 space-y-1">
                  <li>• Smartphone</li>
                  <li>• Fitbit App</li>
                  <li>• Health Connect</li>
                </ul>
              </div>
            </div>
          )}

          {slide.extra === 'challenge-code' && (
            <div className="space-y-3 pt-2">
              <a
                href={CHALLENGE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-accent-foreground font-bold text-sm hover:bg-accent/90 transition-colors"
              >
                <HugeiconsIcon icon={Link01Icon} size={16} />
                Open Challenge Link
              </a>
              <div className="flex items-center gap-2 justify-center">
                <span className="text-primary-foreground/40 text-xs">OR use code:</span>
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-lg bg-secondary/20 border border-secondary/30 text-secondary font-mono font-bold text-lg tracking-widest hover:bg-secondary/30 transition-colors cursor-pointer"
                >
                  {CHALLENGE_CODE}
                </button>
              </div>
              <p className="text-primary-foreground/30 text-xs">Tap the code to copy</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-6 pb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrent(c => c - 1)}
            disabled={isFirst}
            className="text-primary-foreground/50 hover:text-primary-foreground"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={18} className="mr-1" />
            Back
          </Button>

          {isLast ? (
            <Button
              size="sm"
              onClick={() => { setCurrent(0); onOpenChange(false); }}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-6 rounded-xl"
            >
              LET'S M00VE! 🔥
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => setCurrent(c => c + 1)}
              className={`font-bold px-6 rounded-xl ${
                isAccent
                  ? 'bg-accent hover:bg-accent/90 text-accent-foreground'
                  : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
              }`}
            >
              Next
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="ml-1" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OnboardingDialog;
