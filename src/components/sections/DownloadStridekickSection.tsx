import { HugeiconsIcon } from '@hugeicons/react';
import { SmartPhone01Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { useSiteContent } from '@/hooks/useSiteContent';

const DOWNLOAD_DEFAULTS = {
  ios_link: 'https://apps.apple.com/us/app/stridekick-activity-challenges/id1484402218',
  android_link: 'https://play.google.com/store/apps/details?id=com.stridekick.Stridekick',
  challenge_code: 'J5WOPZ',
  challenge_link: 'https://link.stridekick.com/join?groupCode=J5WOPZ',
};

const DownloadStridekickSection = () => {
  const { content } = useSiteContent('download_app', DOWNLOAD_DEFAULTS);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.challenge_code);
    } catch {
      /* fallback */
    }
  };
      /* fallback */
    }
  };

  return (
    <section id="download-app" className="py-16 md:py-24 bg-primary relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-bold text-xs tracking-widest uppercase">
            <HugeiconsIcon icon={SmartPhone01Icon} size={14} />
            GET SET UP
          </div>
        </div>

        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary-foreground text-center tracking-tight mb-3">
          Download <span className="text-secondary">Stridekick</span>
        </h2>
        <p className="text-primary-foreground/50 text-center max-w-md mx-auto mb-10 text-sm md:text-base">
          Track your daily steps, sync your progress, and climb the leaderboard — all from one app.
        </p>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {/* iOS Card */}
          <a
            href={content.ios_link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:border-secondary/40 hover:bg-secondary/5 transition-all duration-300"
          >
            <span className="text-3xl">🍎</span>
            <span className="font-bold text-primary-foreground text-sm">iPhone / iPad</span>
            <span className="text-primary-foreground/40 text-xs">App Store</span>
            <span className="inline-flex items-center gap-1 text-secondary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              Download <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
            </span>
          </a>

          {/* Android Card */}
          <a
            href={content.android_link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300"
          >
            <span className="text-3xl">🤖</span>
            <span className="font-bold text-primary-foreground text-sm">Android</span>
            <span className="text-primary-foreground/40 text-xs">Google Play</span>
            <span className="inline-flex items-center gap-1 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              Download <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
            </span>
          </a>

          {/* Join Challenge Card */}
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10">
            <span className="text-3xl">🔗</span>
            <span className="font-bold text-primary-foreground text-sm">Join Challenge</span>
            <button
              onClick={handleCopy}
              className="px-4 py-1.5 rounded-lg bg-secondary/15 border border-secondary/30 text-secondary font-mono font-bold text-lg tracking-widest hover:bg-secondary/25 transition-colors cursor-pointer"
            >
              {content.challenge_code}
            </button>
            <span className="text-primary-foreground/30 text-[10px]">Tap to copy code</span>
            <a
              href={content.challenge_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent text-xs font-semibold hover:underline"
            >
              Or join directly <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadStridekickSection;
