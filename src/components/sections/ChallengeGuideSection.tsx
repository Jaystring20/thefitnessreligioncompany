import { useState, useCallback } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from '@/components/ui/carousel';
import useScrollAnimation from '@/hooks/useScrollAnimation';

const slides = Array.from({ length: 7 }, (_, i) => ({
  src: `/images/challenge-guide/${i + 1}.jpg`,
  alt: `Challenge setup guide — step ${i + 1}`,
}));

const ChallengeGuideSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const onApiChange = useCallback((api: CarouselApi) => {
    if (!api) return;
    const update = () => setCurrentSlide(api.selectedScrollSnap());
    api.on('select', update);
    update();
  }, []);

  return (
    <section className="bg-primary py-16 md:py-24 overflow-hidden">
      <div className="section-container max-w-4xl">
        {/* Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-10 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/15 text-secondary text-xs font-bold tracking-widest uppercase mb-4 border border-secondary/30">
            VISUAL GUIDE
          </span>
          <h2 className="text-primary-foreground text-3xl md:text-4xl font-bold">
            Your Step-by-Step <span className="text-secondary">Setup Guide</span>
          </h2>
          <p className="text-primary-foreground/60 mt-3 max-w-lg mx-auto text-sm">
            Swipe through to see exactly how to get started with the 21-Day Challenge.
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{ align: 'center', loop: true }}
          setApi={onApiChange}
          className="w-full"
        >
          <CarouselContent>
            {slides.map((slide, i) => (
              <CarouselItem key={i}>
                <div className="px-2">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="w-full rounded-2xl border border-secondary/10 shadow-lg"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 md:-left-12 bg-primary/80 border-secondary/30 text-primary-foreground hover:bg-secondary/20" />
          <CarouselNext className="right-2 md:-right-12 bg-primary/80 border-secondary/30 text-primary-foreground hover:bg-secondary/20" />
        </Carousel>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentSlide
                  ? 'bg-secondary scale-125'
                  : 'bg-primary-foreground/20 hover:bg-primary-foreground/40'
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-black rounded-full px-8 py-6 group"
            asChild
          >
            <a href="/challenge#register">
              I'M READY — REGISTER NOW
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="ml-2 transition-transform group-hover:translate-x-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ChallengeGuideSection;
