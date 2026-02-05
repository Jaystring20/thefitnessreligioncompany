import { HugeiconsIcon } from '@hugeicons/react';
import { CancelCircleIcon, AlertCircleIcon } from '@hugeicons/core-free-icons';

const ProblemSection = () => {
  const painPoints = [
    {
      title: "No Community",
      description: "You were doing it alone. No tribe checking on you. No one celebrating when you showed up."
    },
    {
      title: "Too Complex",
      description: "They told you to do an hour, maybe two hours daily. For someone hustling sunrise to sunset, that's not sustainable."
    },
    {
      title: "No Real Purpose",
      description: "They said it's about losing weight or looking good. But after two weeks, 'looking good' won't carry you anymore."
    }
  ];

  return (
    <section className="relative bg-primary overflow-hidden">
      {/* Solid Lime Green Background */}
      <div className="absolute inset-0 bg-primary"></div>
      
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground text-destructive font-semibold text-sm mb-6">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} />
            <span>WHY THIS MATTERS</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            Your New Year Resolutions Didn't Fail. <span className="text-accent-energy">The System Did.</span>
          </h2>
          <p className="text-lg text-primary-foreground/80">
            Every January, 80% of fitness goals get abandoned by March. Not because people lack willpower. 
            Not because they're lazy. But because the system they followed was broken from the start.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-center text-xl font-display font-semibold mb-8 text-primary-foreground/90">
            THE 3 THINGS NIGERIANS NEED MOST
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {painPoints.map((point, index) => (
              <div 
                key={index}
                className="bg-primary-foreground rounded-xl p-6 animate-slide-up border-l-4 border-l-accent-energy hover:shadow-xl transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent-energy/10 flex items-center justify-center">
                    <HugeiconsIcon icon={CancelCircleIcon} size={24} className="text-accent-energy" />
                  </div>
                  <h4 className="font-display text-xl text-secondary">{point.title}</h4>
                </div>
                <p className="text-secondary/70 text-sm leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>

          {/* The Pattern */}
          <div className="mt-12 bg-primary-foreground rounded-xl p-8 border-l-4 border-l-accent-energy animate-fade-in shadow-lg">
            <div className="flex items-start gap-4">
              <HugeiconsIcon icon={AlertCircleIcon} size={28} className="text-accent-energy shrink-0 mt-1" />
              <div>
                <p className="text-secondary font-bold text-lg mb-3">The Pattern You Know Too Well</p>
                <p className="text-secondary/70 leading-relaxed">
                  You showed up. You put in the work. You even posted about it to hold yourself accountable. 
                  But somewhere around week three, the fire started dying. One missed day became two. 
                  Two became a week. And just like that—<span className="font-bold text-accent-energy">e don scatter.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Proverb */}
          <div className="text-center mt-10 animate-fade-in">
            <p className="text-sm italic text-primary-foreground/70">"Oke pupa kì í ṣubú, kò sì ní wo"</p>
            <p className="text-xs text-primary-foreground/50 mt-1">A red hill doesn't fall, yet it cannot be climbed — Yoruba</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
