import { Link } from 'react-router-dom';
import CommunitySection from '@/components/sections/CommunitySection';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import PartnersBar from '@/components/PartnersBar';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
import sprintImg from '@/assets/activities/sprint.jpg';
import kettlebellImg from '@/assets/activities/kettlebell.jpg';
import battleRopesImg from '@/assets/activities/battle-ropes.jpg';
import boxJumpImg from '@/assets/activities/box-jump.jpg';
import medicineballImg from '@/assets/activities/medicine-ball.jpg';
import parkourImg from '@/assets/activities/parkour.jpg';
import communityMcKickImg from '@/assets/community/community-mc-kick.jpg';
import communityMagentaImg from '@/assets/community/community-magenta.jpg';
import communityMcJumpImg from '@/assets/community/community-mc-jump.jpg';
import communityLeapImg from '@/assets/community/community-leap.jpg';
import communityKickDuoImg from '@/assets/community/community-kick-duo.jpg';
import communitySmileImg from '@/assets/community/community-smile.jpg';
import communityCrewImg from '@/assets/community/community-crew.jpg';
import communityConnectImg from '@/assets/community/community-connect.jpg';
import communityDancerImg from '@/assets/community/community-dancer.jpg';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  FlashIcon,
  UserGroupIcon,
  Globe02Icon,
  Dumbbell01Icon,
  HeartCheckIcon,
  Building04Icon,
  ArrowRight02Icon,
  Target01Icon,
  RunningShoesIcon,
  MusicNote01Icon,
  VirtualRealityVr01Icon,
  StarIcon,
  CheckmarkCircle02Icon } from
'@hugeicons/core-free-icons';

