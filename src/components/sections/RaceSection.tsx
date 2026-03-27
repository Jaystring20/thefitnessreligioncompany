import { HugeiconsIcon } from '@hugeicons/react';
import {
  Award01Icon,
  ArrowRight02Icon,
  Location01Icon,
  Timer01Icon,
  Calendar03Icon,
} from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const maleCategory = [
  { place: '1st', amount: '₦1,500,000', emoji: '🥇' },
  { place: '2nd', amount: '₦1,000,000', emoji: '🥈' },
  { place: '3rd', amount: '₦500,000', emoji: '🥉' },
];

const femaleCategory = [
  { place: '1st', amount: '₦1,500,000', emoji: '🥇' },
  { place: '2nd', amount: '₦1,000,000', emoji: '🥈' },
  { place: '3rd', amount: '₦500,000', emoji: '🥉' },
];

const terrains = [
  {
    emoji: '🛣️',
    title: 'Road',
    description: 'Urban asphalt through the heart of Lekki — fast, flat, and unforgiving.',
  },
  {
    emoji: '🌿',
    title: 'Trail',
    description: 'Off-road stretches that test your footing, grit, and endurance.',
  },
  {
    emoji: '🌉',
    title: 'Bridge / Overpass',
    description: 'Elevation changes that reward the prepared and punish the complacent.',
  },
  {
    emoji: '🏖️',
    title: 'Sand',
    description: 'Coastal sand sections — where raw power separates the pack.',
  },
];

const raceFaqs = [
  {
    question: 'What is the race distance?',
    answer:
      'The 22K 4 GLORY is a 22km endurance race through multiple terrains in the Lekki corridor.',
  },
  {
    question: 'What terrains will I run on?',
    answer:
      'You\'ll tackle 3–4 terrain types: paved road, trail, bridge/overpass, and sand. Each terrain tests a different aspect of your fitness.',
  },
  {
    question: 'What time does the race start?',
    answer:
      'Gates open at 7:00 AM. The race flag-off is at 8:00 AM sharp. Arrive early for check-in and warm-up.',
  },
  {
    question: 'Is there a cutoff time?',
    answer:
      'Yes. Runners must complete the course within 3 hours of the flag-off. Marshals will be positioned at checkpoints along the route.',
  },
  {
    question: 'What do I need to bring on race day?',
    answer:
      'Your race bib (provided at registration), comfortable running shoes suitable for mixed terrain, a water bottle, and energy snacks. Avoid new shoes on race day.',
  },
  {
    question: 'Are there water stations on the route?',
    answer:
      'Yes. Hydration stations are placed every 4–5 km along the route, stocked with water and electrolytes.',
  },
  {
    question: 'How do I register for the race?',
    answer:
      'Register through the official 2004 M00VE Experience website at mooveexperience.ng/register. The race registration is part of the Main Event sign-up.',
  },
  {
    question: 'Is the race open to all fitness levels?',
    answer:
      'The 22K 4 GLORY is designed for intermediate to advanced runners. If you\'re new to distance running, we recommend starting with the 30-day Steps Challenge to build your base.',
  },
];

