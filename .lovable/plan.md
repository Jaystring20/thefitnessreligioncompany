
# Update the Featured Post Embed to Coach Graham's Reel

## What changes

**File:** `src/pages/AboutFitnessReligion.tsx`

Two values in the Founding Partner section need to be updated:

| Location | Current value | New value |
|---|---|---|
| `data-instgrm-permalink` on the `<blockquote>` (line 291) | `https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr` | `https://www.instagram.com/reel/DSabSObjMql/?igsh=aHl3OGdkYzV1YXZh` |
| Fallback `<a href>` shown while the embed loads (line 312) | `https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr` | `https://www.instagram.com/reel/DSabSObjMql/?igsh=aHl3OGdkYzV1YXZh` |

## How the embed works after this change

Instagram's `embed.js` script reads the `data-instgrm-permalink` attribute and renders a full interactive Reel card (thumbnail, play button, caption, profile link) inside the `<blockquote>`. Using a `/reel/` URL instead of a profile URL means it will display the specific video Coach Graham posted — exactly what was intended from the start.

The fallback link (shown for the split-second before the script loads) will also point to the correct Reel, so clicking it during load goes directly to the video.

## No other changes needed

All other URLs on the page — the Instagram card CTA buttons for `@fitnessreligionng` and `@novarefitnesscommunity`, and the Founding Partner "follow" link — remain correct and are not touched.
