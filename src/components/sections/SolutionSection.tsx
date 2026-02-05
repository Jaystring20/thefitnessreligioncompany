import { CheckCircle2, Sparkles } from 'lucide-react';
import TechEnabledDemo from '../TechEnabledDemo';

const SolutionSection = () => {
  const benefits = [
    "Clarify your design personality via Style Assessment",
    "Use smart consultation to brief our team online",
    "Receive curated design directions that fit your lifestyle and budget",
    "Transform homes, offices, salons, gyms, and more"
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-teal w-64 h-64 top-20 -left-32 opacity-20" />
      <div className="hero-orb hero-orb-mustard w-48 h-48 bottom-20 -right-24 opacity-15" />

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>The Innerspace Difference</span>
          </div>
          <h2 className="mb-4">
            A Guided Design Journey for Nigerians Who Want Their Space to Feel Intentional
          </h2>
          <p className="text-lg text-muted-foreground">
            Innerspace is a Nigerian interior decorating studio that brings structure to your design process. 
            We focus on wall finishes, decorative painting, and full interiors—with a tech-enabled approach 
            that keeps you in control every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Benefits List */}
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-5 glass-light-card dark:glass-dark-card rounded-xl 
                  hover:shadow-medium transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="shrink-0 w-12 h-12 rounded-lg glass-light dark:glass-dark flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tech-Enabled Demo */}
          <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
            <TechEnabledDemo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
