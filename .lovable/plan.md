

# Add New Gallery Content — Batch 2

## New Media Files

### Images (4 unique photos, copied to `src/assets/gallery/`)
| Upload | Destination | Caption | Aspect | Category |
|--------|------------|---------|--------|----------|
| `WhatsApp_Image_2026-02-21_at_17.58.49_1.jpeg` | `src/assets/gallery/plank-challenge.jpg` | Plank Challenge | wide | events |
| `WhatsApp_Image_2026-02-21_at_17.58.49.jpeg` | `src/assets/gallery/coach-address.jpg` | Coach Addresses the Crew | wide | events |
| `WhatsApp_Image_2026-02-21_at_17.17.47_2.jpeg` | `src/assets/gallery/skate-crew-flag.jpg` | Skate Crew Represent | tall | community |
| `WhatsApp_Image_2026-02-21_at_17.17.47.jpeg` | `src/assets/gallery/skate-session.jpg` | Skate Session | wide | community |

Note: Two of the uploaded images are duplicates (`_1-2` and `-2` variants) so only the unique 4 will be added.

### Videos (2 new clips, copied to `public/gallery/`)
| Upload | Destination | Caption | Aspect | Category |
|--------|------------|---------|--------|----------|
| `WhatsApp_Video_2026-02-21_at_17.55.28-2.mp4` | `public/gallery/video-5.mp4` | Community in Motion | square | community |
| `lv_0_20250529212046.mp4` | `public/gallery/video-6.mp4` | Never Stop Moving | tall | events |

## Changes

### File: `src/pages/Gallery.tsx`
- Import the 4 new images from `src/assets/gallery/`
- Append 4 new image entries and 2 new video entries to the `mediaItems` array

No other files need to change -- the masonry grid and filters handle new content automatically.

