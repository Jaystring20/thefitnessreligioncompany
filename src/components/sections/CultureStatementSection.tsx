import cultureOfFitnessImg from '@/assets/community/culture-of-fitness.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const CultureStatementSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '65vh' }}>
      {/* Top horizontal rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent z-20" />

      {/* Full-bleed background photo */}
      <div className="absolute inset-0">
        <img
          src={cultureOfFitnessImg}
          alt="Fitness Religion community — culture of fitness"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center top' }}
        />
        {/* Dark overlay — 75% opacity hides baked-in photo text while keeping faces visible */}
        <div className="absolute inset-0 bg-primary/85" />
        {/* Subtle side vignette for focus */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-primary/40" />
      </div>

      {/* Bottom horizontal rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent z-20" />

      {/* Text content — centred, no max-w container on the image */}
      <div
        ref={ref}
        className={`relative z-10 flex flex-col items-center justify-center text-center px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ minHeight: '65vh', paddingTop: '4rem', paddingBottom: '4rem' }}
      >
        {/* Eyebrow line */}
        <p
          className="text-secondary italic mb-4 font-body font-light tracking-wide"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)' }}
        >
          We are building a
        </p>

        {/* Main headline */}
        <h2
          className="font-display italic text-secondary leading-none tracking-tighter uppercase"
          style={{ fontSize: 'clamp(3rem, 10vw, 9rem)', lineHeight: 0.9 }}
        >
          Culture of
          <br />
          Fitness.
        </h2>

        {/* Divider line */}
        <div className="w-16 h-0.5 bg-accent/60 my-6" />

        {/* Hashtag */}
        <p className="text-accent text-xs tracking-[0.45em] uppercase font-bold font-body">
          #2004MOOVE
        </p>
      </div>
    </section>
  );
};

export default CultureStatementSection;
