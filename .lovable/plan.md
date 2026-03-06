

# 20K 4 GLORY Race — Dedicated Section + Prize Update + Race FAQ

## Overview

Create a visually rich, dedicated "20K 4 GLORY Race" section on the Challenge page with race details, a ₦6M prize pool breakdown (male + female categories), terrain info, and a race-specific FAQ. Also update the existing PrizeSection to clearly separate the Steps Challenge prizes from the Race prizes.

## Changes

### 1. New component: `src/components/sections/RaceSection.tsx`

A large, cinematic section dedicated to the 20K 4 GLORY Race with:

- **Hero banner** — Bold headline "20K 4 GLORY" with tagline "Run for Glory. Run 3–4 Terrains." and race distance/date stats
- **Race overview** — Brief description of the 22km endurance race through Lekki, multi-terrain (road, trail, bridge, sand)
- **Prize pool visual** — ₦6M total, displayed as a podium-style layout with male and female categories side by side:

```text
  MALE CATEGORY          FEMALE CATEGORY
  1st — ₦1,500,000       1st — ₦1,500,000
  2nd — ₦1,000,000       2nd — ₦1,000,000
  3rd — ₦500,000         3rd — ₦500,000
```

- Total prize pool callout: "₦6,000,000 IN CASH PRIZES"
- **Race route placeholder** — A styled container with a note like "Race route map coming soon — configured via Google Maps" (ready for you to provide the actual route embed later)
- **Terrain cards** — 3–4 terrain type cards (Road, Trail, Bridge/Overpass, Sand) with icons and short descriptions
- **Race Day Info FAQ** — Accordion with race-specific questions:
  - What is the race distance?
  - What terrains will I run on?
  - What time does the race start?
  - Is there a cutoff time?
  - What do I need to bring on race day?
  - Are there water stations on the route?
  - How do I register for the race?
  - Is the race open to all fitness levels?

### 2. Update `src/pages/Challenge.tsx`

Import and place `RaceSection` in the page flow — after `DDayActivitiesSection` and before `TestimonialsSection`, so the race details sit naturally after the D-Day overview.

### 3. Update `src/components/sections/PrizeSection.tsx`

- Add a subheading clarifying these are the **Steps Challenge** prizes (21-day leaderboard)
- Add a teaser line at the bottom: "Racing? The 20K 4 GLORY has ₦6M in prizes →" linking down to the Race section

### Files Changed

| File | Action |
|------|--------|
| `src/components/sections/RaceSection.tsx` | Create — full race section with prize pool, terrains, route placeholder, and race FAQ |
| `src/pages/Challenge.tsx` | Edit — import and place RaceSection |
| `src/components/sections/PrizeSection.tsx` | Edit — clarify as Steps Challenge prizes, add race prize teaser |

