

# Restructure Events Navigation and Pages

## Overview

This plan reorganizes the navigation to reduce top-level menu items by moving Gallery under the Events dropdown, and creates a proper multi-event architecture for Fitness Religion's event history -- starting with the upcoming 2004 M00VE Experience and the past Brit Mini Marathon (April 2025).

---

## Navigation Changes

**Current Events dropdown:**
- The Challenge
- Sponsors
- About the M00VE

**New Events dropdown:**
- Events Hub (landing page)
- 2004 M00VE Challenge
- Brit Mini Marathon
- Gallery
- Sponsors

"Gallery" will be removed from the top-level menu and placed inside the Events dropdown.

---

## New Pages

### 1. Events Hub Page (`/events`)
A card-based landing page listing all Fitness Religion events:
- **Upcoming events** highlighted at the top (2004 M00VE Experience with date, location, and CTA)
- **Past events** below (Brit Mini Marathon with recap badge and link)
- Each card shows: event name, date, location, brief description, and a link to the detail page
- Consistent styling with the rest of the site (dark theme, accent colors, scroll animations)

### 2. Brit Mini Marathon Page (`/events/brit-mini-marathon`)
A recap page for the April 2025 event:
- Hero section with event name, date (April 2025), and "Past Event" badge
- Brief event summary/description
- Photo and video gallery pulled from existing assets (reusing content already on the Gallery page tagged to this event)
- Link back to Events Hub

---

## File Changes

### Modified Files

1. **`src/components/Header.tsx`**
   - Update `navItems` array: remove `Gallery` from top-level, add `Events Hub`, `Brit Mini Marathon`, and `Gallery` to the Events dropdown children
   - Update `isFitnessReligionPage` to include new event routes

2. **`src/App.tsx`**
   - Add routes: `/events`, `/events/brit-mini-marathon`
   - Keep existing `/challenge`, `/gallery`, `/sponsors` routes working

### New Files

3. **`src/pages/Events.tsx`**
   - Card-based events hub with upcoming/past event sections
   - Cards link to individual event pages

4. **`src/pages/BritMiniMarathon.tsx`**
   - Summary + gallery recap page
   - Uses `InnerPageHero` component for consistency
   - Displays curated photos/videos from the existing gallery assets

---

## Technical Details

- The existing `/challenge` route remains unchanged -- it continues to serve the full 2004 M00VE Experience page
- The `/gallery` route still works but is now accessed primarily through the Events dropdown
- The "About the M00VE" link (`/about-moove`) stays in the dropdown but may be relabeled for clarity
- No database changes required
- No new dependencies needed

