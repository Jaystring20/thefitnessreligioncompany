import { HugeiconsIcon } from '@hugeicons/react';
import { QuoteDownIcon, UserGroupIcon } from '@hugeicons/core-free-icons';
import StatCounter from '@/components/StatCounter';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const TestimonialsSection = () => {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: testimonialsRef, isVisible: testimonialsVisible, getDelay } = useStaggerAnimation(4, 150);

  const testimonials = [
    {
      quote: "I used to be the person who quit everything by week two. Then I joined #2004M00VE. By day 20, something clicked. I'm on a 47-day streak now—I'm no longer the person who quits.",
      author: "Chioma A.",
      role: "UNILAG Student",
      location: "Lagos"
    },
    {
      quote: "2004 steps felt impossible at first. I work 12-hour days. But I learned that 2004 isn't one more thing—it's the thing that makes everything else work. I've lost 7kg but the real win? I've gained a community.",
      author: "Tunde O.",
      role: "Entrepreneur",
      location: "Lagos"
    },
    {
      quote: "My 8-year-old son now asks me every evening, 'Daddy, you do your 2004 today?' That question alone is worth more than any weight I could lose. I'm modeling discipline for my children.",
      author: "Amaka N.",
      role: "Civil Servant",
      location: "Abuja"
    },
    {
      quote: "When you show up for 2004 every day, discipline spreads. I started showing up differently at work, for my marriage, for my family. This thing pass gym.",
      author: "Emeka K.",
      role: "Business Owner",
      location: "Ibadan"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background orbs */}
      <div className="surreal-orb surreal-orb-teal w-[400px] h-[400px] -top-32 -left-32 opacity-15 animate-float-slow" />
      <div className="surreal-orb surreal-orb-coral w-[350px] h-[350px] bottom-0 -right-32 opacity-20 animate-parallax" />
      
      <div className="section-container relative z-10">
        {/* Stats Bar */}
        <div 
          ref={statsRef}
          className={`flex flex-wrap justify-center gap-8 md:gap-16 mb-16 transition-all duration-700 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center hover-scale">
            <div className="font-display text-5xl md:text-6xl text-secondary">
              <StatCounter end={10000} suffix="+" />
            </div>
            <p className="text-muted-foreground mt-2">Ambassadors Joining</p>
          </div>
          <div className="text-center hover-scale">
            <div className="font-display text-5xl md:text-6xl text-secondary">
              <StatCounter end={30} />
            </div>
            <p className="text-muted-foreground mt-2">Day Challenge</p>
          </div>
          <div className="text-center hover-scale">
            <div className="font-display text-5xl md:text-6xl text-secondary">
              <StatCounter end={47} />
            </div>
            <p className="text-muted-foreground mt-2">Longest Streak</p>
          </div>
        </div>

        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary rounded-full px-4 py-2 mb-6">
            <HugeiconsIcon icon={UserGroupIcon} size={16} className="text-primary-foreground" />
            <span className="text-sm font-semibold text-primary-foreground">Built by Discipline. Backed by Community.</span>
          </div>
          <h2 className="mb-4 text-primary">
            Real People. <span className="text-secondary">Real Transformation.</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div ref={testimonialsRef} className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-card rounded-2xl p-8 relative group shadow-lg hover-lift transition-all duration-700 ${
                testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={getDelay(index)}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <HugeiconsIcon icon={QuoteDownIcon} size={20} className="text-secondary-foreground" />
              </div>

              {/* Quote */}
              <p className="text-foreground/80 mb-6 leading-relaxed text-lg">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-display text-xl group-hover:scale-110 transition-transform duration-300">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
