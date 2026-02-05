import { Quote, Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Innerspace transformed our office completely. The process was smooth, professional, and the results exceeded our expectations. Our team loves coming to work now!",
      author: "Chinedu O.",
      role: "Business Owner",
      location: "Lagos",
      type: "Corporate Office"
    },
    {
      quote: "I was overwhelmed trying to coordinate different artisans for my new home. Innerspace gave me clear direction and handled everything. My living room finally feels like me.",
      author: "Amaka S.",
      role: "Homeowner",
      location: "Abuja",
      type: "Residential Home"
    },
    {
      quote: "As a salon owner, I needed a space that felt luxurious but welcoming. Innerspace understood my vision perfectly and created something truly special for my clients.",
      author: "Funmi T.",
      role: "Salon Owner",
      location: "Port Harcourt",
      type: "Beauty Studio"
    },
    {
      quote: "The Style Assessment helped me understand what I actually wanted. Then the consultation process made everything so clear. Best decision I made for my space!",
      author: "Tunde A.",
      role: "Homeowner",
      location: "Ibadan",
      type: "Home Interior"
    }
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Orbs */}
      <div className="hero-orb hero-orb-teal w-[400px] h-[400px] top-1/4 -left-32 opacity-25 animate-float"></div>
      <div className="hero-orb hero-orb-mustard w-[300px] h-[300px] bottom-1/4 -right-24 opacity-20 animate-float-delayed"></div>
      
      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 glass-light dark:glass-dark-card rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Star className="w-4 h-4 text-secondary fill-secondary" />
            <span className="text-sm font-medium text-foreground/80">Client Stories</span>
          </div>
          <h2 className="mb-4 animate-slide-up">Homes and Businesses Across Nigeria Trust Innerspace</h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
            See what our clients have to say about their design journey with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`glass-light-card dark:glass-dark-card rounded-2xl p-8 relative group transition-all duration-500 hover:-translate-y-2 hover:shadow-strong opacity-0 animate-slide-up`}
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Quote className="w-6 h-6 text-primary" />
              </div>

              {/* Type Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 dark:bg-secondary/20 text-secondary-dark dark:text-secondary text-xs font-semibold mb-4 border border-secondary/20 dark:border-secondary/30">
                {testimonial.type}
              </div>

              {/* Quote */}
              <p className="text-card-foreground mb-6 leading-relaxed text-lg">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-display font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>

              {/* Decorative corner gradient */}
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl from-primary/5 to-transparent dark:from-primary/10 rounded-2xl pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
