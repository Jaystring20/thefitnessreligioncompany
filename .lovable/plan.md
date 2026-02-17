
# Replace "Fitness Fiesta" Section with the 2004 M00VE / F.R.E.E. Event Section

## What Needs to Change

In `src/pages/FitnessReligion.tsx`, the `FitnessFestaSection` component (lines 272–307) currently reads:

- **Heading**: "The Fitness Fiesta."
- **Sub-label**: "Flagship Event"
- **Description**: references the Fitness Fiesta with activities like 5km Run, Spinning, HIIT, Zumba
- **Cards**: Fitness Bazaar, Lifestyle & Music, Wellness & Health
- **No link** to the challenge page

This needs to be replaced with the **2004 M00VE Experience** as the flagship event, using the F.R.E.E. framework (the same four pillars shown on the `/challenge` Event section), and include a clear CTA button linking to `/challenge`.

---

## Replacement Content

**Label**: "Flagship Event"
**Heading**: "The 2004 M00VE Experience."
**Sub-description**: The 2004 M00VE Experience is Fitness Religion's flagship event — a 30-day community challenge culminating in the F.R.E.E. (Fitness Religion Experiential Event), a massive celebration of movement and culture.

**Four F.R.E.E. framework cards** (matching what's on the event page):
- F — FITNESS: The 20K 4 GLORY Race, Hydrox-style extreme bootcamps, and mass group workouts.
- R — RECREATION: Vibe Village, Green Carpet Football, Live Music, and Chill Zones.
- E — EXPLORATION: VR Real Estate experiences, Art & Makeup Masterclasses, and Networking.
- E — EXPERIENCE: A high-energy fusion of nostalgia, pop culture, and future-proof health.

**CTA Button**: "EXPLORE THE CHALLENGE →" linking to `/challenge`

---

## File to Modify

**`src/pages/FitnessReligion.tsx`** — Lines 272–307 (the `FitnessFestaSection` component):

1. Rename the component function from `FitnessFestaSection` to `FlagshipEventSection` for clarity
2. Replace the heading and description copy entirely
3. Replace the 3-card grid with the 4 F.R.E.E. framework cards (2×2 on mobile, 4-col on large screens)
4. Add a `<Link to="/challenge">` CTA button below the cards
5. Update the page assembly at line 393 to use `<FlagshipEventSection />` instead of `<FitnessFestaSection />`

---

## Technical Notes

- `Link` is already imported from `react-router-dom` at the top of the file — no new imports needed
- The styling will match the existing dark card pattern (`bg-primary border border-secondary/15`) used throughout the homepage
- The CTA button will use the existing `btn-hero` class for consistency
- No other files need to change — only `src/pages/FitnessReligion.tsx`
