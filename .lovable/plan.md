
# Add Community Gallery to Home Page

## What's Changing

The "THIS IS YOUR COMMUNITY" section — with the two-row infinite scroll gallery — currently only appears on the `/challenge` page. The request is to also show it on the main home page (`/`).

Since `CommunitySection` is already a fully self-contained component in `src/components/sections/CommunitySection.tsx`, this is a one-file change: import it into `FitnessReligion.tsx` and insert it at the right point in the page.

## Where It Goes

The best position on the home page is **between `FlagshipEventSection` and `SDGBanner`** — after showcasing the flagship event and the community photos already in that section, the full gallery naturally extends that momentum before the SDG alignment banner and the final CTA.

```text
[FlagshipEventSection]   ← "The 2004 M00VE Experience" — F.R.E.E. framework cards
        ↓
[CommunitySection]       ← "THIS IS YOUR COMMUNITY" — two-row infinite scroll  ← NEW
        ↓
[SDGBanner]              ← UN SDG alignment strip
        ↓
[ChallengeCTASection]    ← "Ready to Reclaim Your Vitality?" — final CTA
```

This flow reads: _here's the event → here's the real community who shows up → here's why it matters globally → here's how to join._

## Files to Modify

### `src/pages/FitnessReligion.tsx` — 2 small changes

1. **Add import** at the top of the file (alongside existing imports):
   ```tsx
   import CommunitySection from '@/components/sections/CommunitySection';
   ```

2. **Insert component** in the page assembly block (lines 597–612), between `<FlagshipEventSection />` and `<SDGBanner />`:
   ```tsx
   const FitnessReligion = () => {
     return (
       <>
         <HeroSection />
         <PartnersBar />
         <StatsSection />
         <QuoteSection />
         <MissionSection />
         <WhatWeDoSection />
         <FlagshipEventSection />
         <CommunitySection />   {/* ← NEW */}
         <SDGBanner />
         <ChallengeCTASection />
       </>
     );
   };
   ```

No CSS changes needed — all the gallery animation classes (`community-gallery-slider`, `community-gallery-track-left`, `community-gallery-track-right`, `community-gallery-tile`, `galleryScrollLeft`, `galleryScrollRight` keyframes) are already in `src/index.css` from the earlier implementation.

No new assets needed — the 10 community photos are already imported and used inside `CommunitySection.tsx`.

## Result

The home page gets the exact same cinematic two-row infinite scroll gallery with:
- Row 1 scrolling left at 40s, Row 2 scrolling right at 50s
- Edge fades dissolving tiles at both ends
- Hover pausing animation + caption sliding up
- The "Culture of Fitness" branded event photo included as a tile
- The "Strength is not given. It's built — together." pull quote below
- The section header: "REAL PEOPLE. REAL STREETS." / "THIS IS YOUR COMMUNITY."
