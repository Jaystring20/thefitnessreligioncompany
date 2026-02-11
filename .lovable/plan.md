

# Refine Landing Page Copy: Aligning New Narrative with Existing Sections

## Overview
This plan merges your new creative copy into the existing section architecture without destroying what's already built. Each section gets a targeted copy upgrade while preserving animations, layout, and component structure.

## Section-by-Section Mapping

### 1. Hero Section (HeroSection.tsx) -- Copy Refinement
**Current**: "THE 2004 M00VE EXPERIENCE" with subtitle "From Healthy Bodies to Resilient Legacies"
**New**: Keep the animated headline sequence (THE / 2004 / M00VE / EXPERIENCE) but update:
- Subtitle changes to: *"Reclaim your vitality. Join the cultural movement that turns 2,004 steps into a lifestyle of strength."*
- Primary CTA: "JOIN THE MOVEMENT -- REGISTER NOW" (replaces "JOIN THE MOVEMENT")
- Secondary CTA: "WATCH THE MANIFESTO VIDEO" (replaces "EXPLORE THE CHALLENGE")
- Stats bar stays as-is (already aligned)
- All animations, parallax, countdown, and bouncing ball remain untouched

### 2. Problem Section (ProblemSection.tsx) -- Narrative Upgrade to "Why 2004?"
**Current**: "Your New Year Resolutions Didn't Fail. The System Did." with 3 pain points
**New**: Transform into the "Why 2004?" narrative section:
- Badge: "THE NARRATIVE" (replaces "WHY THIS MATTERS")
- Headline: *"Two Decades Ago, the World Changed. Now, It's Your Turn."*
- Body copy: The new narrative about 2004's digital revolution, trading pavement for scroll, the cultural reset -- this replaces the generic fitness resolution angle
- Keep the 3-card grid but repurpose with stronger thematic points (Connected but Sedentary / Consumers not Builders / Screens Over Streets)
- Keep the "Pattern" callout box but update copy to reinforce the new narrative
- Preserve all scroll animations and Yoruba proverb

### 3. Solution Section (SolutionSection.tsx) -- Light Copy Polish
**Current**: "2004 Wasn't Invented. It Was Discovered." with the big 2004 number and 3 benefit cards
**This section already aligns well with the new copy's spirit.** Minor refinements:
- Body copy refined to bridge from the new "Why 2004?" narrative
- The 3 benefit cards ("2004 Is The Floor", "Built For Community", "Purpose Beyond Appearance") stay -- they already echo the new copy's messaging
- Big "2004" number reveal animation stays intact

### 4. Activities Section (ActivitiesSection.tsx) -- No Changes
Already perfectly aligned. The carousel of disciplines (Run, Box, Lift, Jump, etc.) matches the new copy's challenge framework.

### 5. How It Works Section (HowItWorksSection.tsx) -- 4-Step Revision
**Current**: DO / POST / TAG / VALIDATE
**New**: Align with the new copy's cleaner funnel:
- Step 1: **REGISTER** -- "Sign up and join a Hub near you."
- Step 2: **MOVE** -- "Commit to 2,004 steps or 2,004 seconds of activity daily."
- Step 3: **TRACK** -- "Sync your device and watch your name climb the leaderboard."
- Step 4: **WIN** -- "Earn digital trophies, exclusive rewards, and the ultimate bragging rights."
- Keep the 4-column grid layout, icons, animations, and CTA button

### 6. Event Section (PortfolioSection.tsx) -- F.R.E.E. Acronym Integration
**Current**: 4 feature cards (Marathon, Bootcamp, Vibe Village, Redemption Pavilion)
**New**: Restructure the 4 cards around the F.R.E.E. acronym from your copy:
- **F -- FITNESS**: The 20K 4 GLORY Race, Hydrox-style extreme bootcamps, mass group workouts
- **R -- RECREATION**: Vibe Village, Green Carpet Football, Live Music, Chill Zones
- **E -- EXPLORATION**: VR Real Estate experiences, Art and Makeup Masterclasses, Networking
- **E -- EXPERIENCE**: High-energy fusion of nostalgia, pop culture, and future-proof health
- Add sub-headline: *"At the end of the 30 days, we gather for the FREE (Fitness Religion Experiential Event) -- a massive celebration of movement and culture."*
- Venue map, pricing badges, and CTA remain unchanged

### 7. Benefits Section (BenefitsSection.tsx) -- No Major Changes
Already well-aligned with perks/requirements structure. The ambassador framework matches the new copy.

### 8. Testimonials Section (TestimonialsSection.tsx) -- Selective Copy Update
- Add the new testimonial quote: *"I started for the rewards, but I stayed for the energy. Reclaiming my morning walk was the best thing I did this year."*
- Update the live counter stat from "10,000+ Ambassadors Joining" to include "Builders" language: "2,000+ Builders Registered" (aligning with the new copy's "Builders, not consumers" theme)
- Badge text: *"Strong Feels Good. Join the 2,000+."*

### 9. FAQ Section (FAQSection.tsx) -- Question Updates
Replace/merge with the new copy's FAQ entries:
- "Do I need a smartwatch?" -- No! Any smartphone with a tracking app works.
- "Is it only for athletes?" -- Absolutely not. It's for anyone with a pulse and a desire to move.
- "Where is the main event?" -- Simultaneous locations (keep flexible placeholder)
- "What do I get for registering?" -- Access to the 30-day challenge, digital certificate, FREE event entry.
- Keep existing questions about streak insurance and beginner-friendliness that aren't duplicated

### 10. Final CTA Section (FinalCTASection.tsx) -- New Closer Copy
**Current**: "Your Legacy Starts Now."
**New**:
- Headline: *"Stop Scrolling. Start Building."*
- Body: *"Your 2,004 steps start today. Are you ready to evolve?"*
- CTA button: "REGISTER FOR THE 2004 M00VE EXPERIENCE"
- Keep the big 2004 number, countdown timer, and proverb

### 11. Cleanup: Remove Legacy "Innerspace" Content
- **CommunitySection.tsx** and **FounderSection.tsx** still contain Innerspace interior design copy (references to "decor", "Ayomide Elizabeth Temidayo", "Industrial Chemistry"). These are not used in the Index page currently but should be flagged for future cleanup or repurposing into a "2004 Estate" founder story (Section 5 of your new copy: "A Foundation for Better Living").

## What Stays Untouched
- All animation systems (scroll, parallax, countdown, bouncing ball, screen shake)
- Layout grids and responsive breakpoints
- Component architecture and file structure
- Color palette and typography
- Partners bar, leaderboard preview, and page routing
- Activities carousel content and images

## Technical Details
Files to modify:
- `src/components/sections/HeroSection.tsx` -- subtitle + CTA text only
- `src/components/sections/ProblemSection.tsx` -- headline, body copy, card content
- `src/components/sections/SolutionSection.tsx` -- minor body copy bridge
- `src/components/sections/HowItWorksSection.tsx` -- 4 step titles + descriptions
- `src/components/sections/PortfolioSection.tsx` -- F.R.E.E. card restructure + sub-headline
- `src/components/sections/TestimonialsSection.tsx` -- add quote, update stats language
- `src/components/sections/FAQSection.tsx` -- replace/merge FAQ entries
- `src/components/sections/FinalCTASection.tsx` -- headline + body + CTA text

No new files, no new dependencies, no structural changes.

