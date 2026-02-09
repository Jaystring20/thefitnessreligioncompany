import InnerPageHero from '@/components/sections/InnerPageHero';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import qshelterLogo from '@/assets/logos/qshelter-logo.png';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.jpg';
import estatesLogo from '@/assets/logos/2004-estate-logo.jpg';
import dchLogo from '@/assets/logos/dch-logo.png';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const partners = [
  {
    name: 'Fitness Religion',
    role: 'The Engine — Event Host',
    description: 'Fitness Religion is the driving force behind the 2004 M00VE Experience. As the event host, they bring the energy, the community, and the infrastructure to make this movement a reality.',
    logo: fitnessReligionLogo,
  },
  {
    name: 'QShelter',
    role: 'The Anchor — Headline Sponsor',
    description: 'QShelter stands as the headline sponsor and anchor partner, providing the foundational support that makes this campaign possible. Their commitment to community upliftment aligns perfectly with the mission of the 2004 M00VE Experience.',
    logo: qshelterLogo,
  },
  {
    name: '2004 Estate',
    role: 'The Vision — Visionary Partner',
    description: '2004 Estate brings the vision and legacy to this campaign. Rooted in community development and forward-thinking initiatives, they are the heartbeat of why this movement exists.',
    logo: estatesLogo,
  },
  {
    name: 'Digital Creatives Hub',
    role: 'The Strategy — Creative Partner',
    description: 'Digital Creatives Hub is the strategic and creative mind behind the campaign identity, digital presence, and brand storytelling that brings the 2004 M00VE Experience to life.',
    logo: dchLogo,
  },
];

const About = () => {
  const storyRef = useScrollAnimation();
  
  return (
    <>
      <InnerPageHero
        title="ABOUT THE M00VE EXPERIENCE"
        subtitle="The story behind the movement that's changing lives"
        accentWord="M00VE"
      />

      {/* Story Section */}
      <section className="bg-background py-16 md:py-24">
        <div
          ref={storyRef.ref}
          className={`section-container animate-on-scroll ${storyRef.isVisible ? 'visible' : ''}`}
        >
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-secondary">
              What is <span className="text-accent">THE 2004 M00VE EXPERIENCE</span>?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The 2004 M00VE Experience is more than a fitness challenge — it's a cultural movement. Born from the vision of 2004 Estate and powered by Fitness Religion, this campaign brings together thousands of participants to push their limits, build healthy habits, and create lasting community impact.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Over 30 days, participants commit to daily movement — walking, running, cycling — while tracking their progress, competing on the leaderboard, and earning rewards. It's fitness meets community, powered by purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-secondary">The People Behind <span className="text-accent">The Movement</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partners.map((partner, index) => {
              const cardRef = useScrollAnimation();
              return (
                <div
                  key={partner.name}
                  ref={cardRef.ref}
                  className={`bg-primary-light rounded-2xl p-8 border border-secondary/10 animate-on-scroll ${cardRef.isVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="w-16 h-16 rounded-xl object-cover bg-primary-foreground/10"
                    />
                    <div>
                      <h3 className="text-xl text-primary-foreground not-italic">{partner.name}</h3>
                      <p className="text-accent text-sm font-semibold">{partner.role}</p>
                    </div>
                  </div>
                  <p className="text-primary-foreground/70 leading-relaxed">{partner.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 flex flex-wrap gap-4 justify-center">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-6 rounded-full" asChild>
              <Link to="/contact">Join The Movement</Link>
            </Button>
            <Button variant="outline" className="border-2 border-secondary text-secondary hover:bg-secondary/10 font-bold px-8 py-6 rounded-full" asChild>
              <Link to="/sponsors">Explore Sponsorship</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
