 import { HugeiconsIcon } from '@hugeicons/react';
 import { Award01Icon, GiftIcon, StarIcon, AwardIcon, FireIcon, UserGroupIcon } from '@hugeicons/core-free-icons';
 import type { IconSvgElement } from '@hugeicons/react';

const BenefitsSection = () => {
  const benefits = [
    {
       icon: Award01Icon,
       title: "Become A 2004 Ambassador",
       description: "Official digital certificate, physical event lanyard, and public recognition as someone who doesn't quit."
    },
    {
       icon: GiftIcon,
       title: "Exclusive Prizes",
       description: "Gym memberships, smoothie vouchers, wearable tech, and cash prizes for top performers."
    },
    {
       icon: StarIcon,
       title: "VIP Event Access",
       description: "Priority entry, front-row positioning, and recognition on stage at the April 4th Experience."
    },
    {
       icon: AwardIcon,
       title: "Leaderboard Recognition",
       description: "Top performers get featured across all social media channels. You become living proof."
    },
    {
       icon: FireIcon,
       title: "Streak Insurance",
       description: "Missed a day? Invite two people, and your streak gets saved. Discipline isn't perfection—it's persistence."
    },
    {
       icon: UserGroupIcon,
       title: "Tribe Connection",
       description: "People who check on you when you don't post. People who celebrate your streaks. A real community."
    }
  ];

  return (
     <section id="rewards" className="relative bg-gradient-to-b from-background to-muted/30 overflow-hidden">
      {/* Background orbs */}
       <div className="hero-orb hero-orb-lime w-64 h-64 -top-32 -left-32 opacity-20" />
       <div className="hero-orb hero-orb-coral w-80 h-80 top-1/2 -right-40 opacity-15" />
       <div className="hero-orb hero-orb-navy w-48 h-48 bottom-10 left-1/3 opacity-20" />

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary-dark dark:text-secondary font-semibold text-sm mb-6">
              <HugeiconsIcon icon={GiftIcon} size={16} />
             <span>Complete 20 of 30 Days</span>
           </div>
           <h2 className="mb-4">Your Consistency Doesn't Just Pay Off. It Transforms Who You Are.</h2>
          <p className="text-lg text-muted-foreground">
             "Ọmọ tí a kò bá kọ́, ilẹ̀ á kọ́ ọ́" — The child not corrected by people will be corrected by the earth (Yoruba)
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
               className="group glass-light-card dark:glass-dark-card rounded-2xl p-6 border border-border/50 hover:border-secondary/30 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 animate-slide-up"
               style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
               <div className="w-14 h-14 rounded-xl bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300">
                  <HugeiconsIcon icon={benefit.icon as IconSvgElement} size={28} className="text-secondary group-hover:scale-110 transition-transform duration-300" />
              </div>
               <h4 className="text-lg font-display text-card-foreground mb-2 group-hover:text-secondary transition-colors duration-300 normal-case">
                {benefit.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
