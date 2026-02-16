
# Add Quarterly Event Schedule Below the F.R.E.E. Cards

## What Changes

Below the four F.R.E.E. feature cards (Fitness, Recreation, Exploration, Experience), a new "Quarterly Events" block will be added explaining that these events are organized by Fitness Religion Company every quarter, with the upcoming schedule listed.

### New Content Block

A styled section will appear right after the F.R.E.E. grid containing:

1. **Intro line**: "The F.R.E.E. is a quarterly experiential event series organized by the Fitness Religion Company."
2. **Four quarterly event cards** displayed in a horizontal row (stacking on mobile):

| Quarter | Label | Date | Location |
|---------|-------|------|----------|
| Q1 | Edition 1 | April 4th, 2026 | Novare Lekki Mall, Lagos |
| Q2 | Edition 2 | Coming Soon | Location TBD |
| Q3 | Edition 3 | Coming Soon | Location TBD |
| Q4 | Edition 4 | Coming Soon | Location TBD |

The first card (April) will be highlighted with an accent border to show it's the active/confirmed edition. The remaining three will have a subtler style indicating "upcoming."

## Technical Details

### File: `src/components/sections/PortfolioSection.tsx`

- Add a new scroll animation hook for the quarterly block
- Insert a new JSX block between the F.R.E.E. feature grid (line 99) and the Venue Map (line 101)
- The block will use a `grid md:grid-cols-2 lg:grid-cols-4` layout matching the existing cards
- Each quarterly card will show the edition number, date, and location with consistent styling (dark card with border)
- The Q1 card gets `border-accent` styling; Q2-Q4 get `border-primary-foreground/10` with muted text
