
# Enrich the Featured Reel Section — Desktop Layout Upgrade

## The Problem

Currently on desktop, the Founding Partner left column stacks two elements vertically:
1. A large "GOL" initials placeholder (aspect-ratio 4/5)
2. The Instagram Reel iframe below it

The reel sits alone at the bottom with lots of empty space around it and no visual context — it looks bare and unfinished.

## The Solution — Phone Mockup Frame + Decorative Surround

We redesign the left column to make the reel the **visual centrepiece**, surrounded by decorative content that gives it context and energy. The approach:

### Layout Restructure

On **desktop (lg+)**, instead of vertical stacking, the left column becomes a single rich "reel showcase" panel:

```text
┌─────────────────────────────────────────────────────────┐
│  ┌──────────┐   Fitness Religion ·  @fitnessreligionng   │
│  │          │                                            │
│  │  REEL    │   ❝ Movement is our                        │
│  │  VIDEO   │     culture. ❞                             │
│  │          │                                            │
│  │          │   [community photo collage]                │
│  └──────────┘                                            │
│   Featured Reel                                          │
└─────────────────────────────────────────────────────────┘
```

Specifically:
- The iframe is wrapped in a styled **phone/portrait-frame** div (rounded corners, subtle border/shadow, neon glow on hover — matching the site's depth-card style)
- On desktop, a **second mini-column** sits to the right of the reel frame inside the left grid column, containing:
  - An Instagram-style account pill (@fitnessreligionng + gradient avatar)
  - A short bold pull-quote in the site's display font
  - A 2×2 photo collage using existing community images (`community-smile.jpg`, `community-leap.jpg`, `community-mc-jump.jpg`, `community-crew.jpg`)
  - A small stats strip (e.g. "10K+ followers · Community first")

On **mobile**, the collage and pull-quote stack below the reel naturally.

### The GOL Placeholder

The GOL initials box is **kept** but made more compact — it moves to the right column bio section as a small circular avatar badge (60px) above Coach Graham's name. This cleans up the left column and stops the placeholder from overwhelming the layout.

## What Changes

**File:** `src/pages/AboutFitnessReligion.tsx`

### Specific Changes

1. **Left column (`lines 239–280`)** — Replace the stacked `flex flex-col` layout:
   - Remove the standalone large GOL placeholder block (lines 241–255)
   - Wrap the iframe in a phone-frame styled container with a branded top bar (Instagram gradient strip + handle text)
   - Add a side-decorative panel on `lg:` breakpoints: pull-quote, 2×2 photo grid from community assets, and account pill
   - The overall container becomes `grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-4 items-start`

2. **Right column bio section (`lines 282–341`)** — Add a compact GOL initials avatar circle (48px) above the name heading so the founder still has a visual anchor.

3. **No new imports needed** — all community photos are already accessible via relative paths (`src/assets/community/...`) and the existing icon imports cover the Instagram icon.

## Visual Result

- Desktop: The reel sits in a sleek phone-frame on the left, with a branded sidebar of photo tiles + a pull-quote giving it editorial weight
- Mobile: Stacks cleanly — reel frame full-width, then the photo collage below it
- The GOL placeholder is repurposed as a small stylised avatar badge rather than a dominant 4:5 block

## Files to Modify

| File | Change |
|---|---|
| `src/pages/AboutFitnessReligion.tsx` | Redesign Founding Partner left column; add phone frame + community photo collage surround; reposition GOL avatar |
