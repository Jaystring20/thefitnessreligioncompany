
# Add "EXPERIENCE" to "THE 2004 M00VE" Branding

## Overview
Update the event name across the entire site from "THE 2004 M00VE" to "THE 2004 M00VE EXPERIENCE" (or contextually appropriate variations) to properly reflect that this is an experiential event.

## Changes

### 1. Hero Section (`src/components/sections/HeroSection.tsx`)
- Add a fourth animated line **"EXPERIENCE"** below "M00VE" in the headline, with its own mask-reveal animation (delay ~1.6s) styled in muted gold (secondary color) to complement the existing text hierarchy
- Shift the subtitle animation delay slightly to accommodate the new line

### 2. Inner Page Heroes (page-level updates)
Update the `title` prop passed to `InnerPageHero` on each page:
- **About page** (`src/pages/About.tsx`): "ABOUT THE M00VE" becomes "ABOUT THE M00VE EXPERIENCE"
- **Leaderboard page** (`src/pages/Leaderboard.tsx`): Update hero title to include "EXPERIENCE"
- **Sponsors page** (`src/pages/Sponsors.tsx`): Update hero title to include "EXPERIENCE"

### 3. About Page Content (`src/pages/About.tsx`)
- Update "What is THE 2004 M00VE?" heading to "What is THE 2004 M00VE EXPERIENCE?"
- Update body copy references from "The 2004 M00VE" to "The 2004 M00VE Experience"
- Update partner descriptions that reference the campaign name

### 4. Sponsors Page (`src/pages/Sponsors.tsx`)
- Update "Why Sponsor The 2004 M00VE?" to "Why Sponsor The 2004 M00VE Experience?"

### 5. Footer (`src/components/Footer.tsx`)
- Update copyright text from "2004 M00VE" to "2004 M00VE Experience"

### 6. Portfolio/Event Section (`src/components/sections/PortfolioSection.tsx`)
- Already says "The 2004 M00VE Experience" -- no change needed

### 7. Hero Badge (`src/components/sections/HeroSection.tsx`)
- Already says "THE 2004 M00VE EXPERIENCE" -- no change needed

## Technical Details
- The hero headline addition is a new `<span>` block inside the existing `<h1>` with `animate-mask-reveal` class and appropriate delay
- "EXPERIENCE" will be styled in `text-secondary` (muted gold) to create visual hierarchy: THE (white) > 2004 (gold sweep) > M00VE (white + green 00) > EXPERIENCE (gold)
- All other changes are simple text string updates across pages
- No new files or dependencies required
