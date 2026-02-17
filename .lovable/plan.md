
# Restructure: Fitness Religion Landing Page as Homepage + 2004 M00VE as Standalone Page

## What the User Wants

1. **New Homepage (`/`)** — A Fitness Religion Company landing page, drawing copy and messaging from the uploaded PDF deck.
2. **2004 M00VE Challenge moved to its own page** (`/2004-moove` or `/challenge`) — All current homepage content becomes a standalone section accessible from the nav.
3. **Navigation updated** — "Register" menu item removed (the "Register Now" button already exists); a new menu link to the 2004 M00VE Challenge page added.

---

## Copy Extracted from the PDF

The document is the **Fitness Religion / Fitness Fiesta Industry Presentation**. Here is the usable content:

**Core Brand Statement:**
> "We perceive fitness to be a way of life, and not just an activity to be forced into."
> — Fitness Religion

**The Problem (Statistics):**
- Less than 5% of adults participate in 30 minutes of physical activity per day
- Only 1 in 3 adults receive the recommended amount of physical activity each week
- The estimated cost of obesity-related illness will top $1.2 trillion/year from 2025
- 21 million overweight and 12 million obese persons in Nigeria (ages 15+) in 2020

**The Quote:**
> "We do not stop exercising because we grow old — we grow old because we stop exercising."
> — Dr. Kenneth Cooper

**Fitness Religion Mission Pillars (from the Fitness Fiesta Objectives):**
- Celebrating Cultural Diversity, Lifestyle and Wellness
- An Ecosystem for Partnerships and Innovation
- Building a veritable platform that brings together whole communities to promote diverse fitness and wellness campaigns across cities and inter-cities within Nigeria and beyond

**Fitness & Lifestyle Themes:**
- Fitness & Nutrition: "When healthy eating habits become a lifestyle, we are healthier and happier."
- Fitness & Urban Culture: "Many urban communities are starting to embrace fitness as a lifestyle."
- Fitness & Occupational Health: "A workout or short exercise at work may improve job performance, productivity and the overall workplace environment."

**UN SDG Alignment:**
- Aligned with UN Sustainable Development Goal 3: Good Health & Well-Being

**Flagship Event (Fitness Fiesta):**
- FITNESS BAZAAR: vendors, exhibitors, fitness products & services
- LIFESTYLE & MUSIC: live music, DJ performances
- WELLNESS & HEALTH: talks, masterclasses, training sessions

**Event Activities:**
- 5km Run, Spinning Class, HIIT Sessions, Zumba

---

## New Site Architecture

```text
/ (Home)         → Fitness Religion Company landing page (NEW)
/challenge       → 2004 M00VE Experience (current homepage content)
/about           → About (unchanged)
/sponsors        → Sponsors (unchanged)
/leaderboard     → Leaderboard (unchanged)
/contact         → Contact (unchanged)
```

**Navigation (Header) changes:**
- Home → `/`
- The Challenge → `/challenge` (replaces or supplements current "Home" link)
- About → `/about`
- Sponsors → `/sponsors`
- Leaderboard → `/leaderboard` (live dot)
- Contact → `/contact`
- ~~Register~~ → REMOVED (Register Now CTA button remains)

---

## Files to Create / Modify

### 1. NEW: `src/pages/FitnessReligion.tsx` (New Homepage)

A full landing page for Fitness Religion Company with these sections:

**Section 1 — Hero**
- Headline: "FITNESS IS A WAY OF LIFE."
- Sub-headline: "We perceive fitness to be a way of life, and not just an activity to be forced into."
- Badge: "POWERED BY FITNESS RELIGION COMPANY"
- CTA button: "EXPLORE THE 2004 M00VE CHALLENGE" → links to `/challenge`
- Secondary CTA: "LEARN MORE ABOUT US" → links to `/about`
- Use existing activity images from `src/assets/activities/` as background/accent

**Section 2 — The Problem (Stats)**
- Headline: "The World Is Moving Less."
- Three stat cards:
  - `< 5%` — of adults get 30 minutes of daily physical activity
  - `1 in 3` — adults get the recommended weekly activity
  - `$1.2 Trillion` — annual cost of obesity-related illness from 2025
- Sourced directly from the PDF

**Section 3 — The Quote**
- Full-width dark quote block:
  > "We do not stop exercising because we grow old — we grow old because we stop exercising."
  > — Dr. Kenneth Cooper, Air Force Colonel & Doctor of Medicine

**Section 4 — Mission Pillars**
Three cards:
- 🌍 Cultural Diversity & Wellness — "Celebrating cultural diversity, lifestyle and wellness across communities."
- 🤝 Partnerships & Innovation — "An ecosystem for partnerships and innovation in the fitness industry."
- 🏙️ Community Across Cities — "Promoting fitness and wellness campaigns across cities and inter-cities within Nigeria and beyond."

**Section 5 — What We Do (Fitness Themes)**
Three cards (drawn from PDF pages 6-8):
- Fitness & Nutrition
- Fitness & Urban Culture
- Fitness & Occupational Health

**Section 6 — UN SDG Alignment**
Simple banner: "We're aligned with the United Nations Sustainable Development Goal 3: Good Health & Well-Being."

**Section 7 — The 2004 M00VE Experience CTA**
Dark section linking to the challenge:
- Headline: "Our Flagship Initiative: The 2004 M00VE Experience"
- Description about the challenge being an outgrowth of the Fitness Religion mission
- Button: "JOIN THE CHALLENGE" → `/challenge`

**Partners Bar** — reuse existing `<PartnersBar />` component

---

### 2. NEW: `src/pages/Challenge.tsx` (2004 M00VE standalone page)

Move the entire current `src/pages/Index.tsx` content here. This file simply renders:
```tsx
<HeroSection />
<scroll indicator>
<PartnersBar />
<ProblemSection />
<SolutionSection />
... (all current Index sections)
```

---

### 3. MODIFY: `src/pages/Index.tsx`

Replace its content with the new Fitness Religion landing page (import `FitnessReligion` and render it, or inline it).

---

### 4. MODIFY: `src/App.tsx`

Add the new `/challenge` route for the 2004 M00VE Challenge page.

```tsx
<Route path="/" element={<Layout><FitnessReligionPage /></Layout>} />
<Route path="/challenge" element={<Layout><Challenge /></Layout>} />
```

---

### 5. MODIFY: `src/components/Header.tsx`

Update `navItems` array:
- Keep: Home (`/`), About, Sponsors, Leaderboard, Contact
- Add: "The Challenge" → `/challenge`
- Remove: "Register" (href: `/#register`)

New nav order:
```
Home | The Challenge | About | Sponsors | Leaderboard | Contact
```

---

## Technical Notes

- The Fitness Religion landing page will reuse existing design tokens (colors, fonts, animation hooks) for consistency
- Activity images (`src/assets/activities/`) will be reused as visual accents in the new homepage
- The Fitness Religion logo from `src/assets/logos/fitness-religion-logo.png` will be used in the new page
- All scroll animations will use the existing `useScrollAnimation` and `useStaggerAnimation` hooks
- The `Register Now` button in the header will link to `/challenge#register` so it still works correctly
- The `/#register` anchor links throughout the current challenge sections will be updated to `/challenge#register`
