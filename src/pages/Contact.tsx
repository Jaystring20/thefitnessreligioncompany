import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Mail01Icon, Location01Icon } from '@hugeicons/core-free-icons';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
    _hp_field: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('contact-form', {
        body: formData,
      });
      if (error) throw error;
      toast({
        title: "Message Sent!",
        description: "Thank you for your interest. We'll get back to you shortly.",
      });
      setFormData({ name: '', email: '', phone: '', interest: '', message: '', _hp_field: '' });
    } catch (err) {
      console.error('Contact form error:', err);
      toast({
        title: "Something went wrong",
        description: "Please try again or email us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <InnerPageHero
        title="GET IN TOUCH"
        subtitle="Whether you want to participate, sponsor, or collaborate — we're here"
        accentWord="TOUCH"
      />

      <section className="bg-background py-16 md:py-24">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <div>
              <h2 className="text-foreground mb-6 text-2xl">Send Us A <span className="text-secondary">Message</span></h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-foreground">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    required
                    maxLength={100}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-foreground">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    required
                    maxLength={255}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone (optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+27 xxx xxx xxxx"
                    maxLength={20}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-foreground">I'm Interested In</Label>
                  <Select value={formData.interest} onValueChange={(val) => setFormData(prev => ({ ...prev, interest: val }))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select your interest" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="participant">Joining as a Participant</SelectItem>
                      <SelectItem value="sponsor">Sponsorship Opportunities</SelectItem>
                      <SelectItem value="media">Media / Press</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="message" className="text-foreground">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us more..."
                    required
                    maxLength={1000}
                    rows={5}
                    className="mt-1"
                  />
                </div>
                {/* Honeypot field — hidden from real users, bots fill it */}
                <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
                  <Label htmlFor="hp_contact">Leave blank</Label>
                  <Input
                    id="hp_contact"
                    name="_hp_field"
                    value={formData._hp_field}
                    onChange={(e) => setFormData(prev => ({ ...prev, _hp_field: e.target.value }))}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8 lg:pt-12">
              <h2 className="text-foreground mb-6 text-2xl">Contact <span className="text-secondary">Details</span></h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <HugeiconsIcon icon={Mail01Icon} size={20} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">info@thefitnessreligioncompany.com.ng</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <HugeiconsIcon icon={Mail01Icon} size={20} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email (Graham)</p>
                    <p className="text-muted-foreground">grham@thefitnessreligioncompany.com.ng</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <HugeiconsIcon icon={Location01Icon} size={20} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">Novare Lekki Mall, Cnr of Lekki-Epe Expressway & Monastery Road, Sangotedo, East, Lagos 106104, Lagos</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-primary border border-secondary/10">
                <p className="text-secondary font-display italic text-lg mb-2">WANT TO SPONSOR?</p>
                <p className="text-primary-foreground/70 text-sm">Download our sponsorship brochure or reach out directly to discuss partnership opportunities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
