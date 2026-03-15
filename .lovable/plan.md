

## Add Mute/Unmute Toggle to Manifesto Video

### Problem
The video is permanently `muted` with no way for users to hear the audio.

### Solution
Add an `isMuted` state and a visible toggle button (speaker icon) on the video. The video starts muted (required for autoplay on mobile), and users can click the toggle to unmute/mute.

### Changes

| File | Change |
|------|--------|
| `src/components/sections/ManifestoSection.tsx` | Add `isMuted` state, import volume icons, add toggle button in bottom-right corner of video, update `muted` prop to use state |

### Details
- Add `isMuted` state (default `true`)
- Import `VolumeHighIcon` and `VolumeMute02Icon` from `@hugeicons/core-free-icons`
- Change `<video muted>` to `<video muted={isMuted}>`
- Add a small circular toggle button positioned at bottom-right of the video container
- Toggle button click calls `e.stopPropagation()` (so it doesn't trigger play/pause) and flips `isMuted`
- Also update `videoRef.current.muted` directly for immediate effect

