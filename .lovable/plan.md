

# Integrate Manifesto Video into 2004 M00VE Experience

## What's Changing

The uploaded video (`IMG_7051_1_1.mp4`) is the long-awaited Manifesto Video. We'll copy it into the project and make two key changes:

1. **Enable the "MANIFESTO VIDEO" button** in the Hero section -- currently disabled with "COMING SOON". It will open a cinematic full-screen dialog to play the video.
2. **Add a dedicated Manifesto Video section** on the Challenge page (between the scroll indicator and PartnersBar) for visitors who scroll past the hero without clicking the button.

---

## Step 1: Copy the Video Asset

Copy `user-uploads://IMG_7051_1_1.mp4` to `public/gallery/manifesto-video.mp4` (public folder since video files shouldn't go through the JS bundler).

## Step 2: Create `ManifestoVideoDialog` Component

**New file:** `src/components/ManifestoVideoDialog.tsx`

A reusable dialog that:
- Uses Radix Dialog (already installed) for a full-screen overlay
- Plays the video with native HTML5 `<video>` controls
- Dark cinematic backdrop (bg-black/95)
- Auto-pauses when dialog closes
- Close button in the top-right corner

## Step 3: Update Hero Section CTA Button

**File:** `src/components/sections/HeroSection.tsx`

- Remove `disabled`, `cursor-not-allowed`, and `opacity-60` from the Manifesto Video button
- Change text from "MANIFESTO VIDEO -- COMING SOON" to "WATCH THE MANIFESTO"
- Add a Play icon (from Hugeicons)
- Wrap with the `ManifestoVideoDialog` trigger so clicking opens the video modal

## Step 4: Add Manifesto Section to Challenge Page

**New file:** `src/components/sections/ManifestoSection.tsx`

A standalone section with:
- Video thumbnail/preview with a large centered play button overlay
- Clicking opens the same `ManifestoVideoDialog`
- Brief tagline text like "Watch the Manifesto" with a short description
- Scroll-triggered fade-in animation (using existing `useScrollAnimation` hook)

**File:** `src/pages/Challenge.tsx`

Insert `<ManifestoSection />` between the scroll-down indicator and `<PartnersBar />`.

---

## Technical Details

- Video is served from `/gallery/manifesto-video.mp4` (static asset, no bundling)
- Dialog uses existing `@radix-ui/react-dialog` -- no new dependencies
- The `<video>` element uses `controls`, `playsInline`, and `preload="metadata"` for mobile compatibility
- On dialog close, the video is paused via a `ref` to prevent background audio
- The manifesto section video thumbnail uses the video's first frame via `poster` or a dark gradient overlay with a play icon

