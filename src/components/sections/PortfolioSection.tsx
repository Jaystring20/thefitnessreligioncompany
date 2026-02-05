import { ArrowUpRight } from 'lucide-react';
import officeImg from '@/assets/portfolio-office.jpg';
import exteriorImg from '@/assets/portfolio-exterior.jpg';
import gymImg from '@/assets/portfolio-gym.jpg';
import salonImg from '@/assets/portfolio-salon.jpg';

const PortfolioSection = () => {
  const projects = [
    {
      title: "Office & Conference Room Interiors",
      description: "Executive spaces designed for productivity and professionalism",
      image: officeImg,
      tags: ["Corporate", "Modern"]
    },
    {
      title: "Exterior Wall Painting",
      description: "Bold, artistic finishes that transform building facades",
      image: exteriorImg,
      tags: ["Decorative", "Artistic"]
    },
    {
      title: "Gym & Home Cinema Spaces",
      description: "Functional luxury for entertainment and wellness",
      image: gymImg,
      tags: ["Luxury", "Functional"]
    },
    {
      title: "Salon & Beauty Interiors",
      description: "Stylish, welcoming environments for beauty businesses",
      image: salonImg,
      tags: ["Commercial", "Chic"]
    }
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Orbs */}
      <div className="hero-orb hero-orb-mustard w-[350px] h-[350px] -top-20 -right-20 opacity-30"></div>
      <div className="hero-orb hero-orb-teal w-[300px] h-[300px] bottom-0 -left-20 opacity-25"></div>
      
      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 glass-light dark:glass-dark-card rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="text-sm font-medium text-foreground/80">Our Work</span>
          </div>
          <h2 className="mb-4 animate-slide-up">See What's Possible for Your Space</h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
            From homes to offices, salons to gyms—explore our portfolio of intentional, beautiful interiors.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`group glass-light-card dark:glass-dark-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-strong opacity-0 animate-slide-up`}
              style={{ animationDelay: `${0.1 * (index + 1)}s`, animationFillMode: 'forwards' }}
            >
              {/* Image */}
              <div className="relative aspect-[3/2] overflow-hidden m-2 rounded-xl">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Hover Icon */}
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full glass-light dark:glass-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 dark:bg-primary/20 text-primary border border-primary/20 dark:border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-xl font-display font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
