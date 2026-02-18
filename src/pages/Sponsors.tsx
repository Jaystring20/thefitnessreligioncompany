import { HugeiconsIcon } from '@hugeicons/react';
import { Tick02Icon, ArrowRight02Icon, Download04Icon } from '@hugeicons/core-free-icons';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PartnersBar from '@/components/PartnersBar';
import { Link } from 'react-router-dom';

const tiers = [
  {
    name: 'Gold Sponsor',
    color: 'text-secondary',
    borderColor: 'border-secondary/40',
    bgGlow: 'bg-secondary/5',
    badge: 'Premium',
    benefits: [
      'Logo on all event materials & merchandise',
      'Main stage branding & mentions',
      'Branded activation zone at event',
      'Premium social media feature package',
      'VIP access for 10 guests',
      'Exclusive post-event analytics report',
      'Logo on leaderboard page header',
    ],
  },
  {
    name: 'Silver Sponsor',
    color: 'text-primary-foreground/80',
    borderColor: 'border-primary-foreground/20',
    bgGlow: 'bg-primary-foreground/5',
    badge: 'Standard',
    benefits: [
      'Logo on event banners & digital screens',
      'Social media mentions & stories',
      'Event day visibility & signage',
      'VIP access for 5 guests',
      'Logo on sponsor page',
      'Community newsletter feature',
    ],
  },
  {
    name: 'Bronze Sponsor',
    color: 'text-[hsl(25_60%_55%)]',
    borderColor: 'border-[hsl(25_60%_55%)]/20',
    bgGlow: 'bg-[hsl(25_60%_55%)]/5',
    badge: 'Community',
    benefits: [
      'Logo on sponsor page & event program',
      'Social media acknowledgment',
      'Event day brand visibility',
      'VIP access for 2 guests',
      'Community recognition',
    ],
  },
];

const Sponsors = () => {
  return (
    <>
      <InnerPageHero
        title="PARTNER WITH THE MOVEMENT"
        subtitle="Align your brand with purpose, community, and impact"
        accentWord="MOVEMENT"
      />

      {/* Why Sponsor */}
      <section className="bg-background py-16 md:py-24">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-foreground">Why <span className="text-secondary">Sponsor</span> The 2004 M00VE Experience?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { stat: '10,000+', label: 'Expected Participants' },
              { stat: '500K+', label: 'Social Media Reach' },
              { stat: '30 Days', label: 'Campaign Duration' },
            ].map((item) => {
              const ref = useScrollAnimation();
              return (
                <div key={item.label} ref={ref.ref} className={`text-center animate-on-scroll ${ref.isVisible ? 'visible' : ''}`}>
                  <p className="text-4xl md:text-5xl font-display italic text-secondary">{item.stat}</p>
                  <p className="text-muted-foreground mt-2">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-secondary">Sponsorship <span className="text-accent">Tiers</span></h2>
            <p className="text-primary-foreground/70 mt-4 max-w-2xl mx-auto">Choose the level of partnership that aligns with your brand goals and budget.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier, index) => {
              const ref = useScrollAnimation();
              return (
                <Card
                  key={tier.name}
                  ref={ref.ref}
                  className={`bg-primary-light border-2 ${tier.borderColor} animate-on-scroll ${ref.isVisible ? 'visible' : ''} ${tier.bgGlow}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className={`text-2xl ${tier.color} not-italic`}>{tier.name}</CardTitle>
                      <Badge className="bg-secondary/20 text-secondary border-secondary/30">{tier.badge}</Badge>
                    </div>
                    <CardDescription className="text-primary-foreground/50">
                      Contact us for pricing
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {tier.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-primary-foreground/80 text-sm">
                          <HugeiconsIcon icon={Tick02Icon} size={16} className={`mt-0.5 flex-shrink-0 ${tier.color}`} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full" asChild>
                      <Link to="/contact">
                        Get Started <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brochure Download */}
      <section className="bg-background py-16 md:py-24">
        <div className="section-container">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-foreground">Download The Full <span className="text-secondary">Sponsorship Brochure</span></h2>
            <p className="text-muted-foreground text-lg">Get complete details on all sponsorship tiers, audience demographics, event timeline, and partnership opportunities.</p>
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 py-6 rounded-full" asChild>
              <Link to="/contact">
                <HugeiconsIcon icon={Download04Icon} size={20} />
                Email Us for the Brochure
              </Link>
            </Button>
            <p className="text-muted-foreground/60 text-sm">Full sponsorship brochure coming soon — contact us for early access</p>
          </div>
        </div>
      </section>

      <PartnersBar />

      {/* Contact CTA */}
      <section className="bg-primary py-16 md:py-20">
        <div className="section-container text-center space-y-6">
          <h2 className="text-secondary">Interested? <span className="text-accent">Let's Talk</span></h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">Whether you're a brand, organization, or individual looking to make an impact, we'd love to explore partnership opportunities with you.</p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-6 rounded-full" asChild>
            <Link to="/contact">
              Contact Us <HugeiconsIcon icon={ArrowRight02Icon} size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Sponsors;
