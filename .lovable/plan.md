

# Refactor Manifesto Video: Hover-to-Play with Loop

## What Changes

Replace the current click-to-open-dialog behavior with a smooth hover-to-play inline video that loops continuously. No more popup -- the video plays right in place when you hover over it.

## How It Will Work

- **Hover in**: Video starts playing (muted, looped, smooth)
- **Hover out**: Video pauses
- **Dark overlay + play icon**: Fades away on hover to reveal the playing video
- **Always looped**: Video loops seamlessly while hovering

## Technical Details

### Edit: `src/components/sections/ManifestoSection.tsx`

- Remove the `useState` for dialog and the `ManifestoVideoDialog` import
- Add a `useRef<HTMLVideoElement>` to control the video element
- Add `onMouseEnter` handler: calls `videoRef.current.play()` 
- Add `onMouseLeave` handler: calls `videoRef.current.pause()`
- Update the `<video>` element: add `loop`, `muted`, `playsInline`, remove `preload="metadata"` (use `preload="auto"` for smooth start)
- Change the wrapper from `<button>` to `<div>` (no click action needed)
- Make the overlay and play icon fade out on hover using `group-hover:opacity-0` transitions

### Delete import: `ManifestoVideoDialog`

The dialog component (`src/components/ManifestoVideoDialog.tsx`) will no longer be used by this section. It can be kept in case it's used elsewhere, or removed if not referenced.

### Files Changed

| File | Action |
|------|--------|
| `src/components/sections/ManifestoSection.tsx` | Edit (hover-to-play logic) |

