

# Move Fitness Open Day to Past Event + Add Photo Gallery

## Overview

The "Fitness Open Day & Medical Outreach" with Vaib Nation has already taken place. We need to:
1. Move it from "Upcoming" to "Past" in the Events hub
2. Update its detail page to a recap format with an event photo gallery showcasing the 10 uploaded images

## Changes

### 1. Copy uploaded images to the project

Copy all 10 event photos into `src/assets/events/fitness-open-day/` with clean filenames:
- `dancing-warmup.jpg` (IMG_0100)
- `finish-embrace.jpg` (IMG_0026)
- `plank-challenge.jpg` (IMG_0034)
- `coach-stance.jpg` (IMG_0042)
- `vaib-banner.jpg` (IMG_0058)
- `juice-station.jpg` (IMG_0154)
- `mc-address.jpg` (IMG_9981)
- `plank-wide.jpg` (IMG_0035)
- `athlete-prep.jpg` (IMG_0038)
- `crowd-workout.jpg` (IMG_0047)

### 2. Update Events hub listing (`src/pages/Events.tsx`)

Change the Fitness Open Day entry from `status: 'upcoming'` to `status: 'past'`, update the date to "February 28, 2026", and change the CTA from "View Event" to "View Recap".

### 3. Refactor Fitness Open Day detail page (`src/pages/FitnessOpenDay.tsx`)

Convert from a "coming soon" format to a past-event recap page (following the BritMiniMarathon pattern):

- Update the hero subtitle to indicate it's a past event
- Add a "Past Event" badge instead of the "Upcoming" styling
- Change the summary copy to past tense (recap language)
- Add a photo gallery section using the masonry layout pattern from BritMiniMarathon
- All 10 photos displayed in a responsive masonry grid with hover captions
- Keep the existing activities section (as "What Went Down" instead of "What to Expect")
- Keep partner logos (Fitness Religion, EHA Clinics)
- Update the CTA to "Register for 2004 M00VE" (pointing to the next event)

## Technical Details

- Follow the existing BritMiniMarathon recap page pattern: `InnerPageHero` > Back link > Summary with Past Event badge > Photo gallery with masonry layout + hover captions > CTA
- Import images as ES6 modules from `src/assets/events/fitness-open-day/`
- No database or routing changes needed (route already exists at `/events/fitness-open-day`)

### Files Changed

| File | Action |
|------|--------|
| `src/assets/events/fitness-open-day/*.jpg` | Create (copy 10 uploaded images) |
| `src/pages/Events.tsx` | Edit (move entry to past) |
| `src/pages/FitnessOpenDay.tsx` | Edit (convert to recap page with photo gallery) |

