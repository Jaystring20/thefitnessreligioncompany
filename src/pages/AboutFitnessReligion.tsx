import InnerPageHero from '@/components/sections/InnerPageHero';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  FlashIcon,
  ArrowRight02Icon,
  HeartCheckIcon,
  UserGroupIcon,
  RunningShoesIcon,
  Target02Icon,
  GlobalIcon,
  LaurelWreathFirst01Icon,
} from '@hugeicons/core-free-icons';

const pillars = [
  {
    icon: UserGroupIcon,
    title: 'Community First',
    description:
      'We believe fitness is a collective experience. Every class, every event, every challenge is designed to build belonging — across cities, cultures, and backgrounds.',
  },
  {
    icon: RunningShoesIcon,
    title: 'Movement as Culture',
    description:
      'At Fitness Religion, movement is a lifestyle — woven into urban culture, daily habits, and personal identity. We celebrate the fusion of fitness with music, art, and community expression.',
  },
  {
    icon: Target02Icon,
    title: 'Purpose-Driven',
    description:
      'Our work is aligned with UN SDG Goal 3: Good Health & Well-Being. We create structured, accessible programmes that inspire lasting behaviour change — not just short-term results.',
  },
];

const whatWeDo = [
  {
    icon: FlashIcon,
    title: 'Fitness Events & Experiences',
    description:
      'From large-scale community challenges to intimate wellness sessions, we curate transformative experiences that bring people together through movement.',
  },
  {
    icon: GlobalIcon,
    title: 'Corporate Wellness',
    description:
      'We partner with organisations to embed wellness into workplace culture — with tailored fitness programmes, nutrition workshops, and team-building events.',
  },
  {
    icon: LaurelWreathFirst01Icon,
    title: 'Partnerships & Innovation',
    description:
      'We build ecosystems for brands, sponsors, and institutions to engage communities through the universal language of health and movement.',
  },
  {
    icon: HeartCheckIcon,
    title: 'Community Health Education',
    description:
      'Beyond physical training, we educate communities on nutrition, mental health, and sustainable wellness — arming people with knowledge that outlasts any programme.',
  },
];

const AboutFitnessReligion = () => {
  const missionRef = useScrollAnimation();
  const pillarsRef = useScrollAnimation();
  const whatWeDoRef = useScrollAnimation();

  return (
    <>
      <InnerPageHero
        title="ABOUT FITNESS RELIGION"
        subtitle="We are a movement, not just a gym. We are a community built on the belief that fitness is a way of life."
        accentWord="RELIGION"
      />

      {/* Mission Section */}
      <section className="bg-background py-20 md:py-28">
        <div
          ref={missionRef.ref}
          className={`section-container animate-on-scroll ${missionRef.isVisible ? 'visible' : ''}`}
        >
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold">Who We Are</p>
            <h2 className="text-foreground">
              Fitness is a <span className="text-secondary">Way of Life</span>
            </h2>
            <div className="w-16 h-0.5 bg-secondary mx-auto" />
            <p className="text-muted-foreground text-lg leading-relaxed">
              Fitness Religion Company was founded on a simple but radical idea: that fitness should not be a privilege or a punishment — it should be a joyful, communal, and deeply human practice. We are Lagos-born, Nigeria-rooted, and globally inspired.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Dr. Kenneth Cooper said it best: <em className="text-foreground/80">"We do not stop exercising because we grow old; we grow old because we stop exercising."</em> This is the philosophy we live by — and the one we bring to every person, every community, and every city we touch.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Today, less than 5% of adults get 30 minutes of physical activity per day. The annual cost of obesity is projected to reach $1.2 trillion. We exist to change those numbers — one community, one challenge, one movement at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="bg-primary py-20 md:py-28">
        <div
          ref={pillarsRef.ref}
          className={`section-container animate-on-scroll ${pillarsRef.isVisible ? 'visible' : ''}`}
        >
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">Our Foundation</p>
            <h2 className="text-primary-foreground">
              Three <span className="text-accent">Pillars</span> We Stand On
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="group depth-card bg-background/5 rounded-2xl p-8 border border-secondary/10 hover:border-secondary/30 transition-all duration-300 cursor-default"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors duration-300">
                  <HugeiconsIcon icon={pillar.icon} size={22} className="text-secondary" />
                </div>
                {/* Accent top line */}
                <div className="w-8 h-0.5 bg-secondary mb-4 group-hover:w-14 transition-all duration-300" />
                <h3 className="text-xl text-primary-foreground not-italic font-display tracking-tight mb-3">
                  {pillar.title}
                </h3>
                <p className="text-primary-foreground/60 leading-relaxed text-sm md:text-base">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-background py-20 md:py-28">
        <div
          ref={whatWeDoRef.ref}
          className={`section-container animate-on-scroll ${whatWeDoRef.isVisible ? 'visible' : ''}`}
        >
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-4">What We Do</p>
            <h2 className="text-foreground">
              How We <span className="text-secondary">Show Up</span>
            </h2>
            <div className="w-16 h-0.5 bg-secondary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {whatWeDo.map((item, index) => (
              <div
                key={item.title}
                className="group flex gap-5 p-6 rounded-2xl border border-border hover:border-secondary/30 bg-card transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                  <HugeiconsIcon icon={item.icon} size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-base font-display not-italic font-bold text-foreground mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                className="group bg-accent hover:bg-accent/90 text-accent-foreground font-black px-8 py-6 rounded-full border-2 border-accent uppercase tracking-wide text-sm"
                asChild
              >
                <Link to="/challenge" className="flex items-center gap-2">
                  <HugeiconsIcon icon={FlashIcon} size={18} />
                  Join the M00VE
                  <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary/10 font-bold px-8 py-6 rounded-full uppercase tracking-wide text-sm"
                asChild
              >
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutFitnessReligion;
