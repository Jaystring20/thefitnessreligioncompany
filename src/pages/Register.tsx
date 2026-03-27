import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { FlashIcon, Tick02Icon, Award02Icon, UserGroupIcon, Calendar01Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons';
import InnerPageHero from '@/components/sections/InnerPageHero';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';
import OnboardingDialog from '@/components/OnboardingDialog';

const registrationSchema = z.object({
  full_name: z.string().trim().min(1, 'Full name is required').max(100),
  email: z.string().trim().email('Invalid email address').max(255),
  phone: z.string().trim().min(1, 'Phone number is required').max(20),
  gender: z.string().optional(),
  age_group: z.string().optional(),
  hub_category: z.string().min(1, 'Please select a hub category'),
  hub_location: z.string().trim().min(1, 'Please enter your hub/community name').max(200),
  terms_accepted: z.literal(true, { errorMap: () => ({ message: 'You must accept the terms' }) }),
});

type RegistrationForm = z.infer<typeof registrationSchema>;

const hubCategoryPlaceholders: Record<string, string> = {
  'fitness-club': 'e.g. Novare Fitness Club',
  'university': 'e.g. University of Lagos',
  'others': 'e.g. My running group, or Individual',
};

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    gender: '',
    age_group: '',
    hub_category: '',
    hub_location: '',
    terms_accepted: false as boolean,
    _hp_field: '',
  });

  const updateField = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = registrationSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        const key = err.path[0] as string;
        fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('register-challenge', {
        body: {
          full_name: result.data.full_name,
          email: result.data.email,
          phone: result.data.phone,
          gender: result.data.gender || null,
          age_group: result.data.age_group || null,
          hub_category: result.data.hub_category,
          hub_location: result.data.hub_location,
          _hp_field: formData._hp_field,
        },
      });
      if (error) {
        let errorMessage = 'Something went wrong. Please try again.';
        try {
          const errorBody = await error.context?.json?.();
          errorMessage = errorBody?.error || errorMessage;
        } catch {}
        const isDuplicate = errorMessage.toLowerCase().includes('duplicate') || errorMessage.toLowerCase().includes('already registered');
        toast({
          title: isDuplicate ? 'Already Registered' : 'Registration Failed',
          description: isDuplicate
            ? 'This email is already registered. See you on the leaderboard!'
            : errorMessage,
          variant: 'destructive',
        });
        setIsSubmitting(false);
        return;
      }

      // Track registration conversion with Meta Pixel
      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'CompleteRegistration');
      }

      toast({
        title: "🎉 You're In!",
        description: "Welcome to the 2004 Steps Challenge. Check your email for confirmation.",
      });
      setIsSuccess(true);
      setShowOnboarding(true);
    } catch (err: any) {
      toast({
        title: 'Registration Failed',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const perks = [
    { icon: Tick02Icon, label: '21-Day Challenge Access', highlight: false },
    { icon: Calendar01Icon, label: 'Stridekick Step Tracking', highlight: true },
    { icon: Award02Icon, label: 'Live Leaderboard Tracking', highlight: false },
    { icon: Award02Icon, label: 'Digital Trophies & Rewards', highlight: false },
    { icon: UserGroupIcon, label: 'Community Hub Access', highlight: false },
  ];

  if (isSuccess) {
    return (
      <>
        <InnerPageHero
          title="YOU'RE IN! 🎉"
          subtitle="Welcome to the 21-Day Steps Challenge"
          accentWord="IN!"
        />
        <section className="bg-background py-16 md:py-24">
          <div className="section-container max-w-xl text-center space-y-8">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto">
              <HugeiconsIcon icon={Tick02Icon} size={36} className="text-accent" />
            </div>
            <h2 className="text-foreground text-2xl font-bold">Registration Complete</h2>
            <p className="text-muted-foreground">
              Check your email for confirmation. Now set up your step tracking to get started!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                onClick={() => setShowOnboarding(true)}
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-xl px-8"
              >
                <HugeiconsIcon icon={FlashIcon} size={18} className="mr-2" />
                Set Up Step Tracking
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl px-8" asChild>
                <Link to="/leaderboard">View Leaderboard</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl px-8" asChild>
                <Link to="/community">Join a Community Hub</Link>
              </Button>
            </div>
          </div>
        </section>
        <OnboardingDialog open={showOnboarding} onOpenChange={setShowOnboarding} />
      </>
    );
  }

  return (
    <>
      <InnerPageHero
        title="JOIN THE M00VEMENT"
        subtitle="Register for the 21-Day Steps Challenge"
        accentWord="M00VEMENT"
      />

      <section className="bg-background py-16 md:py-24">
        <div className="section-container">
          {/* Main Event Registration Banner */}
          <div className="max-w-6xl mx-auto mb-10">
            <div className="rounded-2xl border-2 border-secondary/30 bg-secondary/5 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest text-secondary font-bold mb-1">Main Event — April 18th</p>
                <h3 className="text-foreground text-xl font-bold mb-1">Looking for Main Event Registration?</h3>
                <p className="text-muted-foreground text-sm">
                  The 22K 4 Glory Race, Bootcamp, Vibe Village and all D-Day activities are registered separately on the official M00VE Experience website.
                </p>
              </div>
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black rounded-xl px-8 py-6 group shrink-0"
                asChild
              >
                <a href="https://www.mooveexperience.ng/register" target="_blank" rel="noopener noreferrer">
                  Register for Main Event
                  <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="ml-2 transition-transform group-hover:translate-x-2" />
                </a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Left — Form (3 cols) */}
            <div className="lg:col-span-3">
              <h2 className="text-foreground mb-2 text-2xl">
                Register <span className="text-secondary">Now</span>
              </h2>
              <p className="text-muted-foreground mb-6 text-sm">All fields marked * are required</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <Label htmlFor="full_name" className="text-foreground">Full Name *</Label>
                  <Input id="full_name" value={formData.full_name} onChange={e => updateField('full_name', e.target.value)} placeholder="Your full name" maxLength={100} className="mt-1" />
                  {errors.full_name && <p className="text-destructive text-xs mt-1">{errors.full_name}</p>}
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-foreground">Email *</Label>
                    <Input id="email" type="email" value={formData.email} onChange={e => updateField('email', e.target.value)} placeholder="you@example.com" maxLength={255} className="mt-1" />
                    {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-foreground">Phone *</Label>
                    <Input id="phone" type="tel" value={formData.phone} onChange={e => updateField('phone', e.target.value)} placeholder="+234 xxx xxx xxxx" maxLength={20} className="mt-1" />
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Gender + Age Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-foreground">Gender</Label>
                    <Select value={formData.gender} onValueChange={val => updateField('gender', val)}>
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="non-binary">Non-binary</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-foreground">Age Group</Label>
                    <Select value={formData.age_group} onValueChange={val => updateField('age_group', val)}>
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="18-24">18–24</SelectItem>
                        <SelectItem value="25-34">25–34</SelectItem>
                        <SelectItem value="35-44">35–44</SelectItem>
                        <SelectItem value="45+">45+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Hub Category + Hub Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-foreground">Hub Category *</Label>
                    <Select value={formData.hub_category} onValueChange={val => { updateField('hub_category', val); updateField('hub_location', ''); }}>
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fitness-club">Fitness Club / Gym</SelectItem>
                        <SelectItem value="university">University / Campus Community</SelectItem>
                        <SelectItem value="others">Others (Individual / Independent)</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.hub_category && <p className="text-destructive text-xs mt-1">{errors.hub_category}</p>}
                  </div>
                  <div>
                    <Label htmlFor="hub_location" className="text-foreground">Hub / Community Name *</Label>
                    <Input
                      id="hub_location"
                      value={formData.hub_location}
                      onChange={e => updateField('hub_location', e.target.value)}
                      placeholder={hubCategoryPlaceholders[formData.hub_category] || 'Select a category first'}
                      disabled={!formData.hub_category}
                      maxLength={200}
                      className="mt-1"
                    />
                    {errors.hub_location && <p className="text-destructive text-xs mt-1">{errors.hub_location}</p>}
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3 pt-2">
                  <Checkbox
                    id="terms"
                    checked={formData.terms_accepted}
                    onCheckedChange={val => updateField('terms_accepted', val === true)}
                    className="mt-0.5"
                  />
                  <Label htmlFor="terms" className="text-foreground text-sm leading-relaxed cursor-pointer">
                    I agree to the terms and conditions for the 21-Day Steps Challenge.
                  </Label>
                </div>
                {errors.terms_accepted && <p className="text-destructive text-xs">{errors.terms_accepted}</p>}

                {/* Honeypot */}
                <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
                  <Label htmlFor="hp_register">Leave blank</Label>
                  <Input id="hp_register" name="_hp_field" value={formData._hp_field} onChange={e => updateField('_hp_field', e.target.value)} tabIndex={-1} autoComplete="off" />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-black text-lg rounded-full py-6 border-2 border-accent hover-lift group"
                >
                  <HugeiconsIcon icon={FlashIcon} size={20} className="mr-2" />
                  {isSubmitting ? 'REGISTERING...' : 'REGISTER NOW'}
                  <HugeiconsIcon icon={ArrowRight02Icon} size={20} className="ml-2 transition-transform group-hover:translate-x-2" />
                </Button>
              </form>
            </div>

            {/* Right — What You Get (2 cols) */}
            <div className="lg:col-span-2 lg:pt-12">
              <div className="sticky top-28 p-6 md:p-8 rounded-2xl bg-primary border border-secondary/20 space-y-6">
                <h3 className="text-primary-foreground text-xl not-italic normal-case tracking-normal font-bold">
                  What You <span className="text-secondary">Get</span>
                </h3>
                <div className="space-y-4">
                  {perks.map((perk, i) => (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${perk.highlight ? 'bg-accent/10 border border-accent/30' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${perk.highlight ? 'bg-accent/20' : 'bg-secondary/10'}`}>
                        <HugeiconsIcon icon={perk.icon} size={16} className={perk.highlight ? 'text-accent' : 'text-secondary'} />
                      </div>
                      <span className={`text-sm font-medium ${perk.highlight ? 'text-accent' : 'text-primary-foreground'}`}>
                        {perk.label}
                        {perk.highlight && <span className="ml-2 text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full font-bold">INCLUDED</span>}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-secondary/10 text-center">
                  <p className="text-secondary font-display text-3xl italic">2004</p>
                  <p className="text-primary-foreground/60 text-xs mt-1">steps to a new you — every single day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Register;
