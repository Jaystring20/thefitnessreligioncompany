 import { HugeiconsIcon } from '@hugeicons/react';
 import { QuoteDownIcon, StarIcon } from '@hugeicons/core-free-icons';

const TestimonialsSection = () => {
  const testimonials = [
    {
       quote: "I used to be the person who quit everything by week two. Gym memberships I never used. Diets I abandoned. Then I joined #2004M00VE. By day 20, something clicked. I'm on a 47-day streak now—I'm no longer the person who quits.",
       author: "Chioma A.",
       role: "UNILAG Student",
      location: "Lagos",
       type: "Identity Shift"
    },
    {
       quote: "2004 steps felt impossible at first. I work 12-hour days. But I learned that 2004 isn't one more thing—it's the thing that makes everything else work. I've lost 7kg but the real win? I've gained a community.",
       author: "Tunde O.",
       role: "Entrepreneur",
       location: "Lagos",
       type: "Ripple Effect"
    },
    {
       quote: "My 8-year-old son now asks me every evening, 'Daddy, you do your 2004 today?' That question alone is worth more than any weight I could lose. I'm modeling discipline for my children. I'm building a legacy.",
       author: "Amaka N.",
       role: "Civil Servant",
       location: "Abuja",
       type: "Legacy Builder"
    },
    {
       quote: "When you show up for 2004 every day, discipline spreads. I started showing up differently at work, for my marriage, for my family. This thing pass gym. It's about who you become when nobody is watching.",
       author: "Emeka K.",
       role: "Business Owner",
      location: "Ibadan",
       type: "Life Transformation"
    }
  ];

  return (
    <section className="relative overflow-hidden cinematic-vignette">
      {/* Background Orbs */}
       <div className="surreal-orb surreal-orb-lime w-[500px] h-[500px] top-1/4 -left-40 opacity-40 animate-float"></div>
       <div className="surreal-orb surreal-orb-coral w-[400px] h-[400px] bottom-1/4 -right-32 opacity-30 animate-float-delayed"></div>
       <div className="absolute inset-0 gradient-mesh opacity-40"></div>
      
      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto">
           <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-4 py-2 mb-6 animate-fade-in">
             <HugeiconsIcon icon={StarIcon} size={16} className="text-secondary" />
             <span className="text-sm font-semibold">Real Transformation Stories</span>
          </div>
           <h2 className="mb-4 animate-slide-up">Real People. Real Transformation. Real Nigeria.</h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
             See what happens when ordinary Nigerians commit to 2004 every single day.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
               className="surreal-card rounded-2xl p-8 relative group transition-all duration-500 opacity-0 animate-slide-up depth-card"
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
              {/* Quote Icon */}
               <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 surreal-glow">
                  <HugeiconsIcon icon={QuoteDownIcon} size={24} className="text-secondary" />
              </div>

              {/* Type Badge */}
               <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 text-secondary text-xs font-semibold mb-4 neon-highlight">
                {testimonial.type}
              </div>

              {/* Quote */}
               <p className="text-card-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                 <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-secondary font-display text-xl group-hover:scale-110 transition-transform duration-300">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">{testimonial.author}</p>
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
