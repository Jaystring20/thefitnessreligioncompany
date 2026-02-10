
# Add Venue Map & Event Demo to Event Section

## What's Changing

The uploaded venue map image (`Hero_2.png`) will be placed in the Event section in two spots:

1. **Venue Map** -- directly below the 4 feature cards (Marathon, Bootcamp, Vibe Village, Redemption Pavilion), serving as a visual reference for the activities listed above it
2. **Event Demo Prototype** -- directly below the "REGISTER FOR APRIL 4TH" CTA button, as a closing visual that immerses visitors in the event experience

Both placements use the same image but serve different purposes: the first is a venue overview tied to the activity cards, the second is a demo/teaser that caps off the section.

## Layout Flow (top to bottom)

```text
+------------------------------------------+
|  Date/Location Badge                     |
|  "The 2004 M00VE Experience" heading     |
|  Subtitle                                |
+------------------------------------------+
|  [Marathon] [Bootcamp] [Vibe] [Pavilion] |
|           (4 feature cards)              |
+------------------------------------------+
|        VENUE MAP IMAGE                   |
|   (full-width, rounded, bordered)        |
+------------------------------------------+
|  Ambassador FREE / General Admission     |
|  [REGISTER FOR APRIL 4TH] button        |
+------------------------------------------+
|     EVENT DAY DEMO PROTOTYPE             |
|  (full-width with label/heading,         |
|   blended into the dark background)      |
+------------------------------------------+
```

## Technical Detail

### New Asset
- Copy `user-uploads://Hero_2.png` to `src/assets/event-venue-map.png`

### File Modified: `src/components/sections/PortfolioSection.tsx`

**1. Import the image:**
```tsx
import eventVenueMap from '@/assets/event-venue-map.png';
```

**2. Add a new scroll animation hook:**
```tsx
const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation();
const { ref: demoRef, isVisible: demoVisible } = useScrollAnimation();
```

**3. Insert Venue Map block** between the feature cards grid (line 80) and the Event CTA (line 82):
- Full-width container with `max-w-5xl mx-auto`
- Rounded corners, subtle `border border-secondary/20` and a soft glow/shadow
- Scroll-animated fade-in
- Small label above: "VENUE LAYOUT" in accent color

**4. Insert Event Demo block** after the CTA button (after line 108):
- Section heading like "EVENT DAY DEMO" with a subtle label
- Same image displayed full-width with `max-w-5xl mx-auto`
- Slightly different treatment (e.g., a subtle gradient overlay or different border) to distinguish it from the venue map above
- Scroll-animated fade-in

Both images use responsive sizing (`w-full`, `object-contain`) and blend into the dark `bg-primary` background with matching border/shadow treatments. No new dependencies needed.
