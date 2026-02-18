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
  InstagramIcon,
} from '@hugeicons/core-free-icons';
import CommunitySection from '@/components/sections/CommunitySection';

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

const instagramAccounts = [
  {
    handle: '@fitnessreligionng',
    url: 'https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr',
    bio: 'The official home of the Fitness Religion movement in Nigeria. Fitness events, community challenges & transformation.',
    label: 'Main Brand',
  },
  {
    handle: '@novarefitnesscommunity',
    url: 'https://www.instagram.com/novarefitnesscommunity',
    bio: 'Your community hub for the Novare Fitness experience — workouts, motivation, and movement for everyone.',
    label: 'Community Page',
  },
];

// Decorative Instagram grid placeholder squares
const InstagramGridPlaceholder = () => (
  <div className="grid grid-cols-3 gap-1 my-5">
    {Array.from({ length: 9 }).map((_, i) => (
      <div
        key={i}
        className="aspect-square rounded-sm"
        style={{
          background: `linear-gradient(135deg, hsl(var(--secondary) / ${0.08 + i * 0.025}), hsl(var(--accent) / ${0.06 + i * 0.02}))`,
        }}
      />
    ))}
  </div>
);

const AboutFitnessReligion = () => {
  const missionRef = useScrollAnimation();
  const pillarsRef = useScrollAnimation();
  const whatWeDoRef = useScrollAnimation();
  const founderRef = useScrollAnimation();
  const instagramRef = useScrollAnimation();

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
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors duration-300">
                  <HugeiconsIcon icon={pillar.icon} size={22} className="text-secondary" />
                </div>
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
        </div>
      </section>

      {/* ── NEW: Founding Partner ───────────────────────────────── */}
      <section className="bg-primary py-20 md:py-32 relative overflow-hidden">
        {/* Subtle top/bottom rules */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />

        <div
          ref={founderRef.ref}
          className={`section-container transition-all duration-700 ${
            founderRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Section label */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-xs font-bold tracking-[0.4em] text-secondary uppercase">Founding Partner</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h2 className="text-primary-foreground">
              The <span className="text-secondary italic">Heartbeat</span> Behind the Movement
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
          </div>

          {/* Two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* LEFT — Reel showcase panel */}
            <div className="flex flex-col gap-4">
              {/* Reel showcase: phone frame + decorative sidebar on desktop */}
              <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-4 items-start">

                {/* Phone frame + reel */}
                <div className="flex flex-col items-center lg:items-start gap-3">
                  <p className="text-xs font-bold tracking-[0.3em] text-secondary/60 uppercase self-start">Featured Reel</p>
                  {/* Phone mockup frame */}
                  <div
                    className="relative rounded-[2rem] overflow-hidden border-2 border-secondary/30 bg-black group transition-all duration-300"
                    style={{
                      width: '220px',
                      boxShadow: '0 8px 40px -8px hsl(var(--secondary) / 0.25), 0 0 0 1px hsl(var(--secondary) / 0.08)',
                    }}
                  >
                    {/* Phone notch bar */}
                    <div className="flex items-center justify-center py-2 bg-black/80">
                      <div className="w-16 h-1 rounded-full bg-white/10" />
                    </div>
                    {/* Clipped iframe */}
                    <div className="overflow-hidden" style={{ height: '380px' }}>
                      <div style={{ marginTop: '-55px', marginBottom: '-75px' }}>
                        <iframe
                          src="https://www.instagram.com/reel/DSabSObjMql/embed/"
                          allowFullScreen
                          scrolling="no"
                          style={{
                            width: '220px',
                            height: '510px',
                            border: 'none',
                            display: 'block',
                          }}
                          title="Coach Graham — Featured Reel"
                        />
                      </div>
                    </div>
                    {/* Phone bottom bar */}
                    <div className="flex items-center justify-center py-2 bg-black/80">
                      <div className="w-24 h-1 rounded-full bg-white/10" />
                    </div>
                    {/* Neon glow on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[2rem]"
                      style={{ boxShadow: 'inset 0 0 0 2px hsl(var(--secondary) / 0.4)' }}
                    />
                  </div>
                </div>

                {/* Decorative sidebar — shown beside reel on desktop, below on mobile */}
                <div className="flex flex-col gap-4 justify-between h-full">
                  {/* Instagram account pill */}
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
                    >
                      <HugeiconsIcon icon={InstagramIcon} size={14} className="text-white" />
                    </div>
                    <div>
                      <p className="text-primary-foreground text-xs font-bold leading-none">Fitness Religion</p>
                      <p className="text-secondary/70 text-[10px] tracking-wide">@fitnessreligionng</p>
                    </div>
                  </div>

                  {/* Pull-quote */}
                  <div className="py-3 border-l-2 border-secondary/50 pl-3">
                    <p className="font-display text-primary-foreground text-lg not-italic font-black leading-tight tracking-tight">
                      "Movement is our culture."
                    </p>
                    <p className="text-secondary/60 text-[10px] tracking-widest uppercase mt-1">— Coach Graham</p>
                  </div>

                  {/* 2×2 community photo collage */}
                  <div className="grid grid-cols-2 gap-1.5 flex-1">
                    {[
                      '/src/assets/community/community-smile.jpg',
                      '/src/assets/community/community-leap.jpg',
                      '/src/assets/community/community-mc-jump.jpg',
                      '/src/assets/community/community-crew.jpg',
                    ].map((src, i) => (
                      <div key={i} className="aspect-square rounded-lg overflow-hidden border border-secondary/10">
                        <img
                          src={src}
                          alt={`Community moment ${i + 1}`}
                          className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Stats strip */}
                  <div className="flex flex-col gap-1 pt-1">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      <p className="text-primary-foreground/60 text-[10px] tracking-wide uppercase font-bold">Community First</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <p className="text-primary-foreground/60 text-[10px] tracking-wide uppercase font-bold">Lagos-Born · Nigeria-Rooted</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — Bio */}
            <div className="flex flex-col justify-center gap-6 lg:pt-4">
              {/* Compact GOL avatar badge above name */}
              <div className="flex items-center gap-3">
                <div
                  className="relative w-12 h-12 rounded-full border-2 border-secondary/40 bg-gradient-to-br from-secondary/20 via-primary to-accent/10 flex items-center justify-center flex-shrink-0"
                  style={{ boxShadow: '0 0 16px hsl(var(--secondary) / 0.2)' }}
                >
                  <span className="font-display text-xs font-black text-secondary tracking-tight">GOL</span>
                </div>
                <p className="text-primary-foreground/40 text-[10px] tracking-widest uppercase">Founding Partner</p>
              </div>

              {/* Name & title */}
              <div>
                <h3 className="text-3xl md:text-4xl font-display text-primary-foreground not-italic font-black tracking-tight leading-tight">
                  Coach Graham<br />
                  <span className="text-secondary">Oluwasanmi Lawal</span>
                </h3>
                <p className="text-secondary/60 text-sm font-bold tracking-widest uppercase mt-2">
                  Founding Partner & Head Coach
                </p>
                <p className="text-primary-foreground/40 text-xs tracking-widest uppercase">
                  Fitness Religion Company
                </p>
              </div>

              <div className="w-12 h-0.5 bg-secondary" />

              {/* Bio */}
              <div className="space-y-4">
                <p className="text-primary-foreground/75 leading-relaxed">
                  Graham is the heartbeat of the Fitness Religion movement. A certified fitness professional and community builder, he has dedicated his career to bringing structured, joyful, and transformative fitness experiences to the streets of Lagos and beyond.
                </p>
                <p className="text-primary-foreground/75 leading-relaxed">
                  With a philosophy rooted in accessibility and accountability, Coach Graham believes that every body is an athlete in waiting — and that the right community makes all the difference.
                </p>
                <p className="text-primary-foreground/75 leading-relaxed">
                  Under his leadership, Fitness Religion has grown from a local movement into a nationally recognised force for wellness — inspiring thousands to move, connect, and transform.
                </p>
              </div>

              {/* Value badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {['Certified Coach', 'Community Builder', 'Lagos-Born', 'Movement Architect'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase border border-secondary/25 text-secondary/80 bg-secondary/5"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Instagram follow link */}
              <a
                href="https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-secondary/70 hover:text-secondary transition-colors duration-200 mt-2 w-fit"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
                >
                  <HugeiconsIcon icon={InstagramIcon} size={12} className="text-white" />
                </div>
                <span className="font-bold tracking-wide">@fitnessreligionng</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEW: Instagram Presence ─────────────────────────────── */}
      <section className="bg-background py-20 md:py-28">
        <div
          ref={instagramRef.ref}
          className={`section-container transition-all duration-700 ${
            instagramRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-xs font-bold tracking-[0.4em] text-accent uppercase">Follow Our Journey</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h2 className="text-foreground">
              Find Us on <span className="text-secondary">Instagram</span>
            </h2>
            <div className="w-16 h-0.5 bg-secondary mx-auto mt-4" />
            <p className="text-muted-foreground text-base mt-4 max-w-xl mx-auto">
              Stay connected with real-time updates, behind-the-scenes moments, and community highlights across our pages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {instagramAccounts.map((account) => (
              <div
                key={account.handle}
                className="group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-secondary/40 hover:shadow-lg"
                style={{
                  boxShadow: '0 0 0 1px transparent',
                }}
              >
                {/* Instagram gradient top bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background: 'linear-gradient(90deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                  }}
                />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    {/* Avatar placeholder */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                      }}
                    >
                      <HugeiconsIcon icon={InstagramIcon} size={22} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-sm">{account.handle}</p>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase border border-accent/25 text-accent/80 bg-accent/5">
                        {account.label}
                      </span>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">{account.bio}</p>

                  {/* Fake photo grid */}
                  <InstagramGridPlaceholder />

                  {/* Follow button */}
                  <a
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold tracking-wide border border-secondary/30 text-secondary hover:bg-secondary/10 transition-colors duration-200"
                  >
                    <HugeiconsIcon icon={InstagramIcon} size={15} />
                    Follow on Instagram
                    <HugeiconsIcon icon={ArrowRight02Icon} size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW: Community Gallery ──────────────────────────────── */}
      <CommunitySection />

      {/* CTA */}
      <section className="bg-background py-20 md:py-28">
        <div className="section-container text-center">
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
      </section>
    </>
  );
};

export default AboutFitnessReligion;
