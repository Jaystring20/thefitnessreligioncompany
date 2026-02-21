
# Separate "Fitness Meets Life" Themes into 4 Cards

## What's Changing

The current "Fitness Meets Life" section has 3 theme cards:
1. Fitness & Nutrition
2. Fitness & Urban Culture & Lifestyle (combined)
3. Fitness & Occupational Health

We'll split card #2 into two separate cards, creating 4 total:
1. **Fitness & Nutrition** -- keep as-is
2. **Fitness & Urban Culture** -- retains the urban/street movement angle
3. **Fitness & Lifestyle** -- new card about wearable tech, athleisure, recovery tools, and fitness-integrated daily living
4. **Fitness & Occupational Health** -- keep as-is

## Content Plan

**Fitness & Urban Culture** (revised from combined card)
- Tag: "Fitness & Urban Culture"
- Headline: "The City Is Your Gym."
- Description: Same as current -- about street, parks, plaza programming
- Image: `community-kick-duo.jpg` (keep current)

**Fitness & Lifestyle** (new card)
- Tag: "Fitness & Lifestyle"
- Headline: "Wear It. Track It. Live It."
- Description: "From wearable tech and smart trackers to athleisure fashion and recovery routines -- fitness is no longer just what you do at the gym. It's how you dress, how you recover, and how you move through every day."
- Image: `community-dancer.jpg` -- best available option showing lifestyle/movement expression
- Icon: `StarIcon` or similar lifestyle-oriented icon

## Layout Change

The grid changes from `grid-cols-1 md:grid-cols-3` to `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` to accommodate 4 cards cleanly.

## Technical Details

**File:** `src/pages/FitnessReligion.tsx`

1. Update the `themes` array in `WhatWeDoSection` (lines 388-412):
   - Keep card 1 (Nutrition) as-is
   - Modify card 2: change tag to "Fitness & Urban Culture" (remove "& Lifestyle")
   - Add new card 3: Fitness & Lifestyle with new copy, using `communityDancerImg` (already imported)
   - Keep card 4 (Occupational Health) as-is

2. Update the grid class (line 424) from `md:grid-cols-3` to `md:grid-cols-2 lg:grid-cols-4`

| File | Change |
|---|---|
| `src/pages/FitnessReligion.tsx` | Split theme card, add new Lifestyle card, update grid to 4 columns |
