import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "How does a virtual consultation work?",
      answer: "Our virtual consultation is simple: you fill out an online form sharing details about your space, upload photos, and tell us your budget and goals. Our team reviews everything and connects with you to discuss design directions. It's flexible, fits your schedule, and gives us everything we need to guide you effectively."
    },
    {
      question: "Do you only work in Lagos?",
      answer: "No! While we're based in Lagos, we support clients across Nigeria. Our tech-enabled process allows us to work with you remotely through virtual consultations, and we coordinate with trusted local artisans for on-site work when needed."
    },
    {
      question: "Is the Style Assessment free?",
      answer: "Yes, the Style Assessment is completely free! It's a quick quiz designed to help you discover your design personality and give you clarity on your preferences. There's no obligation—just valuable insight into what style resonates with you."
    },
    {
      question: "Can you handle full interiors or only wall painting?",
      answer: "We do both! Our expertise ranges from decorative wall painting and finishes to complete interior transformations. Whether you need a feature wall, a full office redesign, or anything in between, we tailor our services to your specific needs."
    },
    {
      question: "What kind of budget do I need?",
      answer: "Budgets vary based on scope, space size, and materials. During consultation, we discuss your budget openly and create design directions that align with what you're comfortable spending. We're committed to delivering intentional, beautiful results regardless of budget level."
    },
    {
      question: "What spaces do you design for?",
      answer: "We work on a wide range of spaces: residential homes (living rooms, bedrooms, kitchens), corporate offices and conference rooms, salons and beauty studios, gyms, home cinemas, mini bars, and more. If it's a space that matters to you, we can help design it."
    }
  ];

  return (
    <section className="relative bg-muted/30 overflow-hidden">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-teal w-56 h-56 -top-28 right-1/4 opacity-20" />
      <div className="hero-orb hero-orb-mustard w-40 h-40 bottom-20 -left-20 opacity-25" />

      <div className="section-container relative z-10">
        <div className="section-header max-w-3xl mx-auto animate-fade-in">
          <h2 className="mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about working with Innerspace.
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
