

# Add More Fitness Open Day Photos

## Overview

Add 10 new event photos to both the Fitness Open Day recap page and the Gallery page.

## Changes

### 1. Copy images to project

Copy all 10 new photos into `src/assets/events/fitness-open-day/` with descriptive filenames:
- `group-warmup.jpg` (IMG_0082) - crowd doing warmup exercises
- `juice-bar-crew.jpg` (IMG_0112) - group posing at juice station
- `skater-vibes.jpg` (IMG_0128) - guy on rollerblades
- `cycling-crew.jpg` (IMG_0129) - bikers and skater
- `coach-drills.jpg` (IMG_0134) - coach leading drills
- `vaib-tent-scene.jpg` (IMG_9967) - crowd near Vaib tent
- `yoga-mat-energy.jpg` (IMG_9999) - woman pointing with yoga mat
- `vaib-flag-closeup.jpg` (IMG_0055) - Vaib flag with crowd behind
- `vaib-flag-wide.jpg` (IMG_0062) - wide shot with Vaib flag
- `squat-session.jpg` (IMG_0075) - women doing squats at event

### 2. Update Fitness Open Day recap page (`src/pages/FitnessOpenDay.tsx`)

Add the 10 new photos to the existing `photos` array with captions, bringing the total gallery to 20 images in the masonry grid.

### 3. Update Gallery page (`src/pages/Gallery.tsx`)

Add the 10 new photos to the `mediaItems` array with `category: 'events'` and appropriate aspect ratios, so they appear when filtering by Events.

## Technical Details

- Import images as ES6 modules from `src/assets/events/fitness-open-day/`
- Follow the existing pattern for both pages (masonry grid with hover captions on recap, category-filtered grid on Gallery)
- No routing or database changes needed

### Files Changed

| File | Action |
|------|--------|
| `src/assets/events/fitness-open-day/*.jpg` | Create (10 new images) |
| `src/pages/FitnessOpenDay.tsx` | Edit (add 10 photos to gallery array) |
| `src/pages/Gallery.tsx` | Edit (add 10 photos to mediaItems array) |

