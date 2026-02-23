

# Clean Up Brit Mini Marathon Page

## What's Changing

Remove all photos and videos from the Brit Mini Marathon recap page since they don't belong to that event. The page will keep its summary text and layout, with a placeholder message indicating that event gallery content is coming soon.

## Details

### File: `src/pages/BritMiniMarathon.tsx`

- Remove all image imports (sprint-lineup, finish-line-joy, plank-challenge, etc.)
- Remove the `photos` and `videos` arrays
- Remove the photo grid and video grid sections
- Keep the hero, summary text, badges (Past Event, April 2025, Lagos), and the bottom CTA
- Add a simple "Gallery coming soon" placeholder in place of the media gallery, so the page doesn't look empty

The page will be ready to receive real Brit Mini Marathon content whenever you provide it.

