

# Registration Page for the 2004 M00VE Challenge + Event

## Overview
Build a unified registration page at `/register` where users sign up for both the **30-Day Challenge** and the **Main Event Day** in a single flow. The form collects personal details, hub selection, fitness device preference, and bundles event-day access automatically. No authentication (login/password) is required at this stage -- just a clean, high-energy registration form that saves to the database and confirms participation.

---

## What the User Sees

### Page Structure
1. **Inner Page Hero** -- "JOIN THE M00VEMENT" banner, consistent with About/Contact pages
2. **Two-column layout** (desktop) / single-column (mobile):
   - **Left: Registration Form** with the following fields:
     - Full Name (required)
     - Email (required)
     - Phone Number (required)
     - Gender (select: Male / Female / Non-binary / Prefer not to say)
     - Age Group (select: 18-24 / 25-34 / 35-44 / 45+)
     - Hub Location (select: populated from a predefined list of gym/partner hubs)
     - Preferred Tracking Device (select: Strava / Google Fit / Apple Health / Manual)
     - Emergency Contact Name + Phone
     - T-shirt Size (for event-day merch: XS / S / M / L / XL / XXL)
     - Checkbox: "I agree to the terms and conditions"
     - Submit button: "REGISTER NOW"
   - **Right: What You Get panel** -- a styled info card showing:
     - "30-Day Challenge" access (included)
     - "Event Day F.R.E.E. Pass" (bundled -- highlighted as bonus/perk)
     - Live leaderboard tracking
     - Digital trophies and rewards
     - Community hub access

3. **Post-submission** -- success toast + redirect to leaderboard page

### Navigation
- Add "Register" to the nav bar (replacing or alongside "Join Now" CTA button)
- Update homepage CTAs (HeroSection, FinalCTASection, HowItWorksSection) to link to `/register`

---

## Technical Details

### Database Migration
Create a `challenge_registrations` table:

```sql
CREATE TABLE public.challenge_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  gender TEXT,
  age_group TEXT,
  hub_location TEXT NOT NULL,
  tracking_device TEXT NOT NULL DEFAULT 'manual',
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  tshirt_size TEXT,
  includes_event_pass BOOLEAN NOT NULL DEFAULT true,
  registered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.challenge_registrations ENABLE ROW LEVEL SECURITY;

-- Public insert (anyone can register)
CREATE POLICY "Anyone can register"
  ON public.challenge_registrations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- No public reads (admin only later)
CREATE POLICY "No public select"
  ON public.challenge_registrations FOR SELECT
  TO authenticated
  USING (false);
```

### Edge Function Update
Extend or create a new edge function `register-challenge` that:
- Validates all required fields with zod
- Inserts into `challenge_registrations`
- Sends a confirmation email via Resend to the registrant
- Returns success/error response

### New Files
- `src/pages/Register.tsx` -- the registration page component
- `supabase/functions/register-challenge/index.ts` -- backend handler

### Modified Files
- `src/App.tsx` -- add `/register` route
- `src/components/Header.tsx` -- update "Join Now" button to link to `/register`
- `src/components/sections/HeroSection.tsx` -- update primary CTA link to `/register`
- `src/components/sections/FinalCTASection.tsx` -- update CTA link to `/register`
- `src/components/sections/HowItWorksSection.tsx` -- update "JOIN THE WHATSAPP CHANNEL" button to link to `/register`

### Form Validation
Client-side validation using zod schema with proper error messages for all required fields, email format, phone format, and max lengths.

### Design Approach
- Follows the existing Contact page pattern (InnerPageHero + form layout)
- Uses the project's design system: charcoal backgrounds, gold accents, neon green CTAs
- Mobile-responsive with stacked layout on small screens
- Animated entrance using existing scroll animation hooks

