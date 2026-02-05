import { XCircle } from 'lucide-react';
import BeforeAfterTransformation from '../BeforeAfterTransformation';

const ProblemSection = () => {
  const painPoints = [
    "Random Pinterest screenshots with no clear direction",
    "Unclear quotes from artisans that feel risky",
    "Stressful decisions with no professional guidance",
    "Spaces that feel 'almost right' but not truly you"
  ];

  return (
    <section className="relative bg-muted/50 overflow-hidden">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-teal w-64 h-64 -top-32 -right-32 opacity-30" />
      <div className="hero-orb hero-orb-mustard w-48 h-48 bottom-0 left-1/4 opacity-20" />
      
      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <h2 className="mb-4">
            Your Space Deserves More Than Guesswork and Random Inspiration
          </h2>
          <p className="text-lg text-muted-foreground">
            Most people rely on screenshots, Pinterest boards, and random artisans. 
            But without professional guidance, design decisions become unclear, risky, and stressful.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
          {/* Pain Points */}
          <div className="space-y-4">
            {painPoints.map((point, index) => (
              <div 
                key={index}
                className={`flex items-start gap-3 p-4 glass-light-card dark:glass-dark-card rounded-xl border border-border/50 shadow-soft animate-slide-up animate-stagger-${index + 1} hover:border-destructive/30 transition-all duration-300`}
              >
                <XCircle className="w-6 h-6 text-destructive shrink-0 mt-1" />
                <p className="text-card-foreground">{point}</p>
              </div>
            ))}
          </div>

          {/* Before/After Transformation */}
          <div className="relative animate-slide-up animate-stagger-2">
            <BeforeAfterTransformation />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
