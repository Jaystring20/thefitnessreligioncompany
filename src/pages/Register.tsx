import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const registrationSchema = z.object({
  full_name: z.string().trim().min(1, 'Full name is required').max(100),
  email: z.string().trim().email('Invalid email address').max(255),
  phone: z.string().trim().min(1, 'Phone number is required').max(20),
  gender: z.string().optional(),
  age_group: z.string().optional(),
  hub_location: z.string().min(1, 'Please select a hub location'),
  tracking_device: z.string().min(1, 'Please select a tracking device'),
  emergency_contact_name: z.string().max(100).optional(),
  emergency_contact_phone: z.string().max(20).optional(),
  tshirt_size: z.string().optional(),
  terms_accepted: z.literal(true, { errorMap: () => ({ message: 'You must accept the terms' }) }),
});

type RegistrationForm = z.infer<typeof registrationSchema>;

const hubLocations = [
  'Novare Fitness Hub — Lekki',
  'Fitness Religion — Victoria Island',
  'Infuse Fitness — Ikeja',
  'Rango Fitness — Surulere',
  'EHA Clinics — Abuja',
  'QShelter Hub — Port Harcourt',
];

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    gender: '',
    age_group: '',
    hub_location: '',
    tracking_device: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    tshirt_size: '',
    terms_accepted: false as boolean,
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
          hub_location: result.data.hub_location,
          tracking_device: result.data.tracking_device,
          emergency_contact_name: result.data.emergency_contact_name || null,
          emergency_contact_phone: result.data.emergency_contact_phone || null,
          tshirt_size: result.data.tshirt_size || null,
        },
      });
      if (error) throw error;

      toast({
        title: "🎉 You're In!",
        description: "Welcome to the 2004 M00VE Experience. Check your email for confirmation.",
      });
      navigate('/leaderboard');
    } catch (err: any) {
      const message = err?.message || '';
      toast({
        title: message.includes('duplicate') ? 'Already Registered' : 'Registration Failed',
        description: message.includes('duplicate')
          ? 'This email is already registered. See you on the leaderboard!'
          : 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const perks = [
    { icon: Tick02Icon, label: '30-Day Challenge Access', highlight: false },
    { icon: Calendar01Icon, label: 'Event Day F.R.E.E. Pass', highlight: true },
    { icon: Award02Icon, label: 'Live Leaderboard Tracking', highlight: false },
    { icon: Award02Icon, label: 'Digital Trophies & Rewards', highlight: false },
    { icon: UserGroupIcon, label: 'Community Hub Access', highlight: false },
  ];

  return (
    <>
      <InnerPageHero
        title="JOIN THE M00VEMENT"
        subtitle="Register for the 30-Day Challenge & Main Event in one step"
        accentWord="M00VEMENT"
      />

      <section className="bg-background py-16 md:py-24">
        <div className="section-container">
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

                {/* Hub + Tracking Device */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-foreground">Hub Location *</Label>
                    <Select value={formData.hub_location} onValueChange={val => updateField('hub_location', val)}>
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select a hub" /></SelectTrigger>
                      <SelectContent>
                        {hubLocations.map(hub => (
                          <SelectItem key={hub} value={hub}>{hub}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.hub_location && <p className="text-destructive text-xs mt-1">{errors.hub_location}</p>}
                  </div>
                  <div>
                    <Label className="text-foreground">Tracking Device *</Label>
                    <Select value={formData.tracking_device} onValueChange={val => updateField('tracking_device', val)}>
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="strava">Strava</SelectItem>
                        <SelectItem value="google-fit">Google Fit</SelectItem>
                        <SelectItem value="apple-health">Apple Health</SelectItem>
                        <SelectItem value="manual">Manual Entry</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.tracking_device && <p className="text-destructive text-xs mt-1">{errors.tracking_device}</p>}
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ec_name" className="text-foreground">Emergency Contact Name</Label>
                    <Input id="ec_name" value={formData.emergency_contact_name} onChange={e => updateField('emergency_contact_name', e.target.value)} placeholder="Contact name" maxLength={100} className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="ec_phone" className="text-foreground">Emergency Contact Phone</Label>
                    <Input id="ec_phone" type="tel" value={formData.emergency_contact_phone} onChange={e => updateField('emergency_contact_phone', e.target.value)} placeholder="+234 xxx xxx xxxx" maxLength={20} className="mt-1" />
                  </div>
                </div>

                {/* T-shirt Size */}
                <div>
                  <Label className="text-foreground">T-shirt Size (for event day merch)</Label>
                  <Select value={formData.tshirt_size} onValueChange={val => updateField('tshirt_size', val)}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select size" /></SelectTrigger>
                    <SelectContent>
                      {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                    I agree to the terms and conditions, and understand that registration includes both the 30-Day Challenge and the Main Event Day pass.
                  </Label>
                </div>
                {errors.terms_accepted && <p className="text-destructive text-xs">{errors.terms_accepted}</p>}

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
                        {perk.highlight && <span className="ml-2 text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full font-bold">BUNDLED FREE</span>}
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
