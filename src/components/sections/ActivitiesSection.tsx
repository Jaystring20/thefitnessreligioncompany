import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';
import { useSiteContent } from '@/hooks/useSiteContent';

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

const IMAGE_MAP: Record<string, string> = {
  'sprint.jpg': sprintImg, 'boxer.jpg': boxerImg, 'kettlebell.jpg': kettlebellImg,
  'box-jump.jpg': boxJumpImg, 'battle-ropes.jpg': battleRopesImg, 'parkour.jpg': parkourImg,
  'male-sprint.jpg': maleSprintImg, 'medicine-ball.jpg': medicineBallImg,
  'female-sprint.jpg': femaleSprintImg, 'deadlift.jpg': deadliftImg,
};

const DEFAULT_ACTIVITIES = [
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
  const { content } = useSiteContent('activities', { items: DEFAULT_ACTIVITIES });
  const activities = content.items || DEFAULT_ACTIVITIES;

  return (
    <section className="relative bg-background overflow-hidden py-24 md:py-32">
      {/* Divider lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-secondary/15 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-secondary/15 to-transparent" />
      </div>

      <div className="section-container !py-0 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
          headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
          }>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/20 bg-secondary/8 text-secondary font-semibold text-xs tracking-widest uppercase mb-6">
            <span>Your 2004, Your Way</span>
          </div>
          <h2 className="mb-4 text-accent">
            One Number.{' '}
            <span className="text-secondary italic">Every Discipline.</span>
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto my-6" />
          <p className="text-lg text-muted-foreground">
            2004 isn't tied to one activity. It's the universal floor — whether you run it, punch it, lift it, or jump it.{' '}
            <span className="font-semibold text-foreground">Pick your weapon. Hit your number.</span>
          </p>
        </div>

        {/* Carousel */}
        <div className="max-w-6xl mx-auto mt-14 px-8 md:px-14">
          <Carousel opts={{ align: 'start', loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {activities.map((activity, i) =>
              <CarouselItem key={activity.name} className="pl-4 basis-[75%] sm:basis-1/2 md:basis-1/3 lg:basis-1/3">
                  <div className="group relative rounded-2xl overflow-hidden aspect-[3/4] depth-card cursor-pointer">
                    {/* Image */}
                    <img
                    src={activity.image}
                    alt={`${activity.name} — ${activity.metric}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy" />


                    {/* Base gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

                    {/* Accent glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Top-right index badge */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/70 backdrop-blur-sm border border-secondary/30 flex items-center justify-center">
                      <span className="text-secondary font-display text-xs font-bold">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Top accent bar */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-secondary via-accent to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                      {/* Metric pill */}
                      <div className="inline-flex items-center self-start gap-1.5 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-3 py-1 mb-3 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                        <span className="font-bold text-accent group-hover:text-accent-foreground text-xs tracking-wider transition-colors duration-300">
                          {activity.metric}
                        </span>
                      </div>

                      {/* Activity name */}
                      <h3 className="font-display text-5xl md:text-6xl text-white leading-none mb-2 tracking-tight">
                        {activity.name}
                      </h3>

                      {/* Tagline */}
                      <p className="text-white/60 text-xs md:text-sm leading-snug group-hover:text-white/90 transition-colors duration-300">
                        {activity.tagline}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              )}
            </CarouselContent>
            <CarouselPrevious className="border-secondary/30 bg-primary/80 text-primary-foreground hover:bg-secondary hover:border-secondary hover:text-secondary-foreground transition-all duration-200" />
            <CarouselNext className="border-secondary/30 bg-primary/80 text-primary-foreground hover:bg-secondary hover:border-secondary hover:text-secondary-foreground transition-all duration-200" />
          </Carousel>
        </div>

        {/* Proverb + CTA strip */}
        <div
          ref={proverbRef}
          className={`mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto px-4 transition-all duration-500 ${
          proverbVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`
          }>

          <div className="text-center sm:text-left">
            <p className="text-sm italic text-muted-foreground">
              "Abaala k'ekula omugga" — Many streams fill the river
            </p>
            <p className="text-xs text-muted-foreground/50 mt-1">Luganda</p>
          </div>

          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 text-accent font-bold text-sm tracking-widest uppercase hover:gap-3 transition-all duration-200 group">

            Pick Your Activity
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="transition-transform group-hover:translate-x-1" />

          </a>
        </div>
      </div>
    </section>);

};

export default ActivitiesSection;