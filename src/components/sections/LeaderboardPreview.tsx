import { Link } from 'react-router-dom';
import { mockParticipants } from '@/data/mockLeaderboardData';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';

const top5 = mockParticipants.slice(0, 5);

const LeaderboardPreview = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-primary py-16 md:py-24" id="leaderboard-preview">
      <div ref={ref} className={`section-container animate-on-scroll ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-accent font-bold text-xs tracking-widest uppercase">Live Leaderboard</span>
          </div>
          <h2 className="text-secondary">Who's Leading The <span className="text-accent">M00VE</span>?</h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {top5.map((p, i) => (
            <div
              key={p.id}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl border ${
                i === 0
                  ? 'border-secondary/30 bg-secondary/10'
                  : 'border-secondary/5 bg-primary-light/50'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="font-display italic text-lg text-secondary w-8 text-center">{i + 1}</span>
              <span className="text-xl">{p.avatar}</span>
              <span className="flex-1 text-primary-foreground font-medium truncate">{p.name}</span>
              <span className="text-secondary font-bold text-sm">{p.points.toLocaleString()} pts</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full px-6" asChild>
            <Link to="/leaderboard">
              See Full Leaderboard <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LeaderboardPreview;
