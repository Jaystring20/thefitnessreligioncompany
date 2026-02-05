import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
       question: "Do I need a gym membership?",
       answer: "Not at all. You can do 2004 steps (walk anywhere), 2004 seconds (home workout, dancing, or cycling), or complete the 2004 reps Legacy Target across the 30 days (gym optional)."
    },
    {
       question: "What if I miss a day?",
       answer: "Use Streak Insurance. Invite two people, and your streak gets saved. Life dey happen. We've built resilience into the system."
    },
    {
       question: "Is this really free?",
       answer: "Yes. The 30-day challenge is 100% free. The April 4th event is free for 2004 Ambassadors (those who complete 20+ days)."
    },
    {
       question: "How do I track my progress?",
       answer: "Submit daily proof via our WhatsApp Channel. We track your streak and update the leaderboard so you can see your progress and compete for top positions."
    },
    {
       question: "What if I'm a complete beginner?",
       answer: "Perfect. 2004 is designed for every level. Start with 2004 steps—just a 20-minute walk. That's it. Small small, we go build am together."
    }
  ];

  return (
    <section className="relative bg-muted/30 overflow-hidden">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-teal w-56 h-56 -top-28 right-1/4 opacity-20" />
      <div className="hero-orb hero-orb-mustard w-40 h-40 bottom-20 -left-20 opacity-25" />

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
           <h2 className="mb-4 normal-case">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
             Everything you need to know about the #2004M00VE challenge.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className={`glass-light-card dark:glass-dark-card rounded-xl px-6 border border-border/50 shadow-soft hover:shadow-medium hover:border-primary/30 transition-all duration-300 animate-slide-up animate-stagger-${(index % 3) + 1}`}
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary transition-colors duration-300">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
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
