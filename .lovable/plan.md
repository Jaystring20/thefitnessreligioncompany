
# Simplify the Featured Reel — Video + One Image, Side by Side

## What the User Asked For

The request is straightforward:
- Keep the Instagram Reel with the chrome hidden (no header, no like/comment/share, no "View on Instagram") — exactly as it was before the last change
- Remove the phone mockup frame decoration (the notch bar, bottom bar, rounded phone border) that was added in the last round
- Remove the entire decorative sidebar (account pill, pull-quote, 2×2 photo collage, stats strip) — this was not asked for
- Add just **one** community photo sitting **side by side** with the video on desktop

## What Changes

**File:** `src/pages/AboutFitnessReligion.tsx`  
**Lines:** 239–341 (the entire left "Reel showcase panel")

### New Left Column Structure

The left column becomes a simple two-column grid on desktop:

```text
Desktop:
┌───────────────┬───────────────┐
│               │               │
│  REEL VIDEO   │  ONE PHOTO    │
│  (chrome      │  (community   │
│   hidden)     │   image)      │
│               │               │
└───────────────┴───────────────┘

Mobile:
┌───────────────┐
│  REEL VIDEO   │
│  (full width) │
└───────────────┘
┌───────────────┐
│  ONE PHOTO    │
└───────────────┘
```

### Specific Changes

1. **Remove the phone mockup frame** — the `<div className="relative rounded-[2rem]...">` wrapper with its notch bar, bottom bar, neon glow overlay, and `border-2 border-secondary/30` are all stripped away. The iframe sits in a simple `rounded-2xl overflow-hidden` clip container instead.

2. **Remove the decorative sidebar** — the entire `<div className="flex flex-col gap-4 justify-between h-full">` block (account pill, pull-quote, 2×2 grid, stats strip) is deleted.

3. **Replace with a single image** — a `grid grid-cols-1 lg:grid-cols-2` layout holds the reel clip on the left and one community photo on the right. The image will be `community-mc-jump.jpg` (a dramatic action shot that matches the site's energy), displayed at the same approximate height as the reel with `object-cover` and matching `rounded-2xl` corners.

4. **Reel width** — now that the reel doesn't need to fit in a narrow 220px phone frame, it can expand to fill its half of the grid properly, making the video larger and more watchable.

### Image Choice

`community-mc-jump.jpg` — already used elsewhere on the site (Final CTA background), a high-energy action shot that pairs well with a fitness reel without competing with it visually. It will use a slight overlay (`bg-primary/20`) to blend with the dark section background.

### The Right Column (Bio)

Remains unchanged — the compact GOL avatar badge and Coach Graham's bio text stay exactly as they are.

## Files to Modify

| File | Change |
|---|---|
| `src/pages/AboutFitnessReligion.tsx` | Replace lines 239–341 (reel showcase panel) with a simple 2-col grid: clipped iframe + one community photo |
