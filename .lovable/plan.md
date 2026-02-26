

# Challenge Page Enhancements: Registration Integration + D-Day Infographics

## Overview

Two major additions to the `/challenge` page:

1. **Challenge Details Section** -- A new infographic-style section that visually breaks down the 21-day challenge with key details (dates, daily target, how tracking works, what you win)
2. **D-Day Event Infographics Section** -- A new visual section showcasing the April 4th main event activities: 20K 4 GLORY Race, Vibe Village, Masterclasses, 2004s Extreme Fitness Bootcamp, and Fitness Challenges

---

## 1. New Section: "Challenge Breakdown" Infographic

**New file: `src/components/sections/ChallengeBreakdownSection.tsx`**

A visually rich infographic section placed between `SolutionSection` and `PrizeSection` on the challenge page. It will include:

- **Header**: "21 DAYS OF EVOLUTION" with badge "THE CHALLENGE"
- **Timeline Strip**: Visual 21-day timeline showing March 14 to April 3, 2026
- **Info Cards Grid** (2x2 or 4-column on desktop):
  - **Daily Target**: "2,004 Steps / Seconds" -- your non-negotiable floor every day
  - **Duration**: "21 Days" -- March 14 to April 3, 2026
  - **Tracking**: "Log via App" -- Track your daily activity and stay accountable
  - **Reward**: "Ambassador Status" -- Complete all 21 days to earn your badge + event pass
- **Visual Metric Bar**: A progress-style bar showing Day 1 to Day 21 with milestone markers (Day 7: "Finding rhythm", Day 14: "Halfway legend", Day 21: "Ambassador unlocked")
- **CTA**: "Register Now" linking to `#register`

---

## 2. New Section: "D-Day Activities" Infographic

**New file: `src/components/sections/DDayActivitiesSection.tsx`**

A high-energy infographic section placed after the existing `EventSection` (PortfolioSection) on the challenge page. It showcases the main event day activities with generated/improvised visuals using icons and bold typography:

- **Header**: "APRIL 4TH -- THE MAIN EVENT" with subtitle "Here's what's going down"
- **Activity Cards** (visually distinct, icon-driven cards):
  1. **20K 4 GLORY Race** -- "22KM race route through Lekki. The ultimate test of endurance." Icon: running/route. Accent color styling.
  2. **Vibe Village** -- "Live DJs, food vendors, chill zones, and good energy all day." Icon: music/tent. 
  3. **Masterclasses** -- "Learn from top coaches, nutritionists, and wellness experts." Icon: graduation/teaching.
  4. **2004s Extreme Fitness Bootcamp** -- "High-intensity bootcamp stations. Push past your limits." Icon: dumbbell/fire.
  5. **Fitness Challenges** -- "Plank-offs, sprint duels, and team relay competitions with prizes." Icon: trophy/target.
- Each card features: large icon, activity name, short description, and a subtle accent border
- **Event Schedule Strip**: A horizontal timeline showing approximate times (7AM: Gates Open, 8AM: Race Start, 10AM: Bootcamp, 12PM: Masterclasses, 2PM: Vibe Village, 5PM: Awards)
- **CTA**: "Secure Your Spot" linking to `#register`

---

## 3. Update Challenge Page Layout

**Edit: `src/pages/Challenge.tsx`**

Insert the two new sections into the page flow:

```text
HeroSection
  Scroll indicator
ManifestoSection
PartnersBar
ProblemSection
SolutionSection
  --> NEW: ChallengeBreakdownSection (21-day challenge details)
PrizeSection
CultureStatementSection
ActivitiesSection
HowItWorksSection
BenefitsSection
EventSection (existing F.R.E.E. pillars)
  --> NEW: DDayActivitiesSection (D-Day activity infographics)
TestimonialsSection
CommunitySection
LeaderboardPreview
FAQSection
FinalCTASection (registration)
```

---

## Technical Notes

- Both new sections follow the existing pattern: `useScrollAnimation` hooks, `section-container`, stagger animations, HugeIcons for icons, and the established color palette (secondary gold, accent green, primary dark).
- No new images needed -- the sections rely on icon-driven infographic design with bold typography and accent colors, consistent with the "High-Octane Urban Performance" visual direction.
- No database or backend changes required.

## Files Changed

| File | Action |
|------|--------|
| `src/components/sections/ChallengeBreakdownSection.tsx` | Create |
| `src/components/sections/DDayActivitiesSection.tsx` | Create |
| `src/pages/Challenge.tsx` | Edit (add 2 new section imports + placement) |

