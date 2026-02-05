import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-interior.jpg';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated Background Orbs */}
      <div className="hero-orb hero-orb-teal w-[500px] h-[500px] -top-20 -left-40 animate-float opacity-60"></div>
      <div className="hero-orb hero-orb-mustard w-[400px] h-[400px] top-1/2 -right-32 animate-float-delayed opacity-50"></div>
      <div className="hero-orb hero-orb-teal w-[300px] h-[300px] bottom-0 left-1/3 animate-pulse-glow opacity-40"></div>
      
      {/* Subtle Grid Pattern - Light Mode */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]"></div>
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass-light dark:glass-dark-card rounded-full px-4 py-2 animate-fade-in">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-foreground/80">Tech-Enabled Interior Design</span>
            </div>
            
            <div className="space-y-6 animate-slide-up">
              <h1 className="gradient-text leading-[1.1]">
                Stop Guessing Your Décor. Start Designing With Clarity.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                From wall finishes to full interiors, Innerspace gives you a guided, tech-enabled design journey—so every choice for your home, office, salon, or studio is intentional, beautiful, and stress-free.
              </p>
            </div>

            {/* Bullets with staggered animation */}
            <ul className="space-y-4">
              {[
                "See clear directions for your space before you commit to any major changes.",
                "Work with a professional design team through a simple online process that fits your schedule.",
                "Get bespoke wall finishes and interiors that reflect your personality, not just trends."
              ].map((text, index) => (
                <li 
                  key={index} 
                  className={`flex items-start gap-3 opacity-0 animate-slide-up animate-stagger-${index + 1}`}
                  style={{ animationFillMode: 'forwards' }}
                >
                  <div className="rounded-full bg-primary/10 dark:bg-primary/20 p-1.5 mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-foreground/85 leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
              <Button size="lg" variant="hero" className="group relative overflow-hidden">
                <span className="relative z-10 flex items-center">
                  Take the Free Style Assessment
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
              <Button size="lg" variant="outline" className="glass-light dark:glass-dark-card border-primary/30 dark:border-primary/40 hover:border-primary transition-all duration-300">
                Book a Virtual Consultation
              </Button>
            </div>
          </div>

          {/* Hero Image with Glassmorphism */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {/* Main Image Container */}
            <div className="relative">
              {/* Decorative elements behind image */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/30 dark:to-secondary/30 rounded-3xl blur-2xl animate-pulse-glow"></div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-strong glass-light-card dark:glass-dark-card p-2">
                <div className="rounded-xl overflow-hidden">
                  <img
                    src={heroImage}
                    alt="Modern Nigerian interior with teal and mustard accents"
                    className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none rounded-xl m-2"></div>
              </div>
            </div>
            
            {/* Floating Badge - Glassmorphism */}
            <div className="absolute -bottom-6 -left-6 glass-light-card dark:glass-dark-card rounded-2xl p-4 animate-float shadow-teal">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/30 dark:to-secondary/30 flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">Bespoke Interiors</p>
                  <p className="text-xs text-muted-foreground">Across Nigeria</p>
                </div>
              </div>
            </div>

            {/* Second Floating Element - Top Right */}
            <div className="absolute -top-4 -right-4 glass-light-card dark:glass-dark-card rounded-xl p-3 animate-float-delayed hidden lg:block">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-secondary/20 dark:bg-secondary/30 flex items-center justify-center">
                  <span className="text-lg">🎨</span>
                </div>
                <div>
                  <p className="font-medium text-xs text-foreground">500+</p>
                  <p className="text-[10px] text-muted-foreground">Projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
