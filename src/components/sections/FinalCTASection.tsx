import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import communityMcJumpImg from '@/assets/community/community-mc-jump.jpg';
import {
  ArrowRight02Icon,
  FlashIcon,
  Cancel01Icon,
  FireIcon,
  CheckmarkCircle01Icon,
} from '@hugeicons/core-free-icons';
import CountdownTimer from '@/components/CountdownTimer';
import InlineRegistrationForm from '@/components/InlineRegistrationForm';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const perks = [
  '💰 ₦1M+ in cash prizes',
  '30-day challenge access',
  'Digital certificate of evolution',
  'Stridekick step tracking',
  'Leaderboard & community access',
];

const FinalCTASection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const scrollToForm = () => {
    setTimeout(() => {
      if (formRef.current) {
        const offset = 100;
        const top = formRef.current.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 350);
  };

  useEffect(() => {
    if (location.hash === '#register') {
      setTimeout(() => {
        setShowForm(true);
        scrollToForm();
      }, 400);
    }
  }, [location.hash]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#register') {
        setShowForm(true);
        scrollToForm();
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (
        target &&
        (target.getAttribute('href') === '/#register' ||
          target.getAttribute('href') === '#register' ||
          target.getAttribute('href') === '/challenge#register')
      ) {
        e.preventDefault();
        setShowForm(true);
        scrollToForm();
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const handleToggleForm = () => {
    const willShow = !showForm;
    setShowForm(willShow);
    if (willShow) scrollToForm();
  };

  return (
    <section id="register" className="relative overflow-hidden bg-primary py-24 md:py-36">
      {/* Cinematic full-bleed background photo */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={communityMcJumpImg}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay — keeps text readable, maintains brand */}
        <div className="absolute inset-0 bg-primary/75" />
        {/* Radial glow accents on top */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(120_100%_50%/0.04)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(42_70%_55%/0.05)_0%,transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-64 h-64 rounded-br-full bg-accent/4 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-tl-full bg-secondary/6 blur-3xl" />
      </div>

      <div className="section-container !py-0 relative z-10">
        <div
          ref={contentRef}
          className={`max-w-4xl mx-auto text-center transition-all duration-500 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Urgency Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-5 py-2 mb-8 transition-all duration-500 delay-100 ${
              contentVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <HugeiconsIcon icon={FireIcon} size={16} className="text-accent" />
            <span className="text-sm font-bold tracking-widest text-accent uppercase">
              Don't Miss Out — Registration Open
            </span>
          </div>

          {/* Headline */}
          <div
            className={`transition-all duration-700 delay-200 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p
              className="font-display text-secondary leading-none mb-2"
              style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}
            >
              2004 Steps Challenge
            </p>
          </div>

          <h2
            className={`text-primary-foreground mb-4 transition-all duration-500 delay-300 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Stop Scrolling.{' '}
            <span className="text-accent italic">Start Building.</span>
          </h2>

          <p
            className={`text-xl text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed mb-10 transition-all duration-500 delay-400 ${
              contentVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Your 2,004 steps start today.{' '}
            <span className="font-bold text-primary-foreground">Are you ready to evolve?</span>
          </p>

          {/* Perks strip */}
          <div
            className={`flex flex-wrap justify-center gap-3 mb-10 transition-all duration-500 delay-450 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {perks.map((perk, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2 bg-primary-light border border-secondary/15 rounded-full px-4 py-2"
              >
                <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-secondary shrink-0" />
                <span className="text-primary-foreground/80 text-xs font-medium">{perk}</span>
              </div>
            ))}
          </div>

          {/* Countdown */}
          <div
            className={`py-6 transition-all duration-500 delay-500 ${
              contentVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <<CountdownTimer targetDate="2026-04-18T00:00:00" label="MAIN EVENT IN" /> />
          </div>

          {/* CTA Button */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center pt-4 transition-all duration-500 delay-600 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              size="lg"
              className="btn-hero bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base px-10 py-7 rounded-xl border-2 border-accent group w-full sm:w-auto h-auto"
              onClick={handleToggleForm}
            >
              <HugeiconsIcon icon={showForm ? Cancel01Icon : FlashIcon} size={20} className="shrink-0" />
              <span className="text-center">
                {showForm ? 'CLOSE FORM' : 'REGISTER FOR STEPS CHALLENGE'}
              </span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                className={`shrink-0 transition-transform ${showForm ? 'rotate-90' : 'group-hover:translate-x-2'}`}
              />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-secondary/40 text-secondary hover:bg-secondary/10 font-black text-base px-10 py-7 rounded-xl group w-full sm:w-auto h-auto"
              asChild
            >
              <a href="https://www.mooveexperience.ng/register" target="_blank" rel="noopener noreferrer">
                <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="shrink-0" />
                <span className="text-center">REGISTER FOR MAIN EVENT</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={18}
                  className="shrink-0 transition-transform group-hover:translate-x-2"
                />
              </a>
            </Button>
          </div>

          {/* Proverb */}
          <div
            className={`mt-12 pt-8 border-t border-secondary/10 text-primary-foreground/40 text-sm transition-all duration-500 delay-700 ${
              contentVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <p className="italic">
              "Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth
            </p>
          </div>
        </div>

        {/* Inline Registration Form */}
        <div
          ref={formRef}
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            showForm ? 'max-h-[1400px] opacity-100 mt-16' : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          <div className="border border-secondary/15 rounded-2xl bg-primary-light p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
                <HugeiconsIcon icon={FlashIcon} size={14} className="text-secondary" />
                <span className="text-secondary text-xs font-bold tracking-widest uppercase">Free Registration</span>
              </div>
              <h3 className="text-primary-foreground text-3xl font-display mb-1">
                Join the <span className="text-secondary">Movement</span>
              </h3>
              <p className="text-primary-foreground/50 text-sm">
                Fill in your details below to secure your spot in the 2004 M00VE Experience
              </p>
            </div>
            <InlineRegistrationForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
