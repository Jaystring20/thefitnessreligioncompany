import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';

import sprintImg from '@/assets/activities/sprint.jpg';
import boxerImg from '@/assets/activities/boxer.jpg';
import kettlebellImg from '@/assets/activities/kettlebell.jpg';
import boxJumpImg from '@/assets/activities/box-jump.jpg';
import battleRopesImg from '@/assets/activities/battle-ropes.jpg';
import parkourImg from '@/assets/activities/parkour.jpg';
import maleSprintImg from '@/assets/activities/male-sprint.jpg';
import medicineBallImg from '@/assets/activities/medicine-ball.jpg';
import femaleSprintImg from '@/assets/activities/female-sprint.jpg';
import deadliftImg from '@/assets/activities/deadlift.jpg';

const activities = [
  { name: 'RUN', metric: '2004 METERS', tagline: 'Cover the distance. No shortcuts.', image: sprintImg },
  { name: 'BOX', metric: '2004 PUNCHES', tagline: 'Strike with purpose. Every combo counts.', image: boxerImg },
  { name: 'LIFT', metric: '2004 REPS', tagline: 'Stack the iron. Build the legacy.', image: kettlebellImg },
  { name: 'JUMP', metric: '2004 JUMPS', tagline: 'Defy gravity. Elevate everything.', image: boxJumpImg },
  { name: 'TRAIN', metric: '2004 SECONDS', tagline: 'Every second is earned, not given.', image: battleRopesImg },
  { name: 'MOVE', metric: '2004 STEPS', tagline: 'Your body was built to move. Use it.', image: parkourImg },
  { name: 'SPRINT', metric: '2004 METERS', tagline: 'Explode off the line. Leave nothing.', image: maleSprintImg },
  { name: 'SLAM', metric: '2004 SLAMS', tagline: 'Channel the fury. Unleash power.', image: medicineBallImg },
  { name: 'DASH', metric: '2004 METERS', tagline: 'Speed is a choice. Choose violence.', image: femaleSprintImg },
  { name: 'PULL', metric: '2004 KG', tagline: 'Grip it. Rip it. Repeat.', image: deadliftImg },
];

const ActivitiesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: proverbRef, isVisible: proverbVisible } = useScrollAnimation();

  return (
    <section className="relative bg-primary overflow-hidden">
      <div className="section-container relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-semibold text-sm mb-6">
            <span>YOUR 2004, YOUR WAY</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">
            One Number. <span className="text-secondary">Every Discipline.</span>
          </h2>
          <p className="text-lg text-primary-foreground/70">
            2004 isn't tied to one activity. It's the universal floor — whether you run it, punch it, lift it, or jump it.
            <span className="font-semibold text-primary-foreground"> Pick your weapon. Hit your number.</span>
          </p>
        </div>

        {/* Carousel */}
        <div className="max-w-6xl mx-auto px-8 md:px-14">
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {activities.map((activity) => (
                <CarouselItem key={activity.name} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/3">
                  <div className="group relative rounded-xl overflow-hidden border-2 border-accent/20 hover:border-secondary transition-all duration-300 hover-lift aspect-[3/4]">
                    <img
                      src={activity.image}
                      alt={`${activity.name} — ${activity.metric}`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                      <h3 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-none mb-1">
                        {activity.name}
                      </h3>
                      <p className="font-display text-accent text-sm md:text-base font-bold tracking-wider mb-1">
                        {activity.metric}
                      </p>
                      <p className="text-primary-foreground/60 text-xs md:text-sm leading-snug">
                        {activity.tagline}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-accent/30 text-primary-foreground hover:bg-accent/20 hover:text-primary-foreground" />
            <CarouselNext className="border-accent/30 text-primary-foreground hover:bg-accent/20 hover:text-primary-foreground" />
          </Carousel>
        </div>

        {/* Proverb */}
        <div
          ref={proverbRef}
          className={`text-center mt-16 transition-all duration-500 ${
            proverbVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-sm italic text-primary-foreground/50">
            "Abaala k'ekula omugga" — Many streams fill the river
          </p>
          <p className="text-xs text-primary-foreground/40 mt-1">Luganda</p>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
