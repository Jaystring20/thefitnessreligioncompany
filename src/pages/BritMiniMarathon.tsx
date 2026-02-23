import { Link } from 'react-router-dom';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CalendarBlank, MapPin, ImageSquare } from '@phosphor-icons/react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

const BritMiniMarathon = () => {
  const summaryAnim = useScrollAnimation();

  return (
    <>
      <InnerPageHero
        title="BRIT MINI MARATHON"
        accentWord="MARATHON"
        subtitle="April 2025 · Lagos, Nigeria"
      />

      <section className="bg-primary py-16 md:py-24">
        <div className="section-container">
          {/* Back link */}
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-accent transition-colors mb-10"
          >
            <ArrowLeft size={16} weight="bold" /> Back to Events
          </Link>

          {/* Summary */}
          <div
            ref={summaryAnim.ref}
            className={`max-w-3xl mx-auto mb-20 animate-on-scroll ${summaryAnim.isVisible ? 'visible' : ''}`}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="secondary" className="font-semibold">Past Event</Badge>
              <span className="flex items-center gap-1.5 text-sm text-primary-foreground/60">
                <CalendarBlank size={16} weight="duotone" /> April 2025
              </span>
              <span className="flex items-center gap-1.5 text-sm text-primary-foreground/60">
                <MapPin size={16} weight="duotone" /> Lagos, Nigeria
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight mb-6">
              A Day of <span className="text-accent">Movement</span> & Community
            </h2>
            <div className="space-y-4 text-primary-foreground/70 text-lg leading-relaxed">
              <p>
                The Brit Mini Marathon brought together runners, fitness enthusiasts, and families for a day of high-energy movement across Lagos. From sprint showdowns to plank challenges, every moment was packed with excitement.
              </p>
              <p>
                Participants competed across multiple categories while DJs kept the energy alive, coaches pushed limits, and the community showed up in full force. It was more than a race — it was a celebration of what happens when a city moves together.
              </p>
            </div>
          </div>

          {/* Gallery coming soon placeholder */}
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ImageSquare size={64} weight="duotone" className="text-primary-foreground/20 mb-4" />
            <h3 className="text-xl font-bold text-primary-foreground/40 mb-2">Gallery Coming Soon</h3>
            <p className="text-primary-foreground/30 max-w-md">
              Photos and videos from the Brit Mini Marathon will be added here soon. Stay tuned!
            </p>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-primary-foreground/60 mb-6 text-lg italic">
              Ready for the next one?
            </p>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold border-2 border-accent">
              <a href="/challenge#register">Register for 2004 M00VE</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default BritMiniMarathon;
