

# Gallery Page — Curated Visual Storytelling

## Overview

A dedicated `/gallery` page that showcases the Fitness Religion and M00VE story through a cinematic, curated layout mixing **photos and videos**. Designed to grow — you'll upload content in batches and the page will accommodate new media seamlessly.

## Page Structure

### 1. Hero Banner
- Reuses the `InnerPageHero` component with title "THE GALLERY" and accent word "GALLERY"
- Subtitle: "Every frame tells a story."

### 2. Gallery Grid
A masonry-style responsive grid that supports both **images and videos**:
- Mixed aspect ratios for editorial feel (tall, wide, square tiles)
- Each item gets a hover overlay with caption text (reusing the `GalleryTile` hover pattern from the CommunitySection)
- Videos play inline on hover/tap with muted autoplay, showing a poster frame when idle
- Scroll-triggered fade-in animations using `useScrollAnimation`

### 3. Category Filter (optional, future-ready)
- Simple pill-based filter bar at the top (e.g., "All", "Events", "Training", "Community")
- Defaults to "All" — no filtering logic needed initially, just the UI scaffold so categories can be added as content grows

### 4. Bottom CTA
- Pull quote + link back to `/challenge#register`

## Content Handling

### Initial Batch (this upload)
- 4 videos copied to `public/gallery/` (videos are too large for src/assets bundling)
- All existing community photos from `src/assets/community/` and `public/images/` will be included as the photo foundation
- Each media item defined in a data array with: `src`, `type` (image/video), `caption`, `aspect` (tall/wide/square)

### Future Batches
- You simply upload more files, I add them to the data array — the grid auto-accommodates

## Technical Details

### New Files
| File | Purpose |
|------|---------|
| `src/pages/Gallery.tsx` | Gallery page component with masonry grid, video support, and scroll animations |

### Modified Files
| File | Change |
|------|--------|
| `src/App.tsx` | Add `/gallery` route |
| `src/components/Header.tsx` | Add "Gallery" nav link (between "About" and "Leaderboard") |

### Video Handling
- Videos copied to `public/gallery/` directory (not bundled via Vite)
- `<video>` elements with `muted`, `loop`, `playsInline` attributes
- Play on hover (desktop) / play on tap (mobile) via `onMouseEnter`/`onMouseLeave` events
- Poster frame shows first frame when paused

### Asset Copies
- `WhatsApp_Video_2026-02-21_at_17.50.58_1.mp4` to `public/gallery/video-1.mp4`
- `WhatsApp_Video_2026-02-21_at_17.50.58.mp4` to `public/gallery/video-2.mp4`
- `WhatsApp_Video_2026-02-21_at_17.55.10.mp4` to `public/gallery/video-3.mp4`
- `WhatsApp_Video_2026-02-21_at_17.55.28.mp4` to `public/gallery/video-4.mp4`

### Styling
- Follows the existing "High-Octane Urban Performance" visual direction
- Dark background (`bg-primary`), secondary/accent color accents
- Masonry grid using CSS `columns` (2 cols mobile, 3 cols tablet, 4 cols desktop)
- Gallery tiles with the same gradient overlay + hover caption pattern from CommunitySection
- Video tiles get a small play icon badge in the corner

