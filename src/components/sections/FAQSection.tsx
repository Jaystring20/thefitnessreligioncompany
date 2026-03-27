import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { HugeiconsIcon } from '@hugeicons/react';
import { HelpCircleIcon } from '@hugeicons/core-free-icons';

const FAQSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: accordionRef, isVisible: accordionVisible } = useScrollAnimation();

  const faqs = [
    {
      question: 'Do I need a smartwatch?',
      answer:
        'No! Any smartphone with a tracking app works. Whether you use Google Fit, Apple Health, or any step counter—you\'re good to go.',
    },
    {
      question: 'Is it only for athletes?',
      answer:
        'Absolutely not. It\'s for anyone with a pulse and a desire to move. Start with 2,004 steps—that\'s just a 20-minute walk. Builders come in all shapes and sizes.',
    },
    {
      question: 'What if I miss a day?',
      answer:
        'Use Streak Insurance. Invite two people, and your streak gets saved. Life dey happen. We\'ve built resilience into the system.',
    },
    {
      question: 'Where is the main event?',
      answer:
        'The Main Event takes place in Lagos, Nigeria. Register for the Main Event at mooveexperience.ng/register — venue details will be shared with registered participants.',
    },
    {
      question: 'What do I get for registering?',
      answer:
        'Access to the full 21-day challenge (March 29 – April 18), a digital certificate of evolution, leaderboard access, and community hub membership. The Main Event (April 18th) has a separate registration at mooveexperience.ng/register.',
    },
    {
      question: 'Is this really free?',
      answer:
        'Yes. The 21-day steps challenge is 100% free. The Main Event on April 18th has its own registration — visit mooveexperience.ng/register for details.',
    },
  ];

  return (
    <section className="relative bg-primary overflow-hidden py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-accent/3 blur-3xl -translate-y-1/2" />
      </div>

      <div className="section-container !py-0 relative z-10">
        <div
          ref={headerRef}
          className={`section-header max-w-3xl mx-auto transition-all duration-500 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/25 bg-secondary/8 text-secondary font-semibold text-xs tracking-widest uppercase mb-6">
            <HugeiconsIcon icon={HelpCircleIcon} size={16} className="text-secondary" />
            <span>Got Questions?</span>
          </div>
          <h2 className="mb-4 text-primary-foreground">Frequently Asked Questions</h2>
          <div className="w-16 h-0.5 bg-secondary mx-auto my-6" />
          <p className="text-lg text-primary-foreground/60">
            Everything you need to know about the #2004M00VE challenge.
          </p>
        </div>

        <div ref={accordionRef} className="max-w-3xl mx-auto mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`bg-primary-light rounded-xl px-6 border border-secondary/10 hover:border-secondary/25 transition-all duration-200 ${
                  accordionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <AccordionTrigger className="text-left font-semibold text-primary-foreground hover:text-secondary transition-colors duration-200 py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-primary-foreground/60 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
