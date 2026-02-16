

# Update Event Location to Novare Lekki Mall + Add Google Map

## What Changes

### 1. Update the Location Badge
The badge at the top of the event section currently reads "LAGOS, NIGERIA". It will be updated to show **"NOVARE LEKKI MALL, LAGOS"** so visitors immediately see the exact venue.

### 2. Add Full Venue Address
Below the main heading, a small address block will be added showing:
- **Novare Lekki Mall**
- Cnr of Lekki-Epe Expressway & Monastery Road, Sangotedo, Lagos 106104
- A clickable "Get Directions" link that opens Google Maps

### 3. Embed a Google Map
Below the existing venue layout image, a new section will show an embedded Google Map pinpointing the Novare Lekki Mall location. This uses a standard Google Maps embed iframe -- no API key required.

## Technical Details

### File: `src/components/sections/PortfolioSection.tsx`

| Area | Change |
|------|--------|
| Location badge (line 53) | Change text from "LAGOS, NIGERIA" to "NOVARE LEKKI MALL, LAGOS" |
| Below heading (after line 63) | Add a venue address block with the full address and a "Get Directions" link |
| After venue layout image (after line 96) | Add an embedded Google Maps iframe showing the Novare Lekki Mall pin, wrapped in a styled container matching the existing design |

No new files or dependencies needed -- just updates to this single component.

