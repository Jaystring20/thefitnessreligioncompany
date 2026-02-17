
# Image Integration & Storytelling Revamp Plan

## What These Photos Are

These are authentic, real-event photos from previous Fitness Religion sessions. They show:
- Real participants in motion (kicking, jumping, dancing)
- A genuine community gathering outdoors
- An MC/instructor leading from a red carpet stage
- Diverse participants of all body types enjoying themselves
- Raw, unfiltered energy — exactly what Peloton/Equinox would pay millions to recreate

This is the single most powerful asset upgrade the site can receive. Authentic imagery beats stock photography 100% of the time for community-driven fitness brands.

---

## Storytelling Strategy: Image-to-Section Mapping

The goal is to sequence the images so they narrate a story as the user scrolls:

```text
HOMEPAGE (/)
┌──────────────────────────────────────────────────────┐
│ HERO bg grid  → IMG_1749 + IMG_1751 + IMG_1719       │  Peak energy, first impression
│                  + existing stock images (mixed)      │
├──────────────────────────────────────────────────────┤
│ QUOTE section → IMG_1758 (woman leaping + fist)      │  Triumph, transformation
├──────────────────────────────────────────────────────┤
│ WHAT WE DO    → IMG_1761 replaces one stock card     │  Community movement in action
│ (3 cards)       IMG_1730 replaces another            │  Warmth, joy, belonging
├──────────────────────────────────────────────────────┤
│ FLAGSHIP CTA  → IMG_1683 (crew group shot)           │  Social proof, team identity
└──────────────────────────────────────────────────────┘

CHALLENGE PAGE (/challenge)
┌──────────────────────────────────────────────────────┐
│ COMMUNITY section (new) — full-width photo row       │
│   IMG_1690 | IMG_1730 | IMG_1683                     │  Between Testimonials & FAQ
│   "THIS IS YOUR COMMUNITY"                           │
├──────────────────────────────────────────────────────┤
│ HOW IT WORKS  → "M00VE" step card background         │  IMG_1723 (dancer) as backdrop
│                 "REGISTER" step card                  │  IMG_1690 (community welcome)
├──────────────────────────────────────────────────────┤
│ FINAL CTA bg  → IMG_1751 (max jump energy)           │  Full-bleed dark-overlaid bg
│                 as atmospheric background             │
└──────────────────────────────────────────────────────┘
```

---

## Specific Changes Per File

### 1. `src/assets/` — Copy all 9 photos
All 9 images copied to `src/assets/community/`:
- `community-kick-duo.jpg` (IMG_1761)
- `community-leap.jpg` (IMG_1758)
- `community-mc-kick.jpg` (IMG_1749)
- `community-mc-jump.jpg` (IMG_1751)
- `community-dancer.jpg` (IMG_1723)
- `community-smile.jpg` (IMG_1730)
- `community-magenta.jpg` (IMG_1719)
- `community-connect.jpg` (IMG_1690)
- `community-crew.jpg` (IMG_1683)

---

### 2. `src/pages/FitnessReligion.tsx` — Homepage

**A. Hero Section (`HeroSection` component)**
- The existing 3×2 grid uses stock activity images as background. Replace 3 of the 6 slots with the most kinetic real photos:
  - Slot 3 → `IMG_1749` (MC + red carpet kick — explosive energy)
  - Slot 4 → `IMG_1719` (magenta woman boxing — bold color punch)
  - Slot 5 → `IMG_1751` (max jump — peak kinetic frame)
  - Keep 3 existing stock images to balance out

**B. Quote Section (`QuoteSection` component)**
- Currently: pure text on dark bg with ambient glow
- Upgrade: add a split layout — quote text on the left, and `IMG_1758` (woman leaping with fist raised) on the right with a dark cinematic overlay and neon green accent border
- This image perfectly illustrates "We do not stop exercising because we grow old" — it shows joy and liberation

**C. What We Do Section (`WhatWeDoSection` component)**
- Currently uses stock images (kettlebell, parkour, battle-ropes)
- Replace:
  - "Fitness & Urban Culture" card → `IMG_1761` (kick duo) — "The City Is Your Gym"
  - "Fitness & Occupational Health" card → `IMG_1730` (smiling woman) — human warmth

**D. Flagship Event Section (`FlagshipEventSection` component)**
- Add a photo strip/mosaic row ABOVE the F.R.E.E. cards using `IMG_1683` (crew) + `IMG_1690` (women connecting) as a horizontal "proof strip" with dark overlay and caption: "Real community. Real results."

---

### 3. `src/components/sections/TestimonialsSection.tsx`
- The testimonial author avatars currently show initials in a gold circle
- Upgrade: Add a community mosaic photo row ABOVE the stats bar, using `IMG_1690` + `IMG_1730` + `IMG_1683` as horizontal 3-column photo strip with overlay text: "2,000+ Builders. One Movement."
- This gives the testimonials section powerful visual social proof before the quotes even load

---

### 4. New: `src/components/sections/CommunitySection.tsx` (rewrite)
- The current `CommunitySection.tsx` is legacy Innerspace content (wrong brand entirely — references "decorative painting classes" and "Innerspace")
- Replace entirely with a new **"You Belong Here"** community photo gallery section
- Layout: Full-width mosaic of `IMG_1761`, `IMG_1758`, `IMG_1719`, `IMG_1723` in a staggered 2×2 grid with:
  - Dark overlay on each photo
  - Short caption text on hover
  - Bold section headline: "THIS IS YOUR COMMUNITY"
  - Subtitle: "Real people. Real streets. Real movement."
- This section appears between `TestimonialsSection` and `FAQSection` on the Challenge page

---

### 5. `src/components/sections/FinalCTASection.tsx`
- Add `IMG_1751` (max jump, red carpet) as a full-bleed background image behind the entire section
- Apply a `bg-primary/85` dark overlay so the text remains readable
- This transforms the CTA from a plain dark section into a cinematic, atmospheric climax — the perfect visual payoff after scrolling the whole page
- The jumping figure becomes a subconscious metaphor for "this could be you"

---

### 6. `src/pages/Challenge.tsx`
- Add `<CommunitySection />` import and placement between `<TestimonialsSection />` and `<FAQSection />` sections

---

## Technical Approach

- All images imported as ES6 modules from `@/assets/community/` — this gives Vite proper bundling and optimization
- `object-position: center top` for portrait-ratio photos (most of these are tall/portrait format) to ensure faces and action moments are visible in landscape card slots
- Photos used as `background-image` in CSS where full-bleed overlay effects are needed (FinalCTA bg), imported image URL via inline style
- The `CommunitySection` rewrite removes the last legacy Innerspace reference in the codebase

---

## Visual Consistency with Brand

- All photos get a `bg-primary/40` to `bg-primary/70` gradient overlay — keeps the Deep Charcoal aesthetic intact
- Real photos are used for energy and proof; brand colors still dominate the UI chrome
- No white backgrounds added — the dark editorial system is preserved throughout
