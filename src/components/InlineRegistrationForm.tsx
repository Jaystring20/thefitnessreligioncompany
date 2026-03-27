import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { FlashIcon, ArrowRight02Icon, UserGroupIcon, BarChartIcon, CheckmarkCircle02Icon, SmartPhone01Icon } from '@hugeicons/core-free-icons';
import OnboardingDialog from '@/components/OnboardingDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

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

const hubCategoryPlaceholders: Record<string, string> = {
  'fitness-club': 'e.g. Novare Fitness Club',
  'university': 'e.g. University of Lagos',
  'others': 'e.g. My running group, or Individual',
};

const InlineRegistrationForm = () => {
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

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-8 py-8">
        <div className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center mx-auto">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={40} className="text-accent" />
        </div>
        <div>
          <h3 className="text-primary-foreground text-2xl font-display mb-2">You're Registered! 🎉</h3>
          <p className="text-primary-foreground/60">Your spot in the 21-Day Steps Challenge is secured. Set up your step tracking to get started:</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => setShowOnboarding(true)}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-6 rounded-xl group"
          >
            <HugeiconsIcon icon={SmartPhone01Icon} size={20} className="mr-2" />
            Set Up Step Tracking
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="ml-2 transition-transform group-hover:translate-x-2" />
          </Button>
          <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 py-6 rounded-xl group" asChild>
            <Link to="/community">
              <HugeiconsIcon icon={UserGroupIcon} size={20} className="mr-2" />
              Join a Community Hub
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="ml-2 transition-transform group-hover:translate-x-2" />
            </Link>
          </Button>
        </div>
        <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground/60 hover:bg-primary-foreground/10 font-bold px-8 py-6 rounded-xl group" asChild>
          <Link to="/leaderboard">
            <HugeiconsIcon icon={BarChartIcon} size={20} className="mr-2" />
            View Leaderboard
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="ml-2 transition-transform group-hover:translate-x-2" />
          </Link>
        </Button>
        <OnboardingDialog open={showOnboarding} onOpenChange={setShowOnboarding} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-primary-foreground/60 text-sm mb-6 text-center">All fields marked * are required</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <Label htmlFor="reg_full_name" className="text-primary-foreground">Full Name *</Label>
          <Input id="reg_full_name" value={formData.full_name} onChange={e => updateField('full_name', e.target.value)} placeholder="Your full name" maxLength={100} className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40" />
          {errors.full_name && <p className="text-destructive text-xs mt-1">{errors.full_name}</p>}
        </div>

        {/* Email + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="reg_email" className="text-primary-foreground">Email *</Label>
            <Input id="reg_email" type="email" value={formData.email} onChange={e => updateField('email', e.target.value)} placeholder="you@example.com" maxLength={255} className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40" />
            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <Label htmlFor="reg_phone" className="text-primary-foreground">Phone *</Label>
            <Input id="reg_phone" type="tel" value={formData.phone} onChange={e => updateField('phone', e.target.value)} placeholder="+234 xxx xxx xxxx" maxLength={20} className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40" />
            {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        {/* Gender + Age Group */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label className="text-primary-foreground">Gender</Label>
            <Select value={formData.gender} onValueChange={val => updateField('gender', val)}>
              <SelectTrigger className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground"><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="non-binary">Non-binary</SelectItem>
                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-primary-foreground">Age Group</Label>
            <Select value={formData.age_group} onValueChange={val => updateField('age_group', val)}>
              <SelectTrigger className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground"><SelectValue placeholder="Select" /></SelectTrigger>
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
            <Label className="text-primary-foreground">Hub Category *</Label>
            <Select value={formData.hub_category} onValueChange={val => { updateField('hub_category', val); updateField('hub_location', ''); }}>
              <SelectTrigger className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground"><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="fitness-club">Fitness Club / Gym</SelectItem>
                <SelectItem value="university">University / Campus Community</SelectItem>
                <SelectItem value="others">Others (Individual / Independent)</SelectItem>
              </SelectContent>
            </Select>
            {errors.hub_category && <p className="text-destructive text-xs mt-1">{errors.hub_category}</p>}
          </div>
          <div>
            <Label htmlFor="reg_hub_location" className="text-primary-foreground">Hub / Community Name *</Label>
            <Input
              id="reg_hub_location"
              value={formData.hub_location}
              onChange={e => updateField('hub_location', e.target.value)}
              placeholder={hubCategoryPlaceholders[formData.hub_category] || 'Select a category first'}
              disabled={!formData.hub_category}
              maxLength={200}
              className="mt-1 bg-primary-foreground/5 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
            />
            {errors.hub_location && <p className="text-destructive text-xs mt-1">{errors.hub_location}</p>}
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 pt-2">
          <Checkbox
            id="reg_terms"
            checked={formData.terms_accepted}
            onCheckedChange={val => updateField('terms_accepted', val === true)}
            className="mt-0.5 border-primary-foreground/40 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
          />
          <Label htmlFor="reg_terms" className="text-primary-foreground/80 text-sm leading-relaxed cursor-pointer">
            I agree to the terms and conditions for the 30-Day Steps Challenge.
          </Label>
        </div>
        {errors.terms_accepted && <p className="text-destructive text-xs">{errors.terms_accepted}</p>}

        {/* Honeypot */}
        <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
          <Label htmlFor="hp_inline_reg">Leave blank</Label>
          <Input id="hp_inline_reg" name="_hp_field" value={formData._hp_field} onChange={e => updateField('_hp_field', e.target.value)} tabIndex={-1} autoComplete="off" />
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
  );
};

export default InlineRegistrationForm;
