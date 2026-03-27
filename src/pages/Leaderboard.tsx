import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { FlashIcon, ArrowRight02Icon, Search01Icon } from '@hugeicons/core-free-icons';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { mockParticipants, campaignStats, type Participant } from '@/data/mockLeaderboardData';
import { Link } from 'react-router-dom';
import StatCounter from '@/components/StatCounter';

const podiumColors = [
  { bg: 'bg-secondary/20', border: 'border-secondary', text: 'text-secondary', glow: 'shadow-[0_0_30px_hsl(42_70%_55%/0.3)]', label: '🥇' },
  { bg: 'bg-primary-foreground/10', border: 'border-primary-foreground/30', text: 'text-primary-foreground/80', glow: 'shadow-[0_0_20px_hsl(220_10%_60%/0.2)]', label: '🥈' },
  { bg: 'bg-[hsl(25_60%_55%)]/10', border: 'border-[hsl(25_60%_55%)]/30', text: 'text-[hsl(25_60%_55%)]', glow: 'shadow-[0_0_20px_hsl(25_60%_55%/0.2)]', label: '🥉' },
];

const filterByCategory = (participants: Participant[], category: string) => {
  if (category === 'all') return participants;
  return participants.filter(p => p.category === category);
};

const Leaderboard = () => {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('overall');
  const statsRef = useScrollAnimation();
  const podiumRef = useScrollAnimation();

  const top3 = mockParticipants.slice(0, 3);
  const progressPercent = (campaignStats.totalDistanceKm / campaignStats.goalDistanceKm) * 100;

  const filteredParticipants = mockParticipants.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const getTabData = () => {
    switch (tab) {
      case 'distance': return filterByCategory(filteredParticipants, 'distance');
      case 'consistency': return filterByCategory(filteredParticipants, 'consistency');
      case 'community': return filterByCategory(filteredParticipants, 'community');
      default: return filteredParticipants;
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20 min-h-[45vh] flex items-center">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, hsl(220 18% 5%) 0%, hsl(220 15% 10%) 50%, hsl(220 18% 6%) 100%)',
          }}
        />
        <div className="section-container relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
            <span className="text-secondary font-bold text-sm tracking-widest">PREVIEW MODE — LIVE DATA LAUNCHES MARCH 29, 2026</span>
          </div>
          <h1 className="headline-massive text-primary-foreground">
            WHO'S LEADING THE <span className="text-accent">M00VE</span>?
          </h1>
          <div className="max-w-md mx-auto space-y-2">
            <div className="flex justify-between text-sm text-primary-foreground/60">
              <span>{campaignStats.totalDistanceKm.toLocaleString()} km covered</span>
              <span>{campaignStats.goalDistanceKm.toLocaleString()} km goal</span>
            </div>
            <Progress value={progressPercent} className="h-3 bg-primary-light" />
          </div>
        </div>
      </section>

      {/* Campaign Stats */}
      <section className="bg-primary border-y border-secondary/10">
        <div
          ref={statsRef.ref}
          className={`section-container py-8 animate-on-scroll ${statsRef.isVisible ? 'visible' : ''}`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-display italic text-secondary">
                {statsRef.isVisible ? <StatCounter end={campaignStats.totalParticipants} duration={2000} /> : '0'}
              </p>
              <p className="text-primary-foreground/60 text-sm mt-1">Participants</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display italic text-secondary">
                {statsRef.isVisible ? <StatCounter end={campaignStats.totalDistanceKm} duration={2000} /> : '0'}
                <span className="text-lg">km</span>
              </p>
              <p className="text-primary-foreground/60 text-sm mt-1">Total Distance</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display italic text-accent">
                {statsRef.isVisible ? <StatCounter end={campaignStats.daysRemaining} duration={1500} /> : '0'}
              </p>
              <p className="text-primary-foreground/60 text-sm mt-1">Days Remaining</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display italic text-secondary">
                {statsRef.isVisible ? <StatCounter end={campaignStats.topStreak} duration={1500} /> : '0'}
                <span className="text-lg">days</span>
              </p>
              <p className="text-primary-foreground/60 text-sm mt-1">Top Streak</p>
            </div>
          </div>
        </div>
      </section>

      {/* Podium */}
      <section className="bg-background py-16 md:py-24">
        <div className="section-container">
          <div ref={podiumRef.ref} className={`animate-on-scroll ${podiumRef.isVisible ? 'visible' : ''}`}>
            <h2 className="text-center text-foreground mb-12">Top <span className="text-secondary">Performers</span></h2>
            <div className="flex flex-col md:flex-row items-end justify-center gap-6 max-w-3xl mx-auto">
              {/* 2nd place */}
              <div className={`order-2 md:order-1 w-full md:w-1/3 rounded-2xl p-6 border-2 ${podiumColors[1].border} ${podiumColors[1].bg} ${podiumColors[1].glow} text-center`}>
                <p className="text-4xl mb-2">{top3[1].avatar}</p>
                <p className={`font-bold text-lg ${podiumColors[1].text}`}>{top3[1].name}</p>
                <p className="text-muted-foreground text-sm">{top3[1].points.toLocaleString()} pts</p>
                <p className="text-2xl mt-2">{podiumColors[1].label}</p>
              </div>
              {/* 1st place */}
              <div className={`order-1 md:order-2 w-full md:w-1/3 rounded-2xl p-8 border-2 ${podiumColors[0].border} ${podiumColors[0].bg} ${podiumColors[0].glow} text-center scale-105 md:scale-110`}>
                <p className="text-5xl mb-2">{top3[0].avatar}</p>
                <p className={`font-bold text-xl ${podiumColors[0].text}`}>{top3[0].name}</p>
                <p className="text-muted-foreground text-sm">{top3[0].points.toLocaleString()} pts</p>
                <p className="text-3xl mt-2">{podiumColors[0].label}</p>
              </div>
              {/* 3rd place */}
              <div className={`order-3 w-full md:w-1/3 rounded-2xl p-6 border-2 ${podiumColors[2].border} ${podiumColors[2].bg} ${podiumColors[2].glow} text-center`}>
                <p className="text-4xl mb-2">{top3[2].avatar}</p>
                <p className={`font-bold text-lg ${podiumColors[2].text}`}>{top3[2].name}</p>
                <p className="text-muted-foreground text-sm">{top3[2].points.toLocaleString()} pts</p>
                <p className="text-2xl mt-2">{podiumColors[2].label}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Rankings */}
      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          <h2 className="text-center text-secondary mb-8">Full <span className="text-accent">Rankings</span></h2>

          {/* Search + Tabs */}
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="relative">
              <HugeiconsIcon icon={Search01Icon} size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-foreground/40" />
              <Input
                placeholder="Search participants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-primary-light border-secondary/20 text-primary-foreground placeholder:text-primary-foreground/40"
              />
            </div>

            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="bg-primary-light border border-secondary/10 w-full justify-start">
                <TabsTrigger value="overall" className="data-[state=active]:bg-secondary/20 data-[state=active]:text-secondary">Overall</TabsTrigger>
                <TabsTrigger value="distance" className="data-[state=active]:bg-secondary/20 data-[state=active]:text-secondary">Distance</TabsTrigger>
                <TabsTrigger value="consistency" className="data-[state=active]:bg-secondary/20 data-[state=active]:text-secondary">Consistency</TabsTrigger>
                <TabsTrigger value="community" className="data-[state=active]:bg-secondary/20 data-[state=active]:text-secondary">Community</TabsTrigger>
              </TabsList>

              <TabsContent value={tab} className="mt-4">
                <div className="rounded-xl border border-secondary/10 overflow-hidden">
                  {/* Table Header */}
                  <div className="grid grid-cols-[3rem_1fr_5rem_5rem_4rem] md:grid-cols-[4rem_1fr_6rem_6rem_5rem_5rem] gap-2 px-4 py-3 bg-primary-dark text-primary-foreground/50 text-xs font-semibold uppercase tracking-wider">
                    <span>Rank</span>
                    <span>Name</span>
                    <span className="text-right">Points</span>
                    <span className="text-right hidden md:block">Distance</span>
                    <span className="text-right">Days</span>
                    <span className="text-right hidden md:block">Streak</span>
                  </div>
                  {/* Table Body */}
                  {getTabData().map((p, i) => (
                    <div
                      key={p.id}
                      className={`grid grid-cols-[3rem_1fr_5rem_5rem_4rem] md:grid-cols-[4rem_1fr_6rem_6rem_5rem_5rem] gap-2 px-4 py-3 items-center text-sm border-t border-secondary/5 ${
                        i % 2 === 0 ? 'bg-primary-light/50' : 'bg-primary'
                      } ${i < 3 ? 'text-secondary font-semibold' : 'text-primary-foreground/80'}`}
                    >
                      <span className="font-display italic text-lg">{mockParticipants.indexOf(p) + 1}</span>
                      <span className="flex items-center gap-2">
                        <span className="text-xl">{p.avatar}</span>
                        <span className="truncate">{p.name}</span>
                      </span>
                      <span className="text-right">{p.points.toLocaleString()}</span>
                      <span className="text-right hidden md:block">{p.distanceKm}km</span>
                      <span className="text-right">{p.daysActive}</span>
                      <span className="text-right hidden md:block">🔥{p.streak}</span>
                    </div>
                  ))}
                  {getTabData().length === 0 && (
                    <div className="px-4 py-8 text-center text-primary-foreground/50">No participants found</div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Prize Banner */}
      <section className="bg-primary border-y border-secondary/10">
        <div className="section-container py-10">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-primary-foreground/40 font-bold mb-6">Prizes At Stake</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 max-w-3xl mx-auto">
            {[
              { emoji: '🥇', amount: '₦1,000,000', label: '1st Place' },
              { emoji: '🥈', amount: '₦500,000', label: '2nd Place' },
              { emoji: '🥉', amount: '₦300,000', label: '3rd Place' },
            ].map((p) => (
              <div key={p.label} className="flex items-center gap-3 bg-primary-light border border-secondary/10 rounded-xl px-6 py-3">
                <span className="text-2xl">{p.emoji}</span>
                <div>
                  <p className="text-secondary font-display text-xl">{p.amount}</p>
                  <p className="text-primary-foreground/50 text-xs">{p.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="bg-background py-16 md:py-20">
        <div className="section-container text-center space-y-6">
          <HugeiconsIcon icon={FlashIcon} size={40} className="text-accent mx-auto" />
          <h2 className="text-foreground">Ready to <span className="text-accent">Join The Challenge</span>?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Don't just watch — get on the leaderboard. Join thousands of participants pushing their limits every day.</p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-6 rounded-full" asChild>
            <Link to="/challenge#register">
              Register Now <HugeiconsIcon icon={ArrowRight02Icon} size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Leaderboard;
