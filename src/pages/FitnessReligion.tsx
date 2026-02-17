import { Link } from 'react-router-dom';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import PartnersBar from '@/components/PartnersBar';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.png';
import sprintImg from '@/assets/activities/sprint.jpg';
import kettlebellImg from '@/assets/activities/kettlebell.jpg';
import battleRopesImg from '@/assets/activities/battle-ropes.jpg';
import boxJumpImg from '@/assets/activities/box-jump.jpg';
import medicineballImg from '@/assets/activities/medicine-ball.jpg';
import parkourImg from '@/assets/activities/parkour.jpg';

// ─── HERO ──────────────────────────────────────────────────────────────────
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 w-full">
      {/* Background grid of activity images */}
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 opacity-20 pointer-events-none">
        {[sprintImg, kettlebellImg, battleRopesImg, boxJumpImg, medicineballImg, parkourImg].map((src, i) => (
          <div key={i} className="overflow-hidden">
            <img src={src} alt="" className="w-full h-full object-cover scale-110" />
          </div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/90 to-primary pointer-events-none" />

      {/* Geometric accents */}
      <div className="absolute top-[15%] right-[6%] w-64 h-64 md:w-96 md:h-96 border border-secondary/15 rounded-sm rotate-12 animate-float-slow pointer-events-none" />
      <div className="absolute bottom-[10%] left-[3%] w-48 h-48 border border-accent/10 rounded-full animate-float-delayed pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <img src={fitnessReligionLogo} alt="Fitness Religion" className="h-16 md:h-20 w-auto opacity-90" />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-secondary/40 rounded-full px-5 py-2 mb-8 animate-fade-in animate-stagger-1">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold tracking-[0.3em] text-secondary uppercase">Fitness Religion Company</span>
          </div>

          {/* Main Headline */}
          <h1
            className="headline-massive text-primary-foreground mb-6 animate-slide-up animate-stagger-2 break-words"
          >
            Fitness Is A{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(90deg, hsl(42 70% 55%), hsl(50 100% 75%), hsl(42 70% 55%))',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Way Of Life.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-2xl text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed italic font-light mb-10 animate-fade-in animate-stagger-3">
            "We perceive fitness to be a way of life, and not just an activity to be forced into."
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animate-stagger-4">
            <Link
              to="/challenge"
              className="btn-hero text-center font-black tracking-wide uppercase text-sm md:text-base"
            >
              Explore The 2004 M00VE Challenge →
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 rounded-xl border-2 border-secondary text-secondary font-bold text-sm md:text-base hover:bg-secondary/10 transition-all duration-200 uppercase tracking-wide"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-secondary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary/60 rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
};

// ─── STATS ─────────────────────────────────────────────────────────────────
const StatsSection = () => {
  const { ref, isVisible, getDelay } = useStaggerAnimation(3, 150);

  const stats = [
    { value: '< 5%', label: 'of adults get 30 minutes of physical activity daily', icon: '🏃' },
    { value: '1 in 3', label: 'adults receive the recommended weekly physical activity', icon: '📊' },
    { value: '$1.2T', label: 'projected annual cost of obesity-related illness from 2025', icon: '💸' },
  ];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="section-container">
        <div ref={ref} className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">The Global Reality</p>
          <h2 className="text-foreground">The World Is Moving Less.</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-base md:text-lg">
            Inactivity is one of the greatest public health crises of our time. The numbers don't lie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
          {stats.map((stat, i) => (
            <div
              key={i}
              ref={i === 0 ? ref : undefined}
              className={`card-hover bg-card border border-border rounded-2xl p-8 text-center transition-all duration-700`}
              style={getDelay(i)}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div
                className="font-display italic text-5xl md:text-6xl font-bold mb-3"
                style={{ color: 'hsl(42 70% 55%)' }}
              >
                {stat.value}
              </div>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Nigeria specific stat */}
        <div className={`mt-10 bg-primary/5 border border-primary/10 rounded-2xl p-6 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '450ms' }}>
          <p className="text-foreground/80 text-sm md:text-base">
            <span className="font-bold text-foreground">21 million overweight</span> and{' '}
            <span className="font-bold text-foreground">12 million obese</span> persons in Nigeria (ages 15+) recorded in 2020.
          </p>
        </div>
      </div>
    </section>
  );
};

// ─── QUOTE ─────────────────────────────────────────────────────────────────
const QuoteSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-primary py-20 md:py-28 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="section-container text-center">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Quote mark */}
          <div className="text-8xl font-display text-secondary/20 leading-none mb-2 italic">"</div>
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-display italic text-primary-foreground/90 leading-snug normal-case tracking-normal mb-8">
            We do not stop exercising because we grow old — we grow old because we stop exercising.
          </blockquote>
          <cite className="not-italic">
            <span className="text-secondary font-bold tracking-widest text-sm uppercase">— Dr. Kenneth Cooper</span>
            <span className="block text-primary-foreground/40 text-xs mt-1 tracking-wider">Air Force Colonel & Doctor of Medicine</span>
          </cite>
        </div>
      </div>
    </section>
  );
};

// ─── MISSION PILLARS ───────────────────────────────────────────────────────
const MissionSection = () => {
  const { ref, isVisible, getDelay } = useStaggerAnimation(3, 150);

  const pillars = [
    {
      icon: '🌍',
      title: 'Cultural Diversity & Wellness',
      desc: 'Celebrating cultural diversity, lifestyle and wellness — building bridges between communities through the universal language of movement.',
    },
    {
      icon: '🤝',
      title: 'Partnerships & Innovation',
      desc: 'An ecosystem for partnerships and innovation in the fitness industry, connecting brands, practitioners, and communities.',
    },
    {
      icon: '🏙️',
      title: 'Community Across Cities',
      desc: 'Promoting diverse fitness and wellness campaigns across cities and inter-cities within Nigeria and beyond.',
    },
  ];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="section-container">
        <div ref={ref} className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-4">Our Mission</p>
          <h2 className="text-foreground">What We Stand For.</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-base md:text-lg">
            Fitness Religion is built on three foundational pillars that drive everything we do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
          {pillars.map((p, i) => (
            <div
              key={i}
              className={`card-hover bg-primary text-primary-foreground rounded-2xl p-8 transition-all duration-700 border border-secondary/10`}
              style={getDelay(i)}
            >
              <div className="text-5xl mb-5">{p.icon}</div>
              <h3 className="text-xl md:text-2xl text-secondary mb-4 normal-case tracking-normal font-display italic">
                {p.title}
              </h3>
              <p className="text-primary-foreground/60 text-sm md:text-base leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── WHAT WE DO ────────────────────────────────────────────────────────────
const WhatWeDoSection = () => {
  const { ref, isVisible, getDelay } = useStaggerAnimation(3, 150);

  const themes = [
    {
      img: kettlebellImg,
      tag: 'Fitness & Nutrition',
      headline: 'Eat Well. Move Well. Live Well.',
      desc: 'When healthy eating habits become a lifestyle, we are healthier and happier. We champion nutrition as a pillar of whole-body wellness.',
    },
    {
      img: parkourImg,
      tag: 'Fitness & Urban Culture',
      headline: 'The City Is Your Gym.',
      desc: 'Many urban communities are starting to embrace fitness as a lifestyle. We build programming that meets people where they are — in the streets, parks, and plazas.',
    },
    {
      img: battleRopesImg,
      tag: 'Fitness & Occupational Health',
      headline: 'Perform Better at Work.',
      desc: 'A workout or short exercise at work may improve job performance, productivity and the overall workplace environment. Healthy people build better businesses.',
    },
  ];

  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="section-container">
        <div ref={ref} className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">What We Do</p>
          <h2 className="text-foreground">Fitness Meets Life.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
          {themes.map((t, i) => (
            <div
              key={i}
              className={`card-hover bg-card rounded-2xl overflow-hidden border border-border transition-all duration-700`}
              style={getDelay(i)}
            >
              <div className="h-52 overflow-hidden">
                <img src={t.img} alt={t.tag} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{t.tag}</span>
                <h3 className="text-lg md:text-xl text-card-foreground mt-2 mb-3 normal-case tracking-normal font-display italic">
                  {t.headline}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── FLAGSHIP EVENT ────────────────────────────────────────────────────────
const FitnessFestaSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const events = [
    { icon: '🛍️', name: 'Fitness Bazaar', desc: 'Vendors, exhibitors, fitness products & services all in one dynamic marketplace.' },
    { icon: '🎵', name: 'Lifestyle & Music', desc: 'Live music and DJ performances that keep the energy high and the crowd moving.' },
    { icon: '🧠', name: 'Wellness & Health', desc: 'Talks, masterclasses, and training sessions led by industry experts.' },
  ];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="section-container">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-header">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">Flagship Event</p>
            <h2 className="text-foreground">The Fitness Fiesta.</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-base md:text-lg">
              Our annual celebration of fitness, culture, and community — a multi-experience event featuring activities like the 5km Run, Spinning Class, HIIT Sessions, and Zumba.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {events.map((e, i) => (
              <div key={i} className="card-hover bg-primary border border-secondary/15 rounded-2xl p-8 text-center">
                <div className="text-5xl mb-4">{e.icon}</div>
                <h3 className="text-secondary text-lg md:text-xl mb-3 normal-case tracking-normal font-display italic">{e.name}</h3>
                <p className="text-primary-foreground/60 text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── UN SDG BANNER ─────────────────────────────────────────────────────────
const SDGBanner = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-accent/10 border-y border-accent/20 py-10 md:py-14">
      <div className="section-container">
        <div
          ref={ref}
          className={`flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center text-2xl">
            🌱
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-2">UN SDG Alignment</p>
            <p className="text-foreground font-semibold text-base md:text-lg">
              We're aligned with the United Nations Sustainable Development Goal 3:{' '}
              <span className="text-accent">Good Health & Well-Being</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── CHALLENGE CTA ─────────────────────────────────────────────────────────
const ChallengeCTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-primary py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
      </div>

      <div className="section-container relative z-10 text-center">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-6">Our Flagship Initiative</p>
          <h2
            className="headline-massive text-primary-foreground mb-6"
            style={{ fontSize: 'clamp(2rem, 6vw, 6rem)' }}
          >
            The 2004 M00VE{' '}
            <span style={{ color: 'hsl(42 70% 55%)' }}>Experience.</span>
          </h2>
          <p className="text-primary-foreground/60 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            The 2004 M00VE Experience is the living embodiment of the Fitness Religion mission — a 30-day community challenge that transforms the way thousands of people think about movement, discipline, and life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/challenge"
              className="btn-hero text-center font-black tracking-widest uppercase text-sm md:text-base inline-block"
            >
              Join The Challenge →
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 rounded-xl border-2 border-primary-foreground/20 text-primary-foreground/70 font-bold text-sm md:text-base hover:border-secondary hover:text-secondary transition-all duration-200 uppercase tracking-wide"
            >
              About Fitness Religion
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── PAGE ASSEMBLY ──────────────────────────────────────────────────────────
const FitnessReligion = () => {
  return (
    <>
      <HeroSection />
      <PartnersBar />
      <StatsSection />
      <QuoteSection />
      <MissionSection />
      <WhatWeDoSection />
      <FitnessFestaSection />
      <SDGBanner />
      <ChallengeCTASection />
    </>
  );
};

export default FitnessReligion;
