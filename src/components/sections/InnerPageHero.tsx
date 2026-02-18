import communityMcJumpImg from '@/assets/community/community-mc-jump.jpg';

interface InnerPageHeroProps {
  title: string;
  subtitle?: string;
  accentWord?: string;
}

const InnerPageHero = ({ title, subtitle, accentWord }: InnerPageHeroProps) => {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24 min-h-[40vh] flex items-center">
      {/* Background photo */}
      <div className="absolute inset-0">
        <img
          src={communityMcJumpImg}
          alt=""
          className="w-full h-full object-cover object-top scale-105"
          aria-hidden="true"
        />
        {/* Dark overlay — strong enough to keep text legible */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, hsl(220 18% 5% / 0.93) 0%, hsl(220 15% 10% / 0.88) 50%, hsl(220 18% 6% / 0.93) 100%)',
          }}
        />
      </div>

      {/* Geometric accents */}
      <div className="absolute top-[15%] right-[10%] w-40 h-40 md:w-64 md:h-64 border border-secondary/10 rounded-sm rotate-12 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-28 h-28 md:w-48 md:h-48 border border-secondary/8 rounded-full pointer-events-none" />

      <div className="section-container relative z-10 text-center">
        <h1 className="headline-massive text-primary-foreground animate-slide-up">
          {accentWord ? (
            <>
              {title.split(accentWord)[0]}
              <span className="text-secondary">{accentWord}</span>
              {title.split(accentWord)[1]}
            </>
          ) : (
            title
          )}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto italic font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default InnerPageHero;
