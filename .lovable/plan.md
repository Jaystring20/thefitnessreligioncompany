

# Remove Duplicate Venue Image

## Problem
The same venue map image (`eventVenueMap`) is displayed twice in the event section:
1. Under the "VENUE LAYOUT" heading
2. Under the "EVENT DAY DEMO" heading

Both use the exact same image, creating unnecessary repetition.

## Fix

### File: `src/components/sections/PortfolioSection.tsx`
- Remove the entire "Event Day Demo" block (lines 161-175), including its heading, subtitle, and image container
- Remove the `demoRef` and `demoVisible` scroll animation hook (line 14) since it will no longer be used

This keeps only the "VENUE LAYOUT" version of the image, which is the more relevant label for the content being shown.

