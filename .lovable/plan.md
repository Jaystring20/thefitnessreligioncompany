

# Gallery Cleanup and Performance Optimization

## 1. Remove Stock/AI-Looking Images

Remove the 6 activity images that look artificial and don't match the authentic event photography:

| Image | Caption | Why Remove |
|-------|---------|------------|
| `battle-ropes.jpg` | Battle Ropes Burn | Stock photo, not real event |
| `kettlebell.jpg` | Kettlebell Power | Stock photo, not real event |
| `box-jump.jpg` | Box Jump Explosiveness | Stock photo, not real event |
| `deadlift.jpg` | Deadlift Form | Stock photo, not real event |
| `sprint.jpg` | Full Speed | Stock photo, not real event |
| `female-sprint.jpg` | Blazing the Track | Stock photo, not real event |

This brings the gallery down from 35 items to 29 (6 videos + 23 authentic photos).

## 2. Performance Optimizations

### Lazy-load videos with Intersection Observer
- Videos currently all load `preload="metadata"` on page load -- 6 video files hitting the network at once
- Switch to loading video `src` only when the tile scrolls into view using IntersectionObserver
- Show a lightweight placeholder/skeleton until the video is near the viewport

### Staggered image reveal animation
- Images fade in smoothly as they enter the viewport using a lightweight CSS-only approach (no heavy JS animation library)
- Each tile gets a subtle `opacity 0 -> 1` and slight `translateY` entrance with CSS `animation` triggered by an IntersectionObserver adding a class

### Skeleton loading states
- Show subtle pulse placeholders in each tile until the image/video is loaded
- Use the `onLoad` event on images to swap skeleton for content

### Video poster frames
- Add `poster` attribute to videos so a frame shows immediately without loading the full video file
- Use `preload="none"` instead of `preload="metadata"` for off-screen videos

### Smoother filter transitions
- Add `transition-opacity` when switching categories so items fade rather than pop in/out

## Technical Changes

### File: `src/pages/Gallery.tsx`
- Remove 6 activity image imports and their `mediaItems` entries
- Add IntersectionObserver-based lazy loading for `VideoTile` (only set `src` when near viewport)
- Add `onLoad` state to `ImageTile` for skeleton-to-image transition
- Add staggered fade-in entrance animation using a lightweight observer
- Add smooth category filter transitions
- Change video `preload` from `"metadata"` to `"none"` for better initial load

### File: `src/index.css` (minor)
- Add a `@keyframes gallery-fade-in` animation for the staggered tile entrance

No other files change.
