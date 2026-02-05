import communityImg from '@/assets/community-workshop.jpg';
import { Sparkles } from 'lucide-react';

const CommunitySection = () => {
  return (
    <section>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
              <img 
                src={communityImg} 
                alt="Creative workshop with diverse participants"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary-dark font-semibold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Our Mission</span>
            </div>

            <h2>
              More Than Décor: A Studio Committed to Creativity and Empowerment
            </h2>

            <div className="space-y-4 text-muted-foreground">
              <p>
                At Innerspace, we believe good design has the power to transform not just spaces, 
                but lives. That's why we go beyond client projects to offer decorative painting 
                classes and design seminars—especially for women.
              </p>
              <p>
                Our workshops are spaces for creativity, skill-building, and empowerment. 
                We're committed to fostering a community where people can discover their 
                design potential and gain practical skills for personal or professional growth.
              </p>
              <p className="font-semibold text-foreground">
                Creativity • Empowerment • Sustainability
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
