
# Hide Instagram UI Chrome — Show Video Only

## The Core Problem

Instagram's `embed.js` blockquote renders an **cross-origin iframe**. CSS cannot target elements *inside* a cross-origin iframe — so we cannot directly hide the header, footer, or like/comment/share buttons through CSS selectors.

## The Solution — Direct Iframe + CSS Clipping

Instagram provides an undocumented but widely-used direct iframe embed URL:

```
https://www.instagram.com/reel/DSabSObjMql/embed/
```

When loaded as a raw `<iframe>`, this gives us a self-contained player we can clip precisely using a **wrapper div with `overflow: hidden`** and **negative margins** on the iframe itself to push the UI chrome out of the visible area.

### How the clipping works

The Instagram Reel iframe renders approximately:

```text
┌─────────────────────────┐  ← top ~60px: profile header (name, avatar, follow)
│  @fitnessreligionng  ⋯  │
├─────────────────────────┤
│                         │
│   VIDEO CONTENT AREA    │  ← this is what we want to show
│                         │
├─────────────────────────┤  ← bottom ~80px: caption + like/comment/share + "View on IG"
│  ❤️  💬  ↗   View on IG │
└─────────────────────────┘
```

We wrap the iframe in a `div` with `overflow: hidden`, then use `margin-top: -60px` and `margin-bottom: -80px` (with complementary negative height adjustment) to clip those regions out of view. The wrapper's `height` is set to exactly the cropped video area height.

### Aspect ratio

Instagram Reels are 9:16 portrait video. The iframe renders at ~400px wide × ~711px tall (default). We use `aspect-ratio` CSS to maintain proportions responsively.

## What Changes

**File:** `src/pages/AboutFitnessReligion.tsx`

The `<blockquote className="instagram-media">` block and its surrounding container (lines 280–321) are **replaced** with a direct `<iframe>` wrapped in a clipping container:

```tsx
{/* Instagram Reel embed — video only, chrome clipped */}
<div className="w-full max-w-sm mx-auto lg:mx-0 overflow-hidden rounded-2xl"
  style={{ height: 'calc(100% - 140px)' }}>  {/* clip top+bottom chrome */}
  <div style={{ marginTop: '-60px', marginBottom: '-80px' }}>
    <iframe
      src="https://www.instagram.com/reel/DSabSObjMql/embed/"
      allowFullScreen
      scrolling="no"
      style={{
        width: '100%',
        height: '560px',   /* enough height to fill after crop */
        border: 'none',
        display: 'block',
      }}
      title="Coach Graham — Featured Reel"
    />
  </div>
</div>
```

The exact pixel values (60px top, 80px bottom) may need fine-tuning in the live preview — but these are the standard values that hide the Instagram profile header row and the action bar + "View on Instagram" footer reliably.

## The `useEffect` Script Loader

Since we're no longer using the `<blockquote>` + `embed.js` approach, the `useEffect` that injects the Instagram `embed.js` script is **no longer needed**. It will be removed to keep the page clean and avoid an unnecessary external script load.

## Files to Modify

| File | Change |
|---|---|
| `src/pages/AboutFitnessReligion.tsx` | Replace blockquote embed with direct iframe + clipping wrapper; remove `embed.js` useEffect |

## Important Notes

- The direct `/embed/` URL is used by Instagram themselves (it's the URL inside the iframe that `embed.js` generates) — it is stable and does not require any API key
- The clip amounts (top/bottom offsets) are approximate; exact values depend on Instagram's current render. If the header or footer is still partially visible after deploying, we can adjust the margin values by 5–10px
- The iframe will respect the user's Instagram session — if they are logged in to Instagram, the video plays directly; if not, Instagram shows a "Watch on Instagram" overlay on some Reels (this is an Instagram restriction, not something we can bypass)
- The `declare global { interface Window { instgrm? } }` block at the top of the file is also removed since it's no longer needed
