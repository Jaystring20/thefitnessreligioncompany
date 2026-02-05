import { Target, Users, Clock, Heart, Lightbulb, Shield } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Target,
      title: "Clarity Instead of Confusion",
      description: "No more guessing or random Pinterest screenshots. Get clear, guided design directions."
    },
    {
      icon: Heart,
      title: "Intentional, Aligned Decisions",
      description: "Every choice reflects your personality, lifestyle, and vision—not just trends."
    },
    {
      icon: Users,
      title: "Professional Support",
      description: "Work with an experienced design team that understands Nigerian spaces and style."
    },
    {
      icon: Clock,
      title: "Time and Energy Saved",
      description: "Skip the stress of coordinating with multiple artisans. We handle the complexity."
    },
    {
      icon: Lightbulb,
      title: "Spaces That Truly Reflect You",
      description: "Move beyond 'almost right' to interiors that genuinely feel like yours."
    },
    {
      icon: Shield,
      title: "Risk-Free Process",
      description: "See directions before committing. Make informed decisions with confidence."
    }
  ];

  return (
    <section className="relative bg-gradient-to-b from-background to-muted/30 overflow-hidden">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-mustard w-64 h-64 -top-32 -left-32 opacity-20" />
      <div className="hero-orb hero-orb-teal w-80 h-80 top-1/2 -right-40 opacity-15" />
      <div className="hero-orb hero-orb-mustard w-48 h-48 bottom-10 left-1/3 opacity-20" />

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <h2 className="mb-4">Why People Choose Innerspace</h2>
          <p className="text-lg text-muted-foreground">
            More than just decoration—we help you create spaces that support how you live, work, and thrive.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`group glass-light-card dark:glass-dark-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 animate-slide-up animate-stagger-${(index % 3) + 1}`}
            >
              <div className="w-14 h-14 rounded-xl glass-light dark:glass-dark border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-primary/40 transition-all duration-300">
                <benefit.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="text-lg font-display font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {benefit.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
