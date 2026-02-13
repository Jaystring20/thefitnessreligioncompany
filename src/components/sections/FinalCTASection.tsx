import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, FlashIcon } from '@hugeicons/core-free-icons';
import CountdownTimer from '@/components/CountdownTimer';
import InlineRegistrationForm from '@/components/InlineRegistrationForm';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const FinalCTASection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Auto-expand when navigating with #register hash
  useEffect(() => {
    if (location.hash === '#register') {
      // Small delay to let the page render first
      setTimeout(() => {
        setShowForm(true);
        // Wait for form expand animation, then scroll to the section
        setTimeout(() => {
          const section = document.getElementById('register');
          if (section) {
            const offset = 80; // account for fixed header
            const top = section.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }, 150);
      }, 400);
    }
  }, [location.hash]);

  // Listen for hash changes on same page (e.g. clicking /#register while already on /)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#register') {
        setShowForm(true);
        setTimeout(() => {
          const section = document.getElementById('register');
          if (section) {
            const offset = 80;
            const top = section.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }, 150);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleToggleForm = () => {
    setShowForm(prev => !prev);
    if (!showForm) {
      setTimeout(() => {
        const section = document.getElementById('register');
        if (section) {
          const offset = 80;
          const top = section.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <section id="register" className="relative overflow-hidden bg-primary">
      <div className="section-container relative z-10">
        <div 
          ref={contentRef}
          className={`max-w-4xl mx-auto text-center space-y-8 transition-all duration-500 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-2 animate-bounce-in">
            <span className="animate-pulse">🔥</span>
            <span className="text-sm font-bold tracking-wide text-secondary-foreground">DON'T MISS OUT</span>
          </div>

          {/* Big Number - Gold */}
          <div className={`transition-all duration-700 delay-200 ${
            contentVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}>
            <p className="hero-number text-secondary">2004</p>
          </div>

          <h2 className={`text-primary-foreground transition-all duration-500 delay-300 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Stop Scrolling. Start Building.
          </h2>
          
          <p className={`text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed transition-all duration-500 delay-400 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            Your 2,004 steps start today. 
            <span className="font-bold text-primary-foreground"> Are you ready to evolve?</span>
          </p>

          {/* Countdown */}
          <div className={`py-4 transition-all duration-500 delay-500 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <CountdownTimer targetDate="2026-04-04T00:00:00" label="MAIN EVENT IN" />
          </div>

          {/* CTA Button */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center pt-4 transition-all duration-500 delay-600 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <Button 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl group font-black text-sm sm:text-lg px-6 sm:px-10 py-5 sm:py-7 rounded-xl border-2 border-accent hover-lift w-full sm:w-auto h-auto whitespace-normal"
              onClick={handleToggleForm}
            >
              <HugeiconsIcon icon={FlashIcon} size={20} className="shrink-0" />
              <span className="text-center">{showForm ? 'CLOSE FORM' : 'REGISTER FOR THE 2004 M00VE EXPERIENCE'}</span>
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className={`shrink-0 transition-transform ${showForm ? 'rotate-90' : 'group-hover:translate-x-2'}`} />
            </Button>
          </div>

          {/* Proverb */}
          <div className={`pt-8 text-primary-foreground/50 text-sm transition-all duration-500 delay-700 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <p className="italic">"Ara kíkú ni ìpìlẹ̀ ọrọ̀" — A strong body is the foundation of wealth</p>
          </div>
        </div>

        {/* Inline Registration Form */}
        <div
          ref={formRef}
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            showForm ? 'max-h-[1200px] opacity-100 mt-12' : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          <div className="border-t border-primary-foreground/10 pt-10">
            <h3 className="text-center text-primary-foreground text-2xl font-bold mb-2">
              Register <span className="text-secondary">Now</span>
            </h3>
            <InlineRegistrationForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
