

# Fix: Registration Link Still Points to Old Route

## Problem
The "REGISTER NOW" button in the **How It Works** section (`HowItWorksSection.tsx`, line 92) still links to `/register` -- the old separate page route that was removed. This is what's causing the 404 error.

All other Register links across the site (Header, Footer, Hero, Final CTA) were correctly updated to `/#register`, but this one was missed.

## Fix

### File: `src/components/sections/HowItWorksSection.tsx`
- Change `href="/register"` to `href="/#register"` on line 92
- This makes the button scroll to the inline registration form on the landing page instead of navigating to a non-existent route

That's the only change needed -- one line fix.
