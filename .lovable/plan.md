

# Mobile Tap-to-Play Fallback for Manifesto Video

## What Changes

Add touch device support so mobile users can tap the video to toggle play/pause, since hover events don't fire on touch screens.

## How It Will Work

- **Desktop**: Hover to play, move away to pause (unchanged)
- **Mobile**: Tap to play, tap again to pause
- Play icon overlay reappears when video is paused on mobile

## Technical Details

### Edit: `src/components/sections/ManifestoSection.tsx`

- Add `useState` for tracking play state (`isPlaying`)
- Add a `handleTap` callback that toggles play/pause on click/tap
- Update overlay visibility to use both `group-hover:opacity-0` (desktop) and the `isPlaying` state (mobile)
- Attach `onClick={handleTap}` to the video container div
- Update `handleMouseEnter`/`handleMouseLeave` to also set `isPlaying` state for overlay sync

### Files Changed

| File | Action |
|------|--------|
| `src/components/sections/ManifestoSection.tsx` | Edit |