// ─── HERO ──────────────────────────────────────────────────────────────────
const HeroSection = () => {
  const bgImages = [
    { src: communityConnectImg, pos: 'center 30%', loading: 'eager' as const },
    { src: communityDancerImg,  pos: 'center 20%', loading: 'eager' as const },
    { src: communityMcKickImg,  pos: 'center top',  loading: 'eager' as const },
    { src: communityMagentaImg, pos: 'center center', loading: 'lazy' as const },
    { src: communityMcJumpImg,  pos: 'center center', loading: 'lazy' as const },
    { src: communityCrewImg,    pos: 'center 25%',  loading: 'lazy' as const },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 w-full">
      {/* Full-bleed background grid — Ken Burns per cell */}
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 pointer-events-none">
        {bgImages.map(({ src, pos, loading }, i) => (
          <div key={i} className="overflow-hidden">
            <img
              src={src}
              alt=""
              loading={loading}
              decoding="async"
              className={`w-full h-full object-cover fr-hero-bg-img-${i}`}
              style={{ objectPosition: pos }}
            />
          </div>
        ))}
      </div>

      {/* Layer 1 — Radial: heaviest at centre where text lives, lighter at outer photo edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,_hsl(220_15%_8%/0.88)_0%,_hsl(220_15%_8%/0.70)_100%)] pointer-events-none" />
      {/* Layer 2 — Vertical: seal top (nav) and bottom (stats) fully */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-transparent to-primary/95 pointer-events-none" />
      {/* Layer 3 — Corner vignette: keep existing */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(220_15%_8%/0.55)_100%)] pointer-events-none" />
      {/* Diagonal accent */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-secondary/5 pointer-events-none" />

      {/* Geometric accents */}
      <div className="absolute top-[15%] right-[6%] w-64 h-64 md:w-96 md:h-96 border border-secondary/10 rounded-sm rotate-12 animate-float-slow pointer-events-none" />
      
      <div className="absolute top-0 left-[20%] w-px h-full bg-gradient-to-b from-transparent via-secondary/10 to-transparent pointer-events-none" />

      <div className="section-container relative z-10 !py-0">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge — drops from top */}
          <div className="inline-flex items-center gap-2 border border-secondary/30 bg-secondary/5 backdrop-blur-sm rounded-full px-5 py-2.5 mb-8 fr-hero-badge">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold tracking-[0.3em] text-secondary uppercase">Powered by Fitness Religion Company</span>
          </div>

          {/* Main Headline — slides from left */}
          <h1 className="headline-massive text-primary-foreground mb-4 fr-hero-headline break-words">
            Fitness Is A{' '}
            <span style={{
              backgroundImage: 'linear-gradient(90deg, hsl(42 70% 55%), hsl(50 100% 75%), hsl(42 70% 55%))',
              backgroundSize: '200% 100%',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'shimmer 4s linear infinite',
            }}>Way Of Life.</span>
          </h1>

          {/* Rule line — scales from center */}
          <div className="flex items-center gap-4 justify-center mb-6 fr-hero-rule">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-secondary/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-secondary/40" />
          </div>

          {/* Sub-headline — slides from right */}
          <p className="text-lg md:text-xl text-primary-foreground/75 max-w-2xl mx-auto leading-relaxed font-light mb-10 fr-hero-sub">
            "We perceive fitness to be a way of life, and not just an activity to be forced into."
          </p>

          {/* CTAs — rise from bottom */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center fr-hero-cta">
            <Link
              to="/challenge"
              className="group inline-flex items-center justify-center gap-2 btn-hero font-black tracking-wide uppercase text-sm md:text-base rounded-full border-2 border-accent">
              <HugeiconsIcon icon={FlashIcon} size={18} className="text-accent-foreground" />
              Explore The 2004 M00VE Challenge
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-secondary/50 text-secondary font-bold text-sm md:text-base hover:bg-secondary/10 hover:border-secondary transition-all duration-200 uppercase tracking-wide">
              About Us
            </Link>
          </div>

          {/* Stats strip — rise from bottom, delayed */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-primary-foreground/10 fr-hero-stats">
            {[
              { value: '2,000+', label: 'Builders Registered' },
              { value: '5+',     label: 'Cities & Communities' },
              { value: '1',      label: 'Movement. Your Way.' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-display italic text-2xl md:text-3xl text-secondary">{stat.value}</p>
                <p className="text-xs text-primary-foreground/50 tracking-widest uppercase mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator — smooth pulse, no bounce */}
      <div className="fr-scroll-pill flex flex-col items-center gap-2">
        <div className="w-6 h-10 rounded-full border-2 border-secondary/40 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary/50 rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
};

// ─── STATS ─────────────────────────────────────────────────────────────────
const StatsSection = () => {
  const { ref, isVisible, getDelay } = useStaggerAnimation(3, 150);

  const stats = [
  { value: '< 5%', label: 'of adults get 30 minutes of physical activity daily', icon: RunningShoesIcon },
  { value: '1 in 3', label: 'adults receive the recommended weekly physical activity', icon: UserGroupIcon },
  { value: '$1.2T', label: 'projected annual cost of obesity-related illness from 2025', icon: Target01Icon }];


  return (
    <section className="bg-background py-24 md:py-32">
      <div className="section-container">
        <div ref={ref} className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">The Global Reality</p>
          <h2 className="text-foreground">The World Is Moving Less.</h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4 mb-6" />
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-base md:text-lg">
            Inactivity is one of the greatest public health crises of our time. The numbers don't lie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-14">
          {stats.map((stat, i) =>
          <div
            key={i}
            className="group depth-card bg-card border border-border rounded-2xl p-8 text-center cursor-default"
            style={getDelay(i)}>

              <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-border flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary/10 group-hover:border-secondary/30 transition-all duration-300">
                <HugeiconsIcon icon={stat.icon} size={28} className="text-secondary" />
              </div>
              <div className="font-display italic text-5xl md:text-6xl font-bold mb-3" style={{ color: 'hsl(42 70% 55%)' }}>
                {stat.value}
              </div>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{stat.label}</p>
            </div>
          )}
        </div>

        {/* Nigeria callout — editorial banner */}
        <div
          className={`mt-10 relative overflow-hidden bg-primary border border-secondary/15 rounded-2xl p-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '450ms' }}>

          <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary rounded-l-2xl" />
          <p className="text-primary-foreground/80 text-sm md:text-base pl-4">
            <span className="font-bold text-primary-foreground">21 million overweight</span> and{' '}
            <span className="font-bold text-primary-foreground">12 million obese</span> persons in Nigeria (ages 15+) recorded in 2020.
          </p>
        </div>
      </div>
    </section>);

};

// ─── ABOUT TEASER ──────────────────────────────────────────────────────────
const AboutTeaserSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-primary py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      {/* Subtle background accents */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-secondary/4 blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="section-container relative z-10">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* LEFT — Editorial pull-quote */}
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-secondary font-bold mb-6">Who We Are</p>
            <div className="text-6xl font-display text-secondary/15 leading-none mb-2 italic">"</div>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-display italic text-primary-foreground/90 leading-snug normal-case tracking-normal">
              When we started the Fitness Religion Company in 2022, the goal was simple: to make fitness feel human again.
            </blockquote>
            <div className="w-12 h-0.5 bg-secondary mt-8 mb-6" />
            {/* Fact chips */}
            <div className="flex flex-wrap gap-3">
              {['Founded 2022', 'For Everyone', 'Nigeria-Wide'].map((chip) =>
              <span
                key={chip}
                className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-secondary/30 text-secondary/80 bg-secondary/5">

                  {chip}
                </span>
              )}
            </div>
          </div>

          {/* RIGHT — Mission copy + CTA */}
          <div className="flex flex-col gap-6">
            <p className="text-primary-foreground/75 text-lg leading-relaxed">
              Fitness has always been seen as something for athletes, gym lovers, or the "perfect" people you see online. We exist to change that narrative.
            </p>
            <p className="text-primary-foreground/60 leading-relaxed">
              Through <span className="text-secondary font-semibold">F.R.E.E.</span> — Fitness Religion Experiential Events — we design experiences that elevate healthy living across cities, cultures, and communities. Our purpose is to encourage connection, wellness, and intentional living.
            </p>
            <div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-secondary text-secondary font-bold text-sm uppercase tracking-wide hover:bg-secondary hover:text-primary transition-all duration-300">

                Read Our Full Story
                <HugeiconsIcon icon={ArrowRight02Icon} size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

// ─── QUOTE ─────────────────────────────────────────────────────────────────

const QuoteSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-primary py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="section-container relative z-10">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Quote text — left */}
          <div className="text-center lg:text-left">
            <div className="text-7xl font-display text-secondary/15 leading-none mb-2 italic">"</div>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-display italic text-primary-foreground/90 leading-snug normal-case tracking-normal mb-8">
              We do not stop exercising because we grow old — we grow old because we stop exercising.
            </blockquote>
            <div className="w-12 h-0.5 bg-secondary mb-6 mx-auto lg:mx-0" />
            <cite className="not-italic">
              <span className="text-secondary font-bold tracking-widest text-sm uppercase">— Dr. Kenneth Cooper</span>
              <span className="block text-primary-foreground/40 text-xs mt-1 tracking-wider">Air Force Colonel & Doctor of Medicine</span>
            </cite>
          </div>

          {/* Photo — right */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-secondary/20 shadow-2xl group">
            <div className="aspect-[3/4]">
              <img
                src={communityLeapImg}
                alt="Participant leaping with fist raised in triumph"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />

            </div>
            {/* Dark cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            {/* Neon accent corner */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-secondary" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-secondary" />
            {/* Caption */}
            <div className="absolute bottom-6 left-6">
              <p className="text-primary-foreground/90 text-sm font-bold tracking-wide uppercase">Joy is the destination.</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

// ─── MISSION PILLARS ───────────────────────────────────────────────────────
const MissionSection = () => {
  const { ref, isVisible, getDelay } = useStaggerAnimation(3, 150);

  const pillars = [
  {
    icon: Globe02Icon,
    title: 'Cultural Diversity & Wellness',
    desc: 'Celebrating cultural diversity, lifestyle and wellness — building bridges between communities through the universal language of movement.'
  },
  {
    icon: UserGroupIcon,
    title: 'Partnerships & Innovation',
    desc: 'An ecosystem for partnerships and innovation in the fitness industry, connecting brands, practitioners, and communities.'
  },
  {
    icon: Building04Icon,
    title: 'Community Across Cities',
    desc: 'Promoting diverse fitness and wellness campaigns across cities and inter-cities within Nigeria and beyond.'
  }];


  return (
    <section className="bg-background py-24 md:py-32">
      <div className="section-container">
        <div ref={ref} className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-4">Our Mission</p>
          <h2 className="text-foreground">What We Stand For.</h2>
          <div className="w-16 h-0.5 bg-secondary mx-auto mt-4 mb-6" />
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-base md:text-lg">
            Fitness Religion is built on three foundational pillars that drive everything we do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-14">
          {pillars.map((p, i) =>
          <div
            key={i}
            className="group depth-card bg-primary text-primary-foreground rounded-2xl p-8 border border-secondary/10 hover:border-secondary/30 transition-all duration-300 cursor-default"
            style={getDelay(i)}>

              {/* Icon container with accent ring on hover */}
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary/20 group-hover:scale-110 transition-all duration-300">
                <HugeiconsIcon icon={p.icon} size={28} className="text-secondary" />
              </div>
              <h3 className="text-xl md:text-2xl text-secondary mb-4 normal-case tracking-normal font-display italic">
                {p.title}
              </h3>
              <p className="text-primary-foreground/60 text-sm md:text-base leading-relaxed">{p.desc}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

// ─── WHAT WE DO ────────────────────────────────────────────────────────────
const WhatWeDoSection = () => {
  const { ref, isVisible, getDelay } = useStaggerAnimation(4, 150);

  const themes = [
  {
    img: communityMcKickImg,
    imgPosition: 'object-top',
    tag: 'Fitness & Nutrition',
    headline: 'Eat Well. Move Well. Live Well.',
    desc: 'When healthy eating habits become a lifestyle, we are healthier and happier. We champion nutrition as a pillar of whole-body wellness.',
    icon: HeartCheckIcon
  },
  {
    img: communityKickDuoImg,
    imgPosition: 'object-top',
    tag: 'Fitness & Urban Culture',
    headline: 'The City Is Your Gym.',
    desc: 'Many urban communities are starting to embrace fitness as a lifestyle. We build programming that meets people where they are — in the streets, parks, and plazas.',
    icon: RunningShoesIcon
  },
  {
    img: communityDancerImg,
    imgPosition: 'object-center',
    tag: 'Fitness & Lifestyle',
    headline: 'Wear It. Track It. Live It.',
    desc: 'From wearable tech and smart trackers to athleisure fashion and recovery routines — fitness is no longer just what you do at the gym. It\'s how you dress, how you recover, and how you move through every day.',
    icon: StarIcon
  },
  {
    img: communitySmileImg,
    imgPosition: 'object-top',
    tag: 'Fitness & Occupational Health',
    headline: 'Perform Better at Work.',
    desc: 'A workout or short exercise at work may improve job performance, productivity and the overall workplace environment. Healthy people build better businesses.',
    icon: Dumbbell01Icon
  }];


  return (
    <section className="bg-muted/20 py-24 md:py-32">
      <div className="section-container">
        <div ref={ref} className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">What We Do</p>
          <h2 className="text-foreground">Fitness Meets Life.</h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-14">
          {themes.map((t, i) =>
          <div
            key={i}
            className="group depth-card bg-card rounded-2xl overflow-hidden border border-border hover:border-secondary/30 transition-all duration-300 cursor-default"
            style={getDelay(i)}>

              {/* Image with overlay on hover */}
              <div className="relative h-52 overflow-hidden">
                <img src={t.img} alt={t.tag} className={`w-full h-full object-cover ${t.imgPosition} group-hover:scale-105 transition-transform duration-700`} />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Icon badge */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-primary/80 backdrop-blur-sm border border-secondary/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <HugeiconsIcon icon={t.icon} size={20} className="text-secondary" />
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{t.tag}</span>
                <h3 className="text-lg md:text-xl text-card-foreground mt-2 mb-3 normal-case tracking-normal font-display italic">
                  {t.headline}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

// ─── FLAGSHIP EVENT ────────────────────────────────────────────────────────
const FlagshipEventSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { ref: cardsRef, getDelay } = useStaggerAnimation(4, 100);

  const pillars = [
  {
    letter: 'F',
    word: 'FITNESS',
    icon: Dumbbell01Icon,
    desc: 'The 20K 4 GLORY Race, Hydrox-style extreme bootcamps, and mass group workouts.',
    color: 'secondary'
  },
  {
    letter: 'R',
    word: 'RECREATION',
    icon: MusicNote01Icon,
    desc: 'Vibe Village, Green Carpet Football, Live Music, and Chill Zones.',
    color: 'accent'
  },
  {
    letter: 'E',
    word: 'EXPLORATION',
    icon: VirtualRealityVr01Icon,
    desc: 'VR Real Estate experiences, Art & Makeup Masterclasses, and Networking.',
    color: 'secondary'
  },
  {
    letter: 'E',
    word: 'EXPERIENCE',
    icon: StarIcon,
    desc: 'A high-energy fusion of nostalgia, pop culture, and future-proof health.',
    color: 'accent'
  }];


  return (
    <section className="bg-background py-24 md:py-32 relative overflow-hidden">
      {/* Background geometric accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-secondary/3 blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent/3 blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-header">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">Flagship Event</p>
            <h2 className="text-foreground">The 2004 M00VE Experience.</h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4 mb-6" />
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto text-base md:text-lg">Fitness Religion's flagship event — a community 2004 steps challenge culminating into the F.R.E.E. (Fitness Religion Experiential Event), a massive celebration of movement and culture.

            </p>
          </div>

          {/* Photo proof strip — "Real community. Real results." */}
          <div className="grid grid-cols-2 gap-3 max-w-3xl mx-auto mb-10 mt-8">
            {[
            { src: communityCrewImg, caption: 'The crew.' },
            { src: communityConnectImg, caption: 'The connection.' }].
            map((photo, i) =>
            <div key={i} className="relative rounded-xl overflow-hidden h-64 group border border-secondary/10 hover:border-secondary/35 transition-colors duration-300">
                <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ objectPosition: 'center 30%' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-primary-foreground/80 text-xs font-bold tracking-wide uppercase">{photo.caption}</p>
                </div>
              </div>
            )}
          </div>
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.3em] text-secondary/70 uppercase">Real community. Real results.</span>
          </div>

          {/* F.R.E.E. label */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-secondary/30" />
            <span className="text-xs font-bold tracking-[0.4em] text-secondary/70 uppercase">F.R.E.E. Framework</span>
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-secondary/30" />
          </div>

          <div ref={cardsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-4">
            {pillars.map((p, i) =>
            <div
              key={i}
              className="group depth-card bg-primary border border-secondary/12 hover:border-secondary/35 rounded-2xl p-6 md:p-8 text-center cursor-default"
              style={getDelay(i)}>

                {/* Letter — massive editorial display */}
                <div className="relative mb-4">
                  <span
                  className="font-display italic text-6xl md:text-7xl font-bold leading-none select-none"
                  style={{ color: p.color === 'accent' ? 'hsl(22 100% 50%)' : 'hsl(42 70% 55%)' }}>

                    {p.letter}
                  </span>
                </div>
                {/* Icon */}
                <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300"
                style={{ background: p.color === 'accent' ? 'hsl(22 100% 50% / 0.12)' : 'hsl(42 70% 55% / 0.12)' }}>

                  <HugeiconsIcon
                  icon={p.icon}
                  size={22}
                  style={{ color: p.color === 'accent' ? 'hsl(22 100% 50%)' : 'hsl(42 70% 55%)' }} />

                </div>
                <p
                className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                style={{ color: p.color === 'accent' ? 'hsl(22 100% 50% / 0.8)' : 'hsl(42 70% 55% / 0.8)' }}>

                  {p.word}
                </p>
                <p className="text-primary-foreground/55 text-xs md:text-sm leading-relaxed">{p.desc}</p>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/challenge"
              className="group inline-flex items-center gap-2 btn-hero font-black tracking-wide uppercase text-sm md:text-base rounded-full border-2 border-accent">

              <HugeiconsIcon icon={FlashIcon} size={18} />
              Explore The Challenge
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

};

// ─── UN SDG BANNER ─────────────────────────────────────────────────────────
const SDGBanner = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative overflow-hidden">
      {/* Full-width editorial band */}
      <div className="bg-accent/8 border-y border-accent/15 py-10 md:py-14">
        <div className="section-container">
          <div
            ref={ref}
            className={`flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent/15 border-2 border-accent/30 flex items-center justify-center">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={32} className="text-accent" />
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
      </div>
    </section>);

};

// ─── CHALLENGE CTA ─────────────────────────────────────────────────────────
const ChallengeCTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="bg-primary py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        {/* Diagonal accent lines */}
        <div className="absolute top-0 left-[30%] w-px h-full bg-gradient-to-b from-transparent via-secondary/8 to-transparent" />
        <div className="absolute top-0 right-[30%] w-px h-full bg-gradient-to-b from-transparent via-accent/8 to-transparent" />
      </div>

      <div className="section-container text-center relative z-10">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

          <p className="text-xs uppercase tracking-[0.4em] text-accent font-bold mb-4">Join The Movement</p>
          <h2 className="text-primary-foreground mb-4">
            Ready to Reclaim <span className="text-secondary">Your Vitality?</span>
          </h2>
          <div className="w-16 h-0.5 bg-secondary mx-auto mb-8" />
          <p className="text-lg text-primary-foreground/70 leading-relaxed mb-10">
            The 2004 M00VE Experience is more than a fitness challenge. It's a cultural reset. 2,000+ builders are already in — with a target of 10,000+.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/challenge"
              className="group inline-flex items-center justify-center gap-2 btn-hero font-black tracking-wide uppercase text-sm md:text-base rounded-full border-2 border-accent">

              <HugeiconsIcon icon={FlashIcon} size={18} />
              Register Free — Start Today
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/sponsors"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-secondary/50 text-secondary font-bold text-sm md:text-base hover:bg-secondary/10 hover:border-secondary transition-all duration-200 uppercase tracking-wide">

              Become A Sponsor
            </Link>
          </div>
        </div>
      </div>
    </section>);

};

// ─── PAGE ASSEMBLY ──────────────────────────────────────────────────────────
const FitnessReligion = () => {
  return (
    <>
      <HeroSection />
      <PartnersBar />
      <StatsSection />
      <AboutTeaserSection />
      <QuoteSection />
      <MissionSection />
      <WhatWeDoSection />
      <FlagshipEventSection />
      <CommunitySection />
      <SDGBanner />
      <ChallengeCTASection />
    </>);

};

export default FitnessReligion;