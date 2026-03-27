import InnerPageHero from '@/components/sections/InnerPageHero';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import qshelterLogo from '@/assets/logos/qshelter-logo.png';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
import estatesLogo from '@/assets/logos/2004-estate-logo.png';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  FlashIcon,
  ArrowRight02Icon,
  HeartCheckIcon,
  UserGroupIcon,
  RunningShoesIcon,
  CheckmarkCircle02Icon,
} from '@hugeicons/core-free-icons';

const partners = [
  {
    name: 'Fitness Religion',
    role: 'The Engine — Event Host',
    description:
      'Fitness Religion is the driving force behind the 2004 M00VE Experience. As the event host, they bring the energy, the community, and the infrastructure to make this movement a reality.',
    logo: fitnessReligionLogo,
    icon: RunningShoesIcon,
  },
  {
    name: 'QShelter',
    role: 'The Anchor — Headline Sponsor',
    description:
      'QShelter stands as the headline sponsor and anchor partner, providing the foundational support that makes this campaign possible. Their commitment to community upliftment aligns perfectly with the mission of the 2004 M00VE Experience.',
    logo: qshelterLogo,
    icon: HeartCheckIcon,
  },
  {
    name: '2004 Estate',
    role: 'The Vision — Visionary Partner',
    description:
      '2004 Estate brings the vision and legacy to this campaign. Rooted in community development and forward-thinking initiatives, they are the heartbeat of why this movement exists.',
    logo: estatesLogo,
    icon: UserGroupIcon,
  },
];

const keyFacts = [
  { value: '10,000+', label: 'Target Participants' },
  { value: '21', label: 'Day Challenge' },
  { value: '100%', label: 'Free Entry' },
  { value: 'Apr 18', label: 'Grand Finale' },
];

const About = () => {
  const storyRef = useScrollAnimation();
  const factsRef = useScrollAnimation();

  return (
    <>
      <InnerPageHero
        title="ABOUT THE M00VE EXPERIENCE"
        subtitle="The story behind the movement that's changing lives"
        accentWord="M00VE"
      />

      {/* Story Section */}
      <section className="bg-background py-20 md:py-28">
        <div
          ref={storyRef.ref}
          className={`section-container animate-on-scroll ${storyRef.isVisible ? 'visible' : ''}`}
        >
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Section label */}
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold">The Story</p>
            <h2 className="text-foreground">
              What is <span className="text-secondary">THE 2004 M00VE EXPERIENCE</span>?
            </h2>
            <div className="w-16 h-0.5 bg-secondary mx-auto" />
            <p className="text-muted-foreground text-lg leading-relaxed">
              The 2004 M00VE Experience is more than a fitness challenge — it's a cultural movement. Born from the vision of 2004 Estate and powered by Fitness Religion, this campaign brings together thousands of participants to push their limits, build healthy habits, and create lasting community impact.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Over 21 days, participants commit to daily movement — walking, running, cycling — while tracking their progress, competing on the leaderboard, and earning rewards. It's fitness meets community, powered by purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Key Facts Strip */}
      <section className="bg-primary border-y border-secondary/10 py-12">
        <div
          ref={factsRef.ref}
          className={`section-container !py-0 animate-on-scroll ${factsRef.isVisible ? 'visible' : ''}`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {keyFacts.map((fact, i) => (
              <div
                key={i}
                className={`text-center py-2 ${i < keyFacts.length - 1 ? 'md:border-r md:border-secondary/15' : ''}`}
              >
                <p className="font-display italic text-4xl md:text-5xl text-secondary mb-1">{fact.value}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="bg-background py-20 md:py-28">
        <div className="section-container">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">The Team</p>
            <h2 className="text-foreground">
              The People Behind <span className="text-accent">The Movement</span>
            </h2>
            <div className="w-16 h-0.5 bg-secondary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {partners.map((partner, index) => {
              const cardRef = useScrollAnimation();
              return (
                <div
                  key={partner.name}
                  ref={cardRef.ref}
                  className={`group depth-card bg-primary rounded-2xl p-8 border border-secondary/10 hover:border-secondary/30 animate-on-scroll cursor-default ${cardRef.isVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="flex items-start gap-5 mb-5">
                    {/* Logo */}
                    <div className="relative flex-shrink-0">
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="w-16 h-16 rounded-xl object-contain bg-primary-foreground/5 border border-secondary/15 group-hover:border-secondary/40 transition-all duration-300 p-1"
                        style={{ mixBlendMode: 'screen' }}
                      />
                      {/* Icon badge overlay */}
                      <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg bg-secondary/15 border border-secondary/30 flex items-center justify-center">
                        <HugeiconsIcon icon={partner.icon} size={14} className="text-secondary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl text-primary-foreground not-italic font-display tracking-tight">{partner.name}</h3>
                      <p className="text-accent text-sm font-semibold mt-0.5">{partner.role}</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-secondary/10 mb-5 group-hover:bg-secondary/20 transition-colors duration-300" />

                  <p className="text-primary-foreground/65 leading-relaxed text-sm md:text-base">{partner.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-14">
            <div className="inline-flex items-center gap-2 bg-accent/8 border border-accent/20 rounded-full px-5 py-2.5 mb-8">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} className="text-accent" />
              <span className="text-sm text-accent font-semibold">100% free to participate. Zero barriers.</span>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                className="group bg-accent hover:bg-accent/90 text-accent-foreground font-black px-8 py-6 rounded-full border-2 border-accent uppercase tracking-wide text-sm"
                asChild
              >
                <Link to="/contact" className="flex items-center gap-2">
                  <HugeiconsIcon icon={FlashIcon} size={18} />
                  Join The Movement
                  <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary/10 font-bold px-8 py-6 rounded-full uppercase tracking-wide text-sm"
                asChild
              >
                <Link to="/sponsors">Explore Sponsorship</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