const RaceSection = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: prizeRef, isVisible: prizeVisible } = useScrollAnimation();
  const { ref: terrainRef, isVisible: terrainVisible, getDelay: getTerrainDelay } = useStaggerAnimation(4, 150);
  const { ref: routeRef, isVisible: routeVisible } = useScrollAnimation();
  const { ref: faqRef, isVisible: faqVisible } = useScrollAnimation();

  return (
    <section id="race" className="relative bg-primary overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      {/* ─── HERO BANNER ─── */}
      <div className="relative z-10 py-24 md:py-32">
        <div
          ref={heroRef}
          className={`section-container !py-0 text-center transition-all duration-700 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-semibold text-xs tracking-widest uppercase mb-6">
            <HugeiconsIcon icon={Award01Icon} size={16} />
            <span>D-Day Main Event</span>
          </div>

          <h2 className="font-display text-6xl md:text-8xl lg:text-9xl text-primary-foreground tracking-tight mb-4">
            22K <span className="text-accent">4</span> GLORY
          </h2>

          <p className="text-xl md:text-2xl text-primary-foreground/70 font-medium max-w-2xl mx-auto mb-8">
            Run for Glory. Run 3–4 Terrains.
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={Location01Icon} size={20} className="text-accent" />
              <span className="text-sm font-bold">22 KM</span>
            </div>
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={Calendar03Icon} size={20} className="text-accent" />
              <span className="text-sm font-bold">April 18, 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={Timer01Icon} size={20} className="text-accent" />
              <span className="text-sm font-bold">Flag-off 8:00 AM</span>
            </div>
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={Location01Icon} size={20} className="text-accent" />
              <span className="text-sm font-bold">Lekki, Lagos</span>
            </div>
          </div>

          <div className="w-24 h-0.5 bg-accent mx-auto mt-10" />

          <p className="text-primary-foreground/50 text-base md:text-lg max-w-3xl mx-auto mt-8 leading-relaxed">
            A 22-kilometre endurance race through the Lekki corridor — across road, trail, bridge, and sand. 
            This isn't a jog. It's a statement. The 22K 4 GLORY tests every dimension of your fitness across 
            3–4 brutal terrains, and rewards the best with ₦6,000,000 in cash prizes.
          </p>
        </div>
      </div>

      {/* ─── PRIZE POOL ─── */}
      <div className="relative z-10 py-16 md:py-24 bg-primary-foreground/[0.03]">
        <div
          ref={prizeRef}
          className={`section-container !py-0 transition-all duration-700 ${
            prizeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/40 font-bold mb-3">
              Total Prize Pool
            </p>
            <p
              className="font-display text-5xl md:text-7xl text-secondary"
              style={{ textShadow: '0 0 30px hsl(42 70% 55% / 0.25)' }}
            >
              ₦6,000,000
            </p>
            <p className="text-primary-foreground/50 text-sm mt-2 uppercase tracking-widest font-semibold">
              In Cash Prizes
            </p>
          </div>

          {/* Male / Female categories side by side */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Male */}
            <div className="rounded-2xl border-2 border-accent/20 bg-accent/5 p-8">
              <p className="text-center text-xs uppercase tracking-[0.2em] text-accent font-bold mb-6">
                🏃‍♂️ Male Category
              </p>
              <div className="space-y-4">
                {maleCategory.map((prize) => (
                  <div
                    key={prize.place}
                    className="flex items-center justify-between py-3 px-4 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{prize.emoji}</span>
                      <span className="text-primary-foreground/60 font-bold text-sm uppercase tracking-wider">
                        {prize.place} Place
                      </span>
                    </div>
                    <span className="font-display text-2xl text-secondary">{prize.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Female */}
            <div className="rounded-2xl border-2 border-accent/20 bg-accent/5 p-8">
              <p className="text-center text-xs uppercase tracking-[0.2em] text-accent font-bold mb-6">
                🏃‍♀️ Female Category
              </p>
              <div className="space-y-4">
                {femaleCategory.map((prize) => (
                  <div
                    key={prize.place}
                    className="flex items-center justify-between py-3 px-4 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{prize.emoji}</span>
                      <span className="text-primary-foreground/60 font-bold text-sm uppercase tracking-wider">
                        {prize.place} Place
                      </span>
                    </div>
                    <span className="font-display text-2xl text-secondary">{prize.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="btn-hero bg-accent hover:bg-accent/90 text-accent-foreground font-black text-base px-10 py-6 rounded-xl border-2 border-accent group"
              asChild
            >
              <a href="https://www.mooveexperience.ng/register" target="_blank" rel="noopener noreferrer">
                REGISTER FOR THE RACE
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={20}
                  className="ml-2 transition-transform group-hover:translate-x-2"
                />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* ─── TERRAIN CARDS ─── */}
      <div className="relative z-10 py-16 md:py-24">
        <div className="section-container !py-0">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/40 font-bold mb-3">
              Multi-Terrain Challenge
            </p>
            <h3 className="text-3xl md:text-4xl font-display text-primary-foreground">
              4 Terrains. 1 Champion.
            </h3>
          </div>

          <div
            ref={terrainRef}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {terrains.map((terrain, index) => (
              <div
                key={terrain.title}
                className={`rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 text-center transition-all duration-500 hover:border-accent/40 hover:bg-accent/5 ${
                  terrainVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={getTerrainDelay(index)}
              >
                <span className="text-4xl mb-4 block">{terrain.emoji}</span>
                <p className="font-bold text-primary-foreground text-lg mb-2">{terrain.title}</p>
                <p className="text-primary-foreground/50 text-sm leading-relaxed">
                  {terrain.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── RACE ROUTE MAP ─── */}
      <div className="relative z-10 py-16 md:py-20">
        <div
          ref={routeRef}
          className={`section-container !py-0 transition-all duration-700 ${
            routeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/40 font-bold mb-3">
              Official Course
            </p>
            <h3 className="text-3xl md:text-4xl font-display text-primary-foreground mb-2">
              Race Route Map
            </h3>
            <p className="text-primary-foreground/50 text-sm max-w-lg mx-auto">
              22km from Monastery Road, Sangotedo — through coastal roads and neighboring villages — finishing at Novare Lekki Mall.
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-2xl border border-primary-foreground/10 overflow-hidden bg-primary-foreground/5">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d31720.0!2d3.54!3d6.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e2!4m5!1s0x103bf7b4f5a0c0d1%3A0x1!2sMonastery+Road%2C+Sangotedo%2C+Lagos!3m2!1d6.4667!2d3.5433!4m5!1s0x103bf02c1d3e8d75%3A0x5f98a6b5b7e8e8e8!2sNovare+Lekki+Mall%2C+Sangotedo%2C+Lagos!3m2!1d6.4512!2d3.5361!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="22K 4 GLORY Race Route — Monastery Road to Novare Mall"
              className="w-full"
            />
          </div>

          <div className="max-w-4xl mx-auto mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Start', value: 'Monastery Rd, Sangotedo', icon: '🏁' },
              { label: 'Terrain', value: 'Road · Trail · Sand', icon: '🗺️' },
              { label: 'Distance', value: '22 Kilometres', icon: '📏' },
              { label: 'Finish', value: 'Novare Lekki Mall', icon: '🏆' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-4 text-center"
              >
                <span className="text-2xl block mb-1">{item.icon}</span>
                <p className="text-primary-foreground/40 text-[10px] uppercase tracking-widest font-bold mb-1">
                  {item.label}
                </p>
                <p className="text-primary-foreground text-sm font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-primary-foreground/30 text-xs mt-6 italic">
            Approximate route shown. The official detailed course map will be updated closer to race day.
          </p>
        </div>
      </div>

      {/* ─── RACE FAQ ─── */}
      <div className="relative z-10 py-16 md:py-24 bg-primary-foreground/[0.03]">
        <div className="section-container !py-0">
          <div
            ref={faqRef}
            className={`max-w-3xl mx-auto transition-all duration-700 ${
              faqVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/40 font-bold mb-3">
                Race Day Info
              </p>
              <h3 className="text-3xl md:text-4xl font-display text-primary-foreground">
                Everything You Need to Know
              </h3>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {raceFaqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`race-faq-${index}`}
                  className="border border-primary-foreground/10 rounded-xl px-6 bg-primary-foreground/5 data-[state=open]:border-accent/30"
                >
                  <AccordionTrigger className="text-primary-foreground font-semibold text-left hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-primary-foreground/60 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RaceSection;
