

# Gallery Batch 3 + Video Audio Unmute

## 1. New Images (Batch 3)

9 new photos added to `src/assets/gallery/`, all in the "community" category -- they tell a beautiful story of the skating community, from kids to adults:

| Upload | Destination | Caption | Aspect |
|--------|------------|---------|--------|
| `WhatsApp_Image_2026-02-21_at_17.58.49_1-3.jpeg` | `src/assets/gallery/plank-redcarpet.jpg` | Red Carpet Planks | wide |
| `WhatsApp_Image_2026-02-21_at_17.17.47_2-2.jpeg` | `src/assets/gallery/skate-flag-pose.jpg` | Flag Bearers | wide |
| `WhatsApp_Image_2026-02-21_at_17.17.47_1.jpeg` | `src/assets/gallery/skate-chase.jpg` | The Chase Is On | wide |
| `WhatsApp_Image_2026-02-21_at_17.17.47-2.jpeg` | `src/assets/gallery/skate-leader.jpg` | Leading the Pack | wide |
| `WhatsApp_Image_2026-02-21_at_17.17.46.jpeg` | `src/assets/gallery/skate-squad-pose.jpg` | Squad Goals | wide |
| `WhatsApp_Image_2026-02-21_at_17.17.45_4.jpeg` | `src/assets/gallery/skate-trio.jpg` | The Trio | tall |
| `WhatsApp_Image_2026-02-21_at_17.17.45_3.jpeg` | `src/assets/gallery/skate-girl-solo.jpg` | Young & Fearless | tall |
| `WhatsApp_Image_2026-02-21_at_17.17.45_2.jpeg` | `src/assets/gallery/skate-family.jpg` | Family on Wheels | tall |
| `WhatsApp_Image_2026-02-21_at_17.17.45.jpeg` | `src/assets/gallery/skate-kid-focus.jpg` | Locked In | square |

The images are intentionally ordered to tell a narrative arc: group events and energy first, then personal portraits and family moments -- blending naturally with the existing community and events content.

## 2. Video Audio Unmute Feature

Currently all videos are permanently `muted`. The update adds an unmute/mute toggle button so visitors can hear the audio:

- A small speaker icon button appears in the bottom-right corner of each video tile
- Videos still start muted (best practice for autoplay)
- Tapping the speaker icon toggles audio on/off
- The icon switches between a "speaker with X" (muted) and "speaker with waves" (unmuted) state
- Uses the `SpeakerSimpleSlash` and `SpeakerSimpleHigh` icons from `@phosphor-icons/react`

## Technical Changes

### File: `src/pages/Gallery.tsx`
- Import 9 new images from `src/assets/gallery/`
- Add 9 new entries to the `mediaItems` array with categories "community" and "events"
- Update the `VideoTile` component:
  - Add `muted` as a state variable (default `true`) instead of a static attribute
  - Add a mute/unmute toggle button overlaid on the video
  - Use Phosphor `SpeakerSimpleSlash` / `SpeakerSimpleHigh` icons

