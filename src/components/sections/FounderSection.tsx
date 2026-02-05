import { Award, Heart, Leaf } from 'lucide-react';

const FounderSection = () => {
  return (
    <section className="bg-muted/30">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-strong overflow-hidden">
            <div className="grid md:grid-cols-[300px,1fr] gap-8 p-8 md:p-12">
              {/* Founder Avatar */}
              <div className="flex justify-center md:justify-start">
                <div className="relative">
                  <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-teal">
                    <div className="text-white text-center">
                      <div className="text-6xl mb-2">👩🏾‍🎨</div>
                      <p className="text-xs font-semibold opacity-80">Founder & Creative Director</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-display font-bold mb-2">
                    Meet the Founder: Ayomide Elizabeth Temidayo
                  </h3>
                  <p className="text-muted-foreground">
                    Creative Director & Principal Designer
                  </p>
                </div>

                <div className="space-y-4 text-muted-foreground">
                  <p>
                    With a background in both Industrial Chemistry and Interior Design, 
                    Ayomide brings a unique blend of technical precision and creative vision 
                    to every project. Her approach is grounded in the belief that great design 
                    should be timeless, functional, and sustainable.
                  </p>
                  <p>
                    Detail-oriented and client-focused, she's passionate about creating interiors 
                    that don't just look beautiful—they support and elevate daily life. From the 
                    smallest decorative element to full-scale transformations, Ayomide ensures 
                    every choice is intentional and meaningful.
                  </p>
                </div>

                {/* Values */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-semibold">Detail-Oriented</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary-dark">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm font-semibold">Client-Focused</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground">
                    <Leaf className="w-4 h-4" />
                    <span className="text-sm font-semibold">Sustainable</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
