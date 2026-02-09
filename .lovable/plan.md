

# "2004 Is Everything" Activities Section + Visual Energy Upgrade

## Overview
Create a new high-impact section that breaks down how the number **2004** anchors every activity in the challenge -- steps, seconds, reps, meters -- making it clear that 2004 is not just a number but a universal daily standard. Additionally, use the uploaded athlete images throughout the site to amplify the high-octane urban energy.

## The New Section: "2004 Is Everything"

### Concept
A visually striking, image-rich section that showcases 6 different activity categories, each anchored to 2004. Every card pairs one of the uploaded athlete images with a specific discipline, reinforcing that no matter your preferred activity, **2004 is your daily floor**.

### Activity Cards (using uploaded images)

| Activity | 2004 Means... | Image |
|----------|--------------|-------|
| **RUN** | 2004 meters | Sprint image |
| **BOX** | 2004 punches | Boxer image |
| **LIFT** | 2004 reps | Kettlebell image |
| **JUMP** | 2004 jumps | Box jump image |
| **TRAIN** | 2004 seconds | Battle ropes image |
| **MOVE** | 2004 steps | Burpee/parkour image |

### Layout
- Section heading: "ONE NUMBER. EVERY DISCIPLINE." with a badge "YOUR 2004, YOUR WAY"
- 6 cards in a responsive grid (2 columns on mobile, 3 on desktop)
- Each card features:
  - Full-bleed athlete image with a dark gradient overlay
  - Bold activity name (e.g., "RUN") in massive display type
  - The metric (e.g., "2004 METERS") in neon green accent
  - A one-line tagline
- Staggered scroll-reveal animations using existing `useStaggerAnimation` hook
- Cards have a subtle hover-lift effect with border glow

### Placement on Homepage
Inserted **after the Solution Section** and **before How It Works** -- this is the natural narrative flow:
1. Problem (why resolutions fail)
2. Solution (2004 was discovered)
3. **"2004 Is Everything" (here's how it applies to ANY activity)** -- NEW
4. How It Works (the 4-step system)

## Technical Details

### New Files
- `src/components/sections/ActivitiesSection.tsx` -- the new section component

### Image Handling
- Copy all 6 uploaded images to `src/assets/activities/` for proper bundling
- Import as ES6 modules in the component
- Images used: battle ropes, boxer, sprint, jump squat, kettlebell, box jump
- The burpee/parkour images serve as alternates (parkour for "MOVE", burpee for "PUSH")

### Files to Modify
- `src/pages/Index.tsx` -- import and insert `ActivitiesSection` between `SolutionSection` and `HowItWorksSection`

### Component Architecture
- Uses existing `useStaggerAnimation` and `useScrollAnimation` hooks
- Dark background (`bg-primary`) to match surrounding sections
- Cards use `object-cover` with aspect ratio constraints for consistent image sizing
- Responsive grid: `grid-cols-2 lg:grid-cols-3`
- Each card has a gradient overlay (`bg-gradient-to-t from-black/80 via-black/30 to-transparent`) so text remains readable over images
- Hover state: border transitions to `border-secondary` with subtle scale

### Animation Details
- Section header fades up on scroll (existing pattern)
- Cards stagger in with 120ms delay between each (6 cards total)
- A closing line/proverb fades in after cards are visible (consistent with other sections)

### No Additional Dependencies
- Uses existing Tailwind utilities, Hugeicons, and scroll animation hooks
- No new packages needed

