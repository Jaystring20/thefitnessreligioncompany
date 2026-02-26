

# Event Hub Updates and Contact Page Fix

## Overview

Three changes: (1) Replace the Pocari Sweat video on the Brit Mini Marathon page with the uploaded video, (2) add a new "F.R.E.E Mini Series" past event powered by Pocari Sweat, and (3) replace the phone number on the Contact page with a second email address.

---

## 1. Brit Mini Marathon -- Swap Video

**File: `src/pages/BritMiniMarathon.tsx`**

- Copy the uploaded video (`VID-20250724-WA0022_1.mp4`) to `public/gallery/brit-marathon-1.mp4` (overwriting the old Pocari Sweat file)
- The existing videos array and video player section stay as-is since the file path remains the same

---

## 2. New Past Event: "F.R.E.E Mini Series"

### New page: `src/pages/FREEMiniSeries.tsx`

A past event detail page (same structure as Brit Mini Marathon) with:
- **Hero**: "F.R.E.E MINI SERIES" with subtitle "2025 -- Lagos, Nigeria"
- **Back to Events** link
- **Summary**: Description of the Pocari Sweat-powered experiential mini series -- sprint showdowns, plank challenges, community workouts, and DJ energy
- **Past Event badge**, date (2025), location (Lagos, Nigeria)
- **Videos section**: Uses the existing gallery videos (`/gallery/video-1.mp4` through `/gallery/video-6.mp4`) which are from this event
- **Photos section**: Reuse relevant gallery images (sprint lineup, plank challenge, finish line, crew poses, etc.)
- **Partners strip**: Fitness Religion + Pocari Sweat logos
- **CTA**: "Register for 2004 M00VE" button

### Update Events Hub: `src/pages/Events.tsx`

Add a new entry to the `events` array as a past event:
- Title: "F.R.E.E Mini Series"
- Date: "2025"
- Location: "Lagos, Nigeria"
- Description: A Pocari Sweat-powered experiential fitness series featuring sprints, plank challenges, and community vibes
- Status: `past`
- Link: `/events/free-mini-series`
- Image: Pocari Sweat logo (`src/assets/logos/pocari-sweat-logo.png`)

### Add route: `src/App.tsx`

Register `/events/free-mini-series` pointing to the new `FREEMiniSeries` component, wrapped in `<Layout>`.

---

## 3. Contact Page: Replace Phone with Email

**File: `src/pages/Contact.tsx`**

- Replace the "Phone" block (icon, label, number) with a second "Email" block
- Label: "Email (Graham)"
- Value: `grham@thefitnessreligioncompany.com.ng`
- Swap `SmartPhone01Icon` for `Mail01Icon`

---

## Files Changed

| File | Action |
|------|--------|
| `public/gallery/brit-marathon-1.mp4` | Replace (copy uploaded video over old Pocari Sweat file) |
| `src/pages/FREEMiniSeries.tsx` | Create |
| `src/pages/BritMiniMarathon.tsx` | No change needed (video path unchanged) |
| `src/pages/Events.tsx` | Edit (add F.R.E.E Mini Series to past events) |
| `src/App.tsx` | Edit (add route) |
| `src/pages/Contact.tsx` | Edit (replace phone with email) |

