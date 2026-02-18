
# Integrate "Culture of Fitness" Photo — Two Touchpoints

## What the Image Is

A real Fitness Religion event photo showing participants in motion (group dance/exercise in the street), branded with "We are building a CULTURE OF FITNESS." and #2004MOOVE. This is authentic community documentation — the strongest kind of social proof.

## Where It Goes

Two placements, one asset:

### Placement 1 — Full-Bleed "Culture Statement" Break Section (Challenge page, between SolutionSection and ActivitiesSection)

A cinematic interlude panel — full viewport width, ~60–70vh tall — with the photo as background and an overlay that lets the real people show through. The section renders the "CULTURE OF FITNESS" headline in the site's own display font (not relying on the text baked into the photo) so it's crisp and on-brand. This acts as a momentum-building visual break between the "why" (SolutionSection) and the "what" (ActivitiesSection).

```text
[SolutionSection]
        ↓
[CultureStatement — full-bleed photo, 65vh]   ← NEW
        ↓
[ActivitiesSection]
```

The panel will have:
- The uploaded photo as full-bleed background with `object-center` crop showing the lead dancer
- Overlay: `bg-primary/55` — enough to read, enough to see real faces
- Top line: "We are building a" (small, secondary color, italic)
- Main headline: "CULTURE OF FITNESS." (massive, display font, secondary/gold color)
- Bottom: `#2004MOOVE` in small caps tracking (accent green)
- A thin horizontal rule above and below the section for separation

### Placement 2 — Community Gallery Tile

The photo is also added to both `row1` and `row2` arrays in the new `CommunitySection` infinite scroll gallery (the gallery plan was approved in the previous conversation). It becomes one of the scrolling tiles with caption: "Culture of Fitness."

---

## Files to Modify

### New: `src/assets/community/culture-of-fitness.jpg`
Copy from user-uploads to the community assets folder.

### New: `src/components/sections/CultureStatementSection.tsx`
A new section component:
- Full-bleed photo background using the uploaded image
- `bg-primary/55` overlay (keeps faces visible — cinematic not flat)
- Top accent line: `via-secondary/30` horizontal rule
- Headline structure matching the site's `font-display italic` style:
  - Small: `"We are building a"` — `text-secondary italic text-xl md:text-2xl`
  - Large: `"CULTURE OF FITNESS."` — display heading, `text-secondary`, clamp-scaled, bold italic
- Hashtag: `#2004MOOVE` — `text-accent text-xs tracking-[0.4em] uppercase font-bold`
- Edge-to-edge — no `section-container` wrapper constraining the photo
- Uses `useScrollAnimation` for the text fade-in

### Modified: `src/pages/Challenge.tsx`
Import and insert `<CultureStatementSection />` between `<SolutionSection />` and `<ActivitiesSection />`.

### Modified: `src/components/sections/CommunitySection.tsx`
(As part of the already-approved gallery conversion)
- Import `cultureOfFitnessImg` from `@/assets/community/culture-of-fitness.jpg`
- Add as a tile in both `row1` and `row2` with caption `"Culture of Fitness"`

---

## Technical Notes

- The photo is portrait format (9:16 social media ratio). When used as a landscape background at 65vh, `objectPosition: 'center 25%'` keeps the lead dancer's face and upper body visible through the overlay.
- The section has no padding-container — the image bleeds edge to edge. Only the text block is centered.
- On mobile, height drops to `50vh` minimum, text scales down via clamp.
- `mix-blend-mode` is NOT needed here since we're using a dark overlay, not a white-background logo issue.

---

## Visual Result

```text
┌─────────────────────────────────────────────┐
│  [real people dancing — visible through 55% │
│   dark overlay — faces showing]              │
│                                              │
│    We are building a                         │
│    CULTURE OF                                │
│    FITNESS.                                  │
│                                              │
│    #2004MOOVE                                │
└─────────────────────────────────────────────┘
```

The section works as a visual breath between dense copy sections — no form, no CTA, just pure brand conviction backed by real people.
