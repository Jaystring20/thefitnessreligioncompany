import { Button } from '@/components/ui/button';
import styleIcon from '@/assets/style-assessment-icon.png';
import consultIcon from '@/assets/consultation-icon.png';
import designIcon from '@/assets/design-direction-icon.png';
import { ArrowRight } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      title: "Discover Your Style",
      description: "Take our quick Style Assessment quiz to identify your design personality. Choose from profiles like Modern Minimalist, Cozy Contemporary, Afro-Chic, Luxe Executive, and more.",
      icon: styleIcon,
      color: "primary"
    },
    {
      number: "02",
      title: "Book a Smart Consultation",
      description: "Fill out our online booking form, upload photos of your space, share your budget and goals. Our team reviews everything to understand your vision.",
      icon: consultIcon,
      color: "secondary"
    },
    {
      number: "03",
      title: "See, Refine, and Plan Your Transformation",
      description: "Receive guided design directions tailored to your lifestyle and budget. Refine details with our team and move forward with clarity and confidence.",
      icon: designIcon,
      color: "primary"
    }
  ];

  return (
    <section className="relative bg-muted/30 overflow-hidden">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-teal w-72 h-72 -top-36 left-1/4 opacity-20" />
      <div className="hero-orb hero-orb-mustard w-56 h-56 bottom-20 -right-28 opacity-25" />
      <div className="hero-orb hero-orb-teal w-40 h-40 bottom-0 left-10 opacity-15" />

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <h2 className="mb-4">How Innerspace Helps You Design With Clarity</h2>
          <p className="text-lg text-muted-foreground">
            Our simple three-step process takes you from confusion to confidence—with professional guidance every step of the way.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`relative animate-slide-up animate-stagger-${index + 1}`}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-[60px] top-[120px] w-0.5 h-[calc(100%+3rem)] bg-gradient-to-b from-primary to-secondary opacity-30"></div>
              )}

              <div className="flex flex-col md:flex-row gap-6 items-start group">
                {/* Number & Icon */}
                <div className="shrink-0 relative">
                  <div className="w-[120px] h-[120px] rounded-2xl glass-light-card dark:glass-dark-card border border-border/50 shadow-medium flex items-center justify-center transition-all duration-300 group-hover:shadow-lg group-hover:scale-105">
                    <img src={step.icon} alt={step.title} className="w-16 h-16" />
                  </div>
                  <div className={`absolute -top-3 -right-3 w-12 h-12 rounded-full ${step.color === 'primary' ? 'bg-primary' : 'bg-secondary'} flex items-center justify-center text-white font-display font-bold shadow-lg animate-float`}>
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3 pt-2 glass-light dark:glass-dark rounded-xl p-5 border border-border/30 transition-all duration-300 group-hover:border-primary/30">
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <Button size="lg" variant="hero" className="group glass-light dark:glass-dark">
            Start with the Free Style Assessment
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
