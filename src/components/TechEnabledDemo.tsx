import { useState, useEffect } from 'react';
import { Palette, MessageCircle, Layout, Sparkles, Check } from 'lucide-react';

const stages = [
  {
    id: 'assessment',
    title: 'Style Assessment',
    subtitle: 'Discover Your Style',
    icon: Palette,
  },
  {
    id: 'consultation',
    title: 'Online Consultation',
    subtitle: 'Brief Us From Anywhere',
    icon: MessageCircle,
  },
  {
    id: 'direction',
    title: 'Design Direction',
    subtitle: 'Receive Personalized Options',
    icon: Layout,
  },
  {
    id: 'transformation',
    title: 'Transformation',
    subtitle: 'Watch Your Vision Come Alive',
    icon: Sparkles,
  },
];

const styleOptions = ['Modern Minimal', 'Afro-Chic', 'Luxe Executive'];

const TechEnabledDemo = () => {
  const [currentStage, setCurrentStage] = useState(0);
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    const stageInterval = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % stages.length);
      setAnimationProgress(0);
    }, 4000);

    const progressInterval = setInterval(() => {
      setAnimationProgress((prev) => Math.min(prev + 1, 3));
    }, 800);

    return () => {
      clearInterval(stageInterval);
      clearInterval(progressInterval);
    };
  }, [currentStage]);

  const renderStageContent = () => {
    switch (currentStage) {
      case 0: // Style Assessment
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground mb-4">What's your style?</p>
            {styleOptions.map((style, idx) => (
              <div
                key={style}
                className={`p-3 rounded-lg border-2 transition-all duration-500 flex items-center gap-3
                  ${animationProgress > idx 
                    ? 'border-primary bg-primary/10 opacity-100 translate-x-0' 
                    : 'border-border opacity-0 -translate-x-4'
                  }
                  ${animationProgress === idx + 1 ? 'ring-2 ring-primary ring-offset-2' : ''}
                `}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors
                  ${animationProgress > idx ? 'border-primary bg-primary' : 'border-muted-foreground'}
                `}>
                  {animationProgress > idx && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <span className="font-medium text-foreground">{style}</span>
              </div>
            ))}
          </div>
        );

      case 1: // Consultation
        return (
          <div className="space-y-3">
            {[
              { from: 'user', text: "I need help with my living room" },
              { from: 'system', text: "Tell us about your budget range" },
              { from: 'user', text: "₦500k - ₦1.5M" },
            ].map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'} transition-all duration-500
                  ${animationProgress > idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                `}
                style={{ transitionDelay: `${idx * 300}ms` }}
              >
                <div className={`max-w-[80%] p-3 rounded-xl text-sm
                  ${msg.from === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-br-sm' 
                    : 'glass-light dark:glass-dark rounded-bl-sm'
                  }
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        );

      case 2: // Design Direction
        return (
          <div className="grid grid-cols-2 gap-3">
            {['Mood Board', 'Color Palette', 'Furniture', 'Layout'].map((item, idx) => (
              <div
                key={item}
                className={`aspect-square rounded-xl glass-light dark:glass-dark p-3 flex flex-col items-center justify-center
                  transition-all duration-500
                  ${animationProgress > Math.floor(idx / 2) 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-75'
                  }
                `}
                style={{ 
                  transitionDelay: `${idx * 200}ms`,
                  transform: animationProgress > Math.floor(idx / 2) 
                    ? 'scale(1) rotate(0deg)' 
                    : `scale(0.75) rotate(${idx % 2 === 0 ? -10 : 10}deg)`
                }}
              >
                <div className="w-full h-2/3 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30 mb-2" />
                <span className="text-xs font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>
        );

      case 3: // Transformation
        return (
          <div className="relative h-full flex flex-col">
            {/* Before/After Split View */}
            <div className="relative flex-1 rounded-xl overflow-hidden border border-border/30">
              {/* Before Side */}
              <div 
                className={`absolute inset-0 transition-all duration-1000 ease-out
                  ${animationProgress > 1 ? 'clip-path-left' : 'clip-path-full'}
                `}
                style={{
                  clipPath: animationProgress > 1 ? 'inset(0 50% 0 0)' : 'inset(0 0% 0 0)',
                }}
              >
                <div className="w-full h-full bg-gradient-to-br from-muted-foreground/30 to-muted p-3">
                  {/* Messy room representation */}
                  <div className="h-full flex flex-col gap-2">
                    <div className="flex gap-2 flex-1">
                      <div className="w-1/3 bg-muted-foreground/40 rounded transform rotate-2" />
                      <div className="w-1/2 bg-muted-foreground/30 rounded transform -rotate-1" />
                      <div className="w-1/4 bg-muted-foreground/50 rounded transform rotate-3" />
                    </div>
                    <div className="flex gap-3 flex-1">
                      <div className="w-2/5 bg-muted-foreground/35 rounded transform -rotate-2" />
                      <div className="w-1/3 bg-muted-foreground/45 rounded transform rotate-1" />
                    </div>
                    <div className="h-4 flex items-center justify-center">
                      <span className="text-[10px] text-muted-foreground/70 font-medium">Cluttered & Confusing</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* After Side */}
              <div 
                className={`absolute inset-0 transition-all duration-1000 ease-out
                  ${animationProgress > 1 ? 'clip-path-right' : 'clip-path-none'}
                `}
                style={{
                  clipPath: animationProgress > 1 ? 'inset(0 0 0 50%)' : 'inset(0 100% 0 0)',
                }}
              >
                <div className="w-full h-full hero-gradient p-3">
                  {/* Organized room representation */}
                  <div className="h-full flex flex-col gap-2">
                    <div className="flex gap-2 flex-1 items-stretch">
                      <div className="w-1/3 bg-white/20 rounded-lg backdrop-blur-sm" />
                      <div className="w-2/3 bg-white/15 rounded-lg backdrop-blur-sm" />
                    </div>
                    <div className="flex gap-2 flex-1 items-stretch">
                      <div className="w-1/2 bg-white/25 rounded-lg backdrop-blur-sm" />
                      <div className="w-1/2 bg-white/20 rounded-lg backdrop-blur-sm" />
                    </div>
                    <div className="h-4 flex items-center justify-center">
                      <span className="text-[10px] text-white/90 font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Intentional & Beautiful
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Divider Line */}
              <div 
                className={`absolute top-0 bottom-0 w-0.5 bg-white shadow-lg transition-all duration-1000 z-10
                  ${animationProgress > 1 ? 'left-1/2 opacity-100' : 'left-0 opacity-0'}
                `}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <div className="flex gap-0.5">
                    <div className="w-0.5 h-3 bg-primary rounded-full" />
                    <div className="w-0.5 h-3 bg-primary rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className={`mt-3 flex justify-center transition-all duration-500
              ${animationProgress > 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
            `}>
              <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary">Transformation Complete</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const CurrentIcon = stages[currentStage].icon;

  return (
    <div className="relative">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-teal w-32 h-32 -top-10 -right-10 opacity-30" />
      <div className="hero-orb hero-orb-mustard w-24 h-24 -bottom-8 -left-8 opacity-20" />

      {/* Device frame */}
      <div className="relative glass-light-card dark:glass-dark-card rounded-3xl p-4 shadow-elegant">
        {/* Device header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <CurrentIcon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm text-foreground">{stages[currentStage].title}</p>
              <p className="text-xs text-muted-foreground">{stages[currentStage].subtitle}</p>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-destructive/50" />
            <div className="w-2 h-2 rounded-full bg-accent/50" />
            <div className="w-2 h-2 rounded-full bg-primary/50" />
          </div>
        </div>

        {/* Stage content */}
        <div className="h-56 overflow-hidden">
          {renderStageContent()}
        </div>

        {/* Progress indicators */}
        <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-border/50">
          {stages.map((stage, idx) => (
            <button
              key={stage.id}
              onClick={() => {
                setCurrentStage(idx);
                setAnimationProgress(0);
              }}
              className={`transition-all duration-300 rounded-full
                ${idx === currentStage 
                  ? 'w-8 h-2 bg-primary' 
                  : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }
              `}
              aria-label={`Go to ${stage.title}`}
            />
          ))}
        </div>
      </div>

      {/* Label */}
      <div className="text-center mt-6">
        <p className="text-sm font-semibold text-primary">Tech-Enabled Journey</p>
        <p className="text-xs text-muted-foreground">Structure meets creativity</p>
      </div>
    </div>
  );
};

export default TechEnabledDemo;
