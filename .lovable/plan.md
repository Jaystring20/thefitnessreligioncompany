
# Hero Section Revamp — Replace All AI/Stock Images

## The Problem

There are two hero sections on the site, both still using AI-generated or stock photography that clashes with the authentic community visuals you've built elsewhere:

**Homepage (`/`) — `FitnessReligion.tsx` Hero Grid:**
The 3×2 background grid currently mixes 3 real photos with 3 AI stock images:
- `sprintImg` — AI stock (slot 1)
- `kettlebellImg` — AI stock (slot 2)  
- `communityMcKickImg` — real (slot 3) ✓
- `communityMagentaImg` — real (slot 4) ✓
- `communityMcJumpImg` — real (slot 5) ✓
- `parkourImg` — AI stock (slot 6)

**Challenge Page (`/challenge`) — `HeroSection.tsx` Right Column:**
The main featured hero image is `/lovable-uploads/258a8174...` — this is the AI-generated stock "athlete" photo that sits prominently in the right column alongside the headline and countdown.

---

## The Fix — All 9 Real Photos, Perfectly Placed

### 1. Homepage Hero Grid (FitnessReligion.tsx)

Replace all 6 grid slots with 100% real community photos — no more AI stock:

```text
Slot 1: community-connect.jpg    (IMG_1690 — women connecting, joy, belonging)
Slot 2: community-dancer.jpg     (IMG_1723 — dancer mid-move, pure energy)
Slot 3: community-mc-kick.jpg    (IMG_1749 — MC kick on red carpet) ← already here
Slot 4: community-magenta.jpg    (IMG_1719 — magenta boxer) ← already here
Slot 5: community-mc-jump.jpg    (IMG_1751 — peak jump) ← already here
Slot 6: community-crew.jpg       (IMG_1683 — group crew shot, social proof)
```

Remove imports for `sprintImg`, `kettlebellImg`, `parkourImg` entirely — they are not used anywhere else in the hero.

Each photo gets `object-position` tuned individually so faces and peak action moments are visible in the landscape grid cells:
- `community-connect.jpg` → `object-center 30%` (faces in upper portion)
- `community-dancer.jpg` → `object-center 25%` (dancer's expression visible)
- `community-crew.jpg` → `object-center 35%` (group faces visible)

### 2. Challenge Page Hero Right Column (HeroSection.tsx)

Replace the AI stock photo (`/lovable-uploads/258a8174...`) with a real community photo. The best choice is `community-leap.jpg` (IMG_1758 — woman leaping with fist raised), as it:
- Is the most kinetic, powerful single-figure shot
- Works perfectly as a portrait-ratio hero image (right column)
- Embodies "triumph" — exactly what the 2004 M00VE Experience promises
- Already resonates with "Reclaim your vitality" in the subtitle

The import comes from `@/assets/community/community-leap.jpg` as an ES6 module — proper Vite bundling, no CDN dependency.

---

## Image Position Tuning

Portrait-format photos cropped into landscape slots need careful `objectPosition` to keep faces in frame:

| Photo | Slot Shape | objectPosition |
|---|---|---|
| community-connect | landscape grid cell | `center 30%` |
| community-dancer | landscape grid cell | `center 20%` |
| community-crew | landscape grid cell | `center 25%` |
| community-leap | portrait hero image | `center top` (face + fist at top) |

---

## Technical Changes

- **`src/pages/FitnessReligion.tsx`**: Remove `sprintImg`, `kettlebellImg`, `parkourImg` imports. Add `communityConnectImg`, `communityDancerImg`, `communityCrewImg` to the grid array. Update `objectPosition` per slot.
- **`src/components/sections/HeroSection.tsx`**: Import `communityLeapImg` from `@/assets/community/community-leap.jpg`. Replace the `src` of the hero `<img>` tag. Adjust `objectPosition` to `center top`.

No structural layout changes — only image sources and positioning are updated.
