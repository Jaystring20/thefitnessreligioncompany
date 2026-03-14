

## Fix: Hash anchor scroll to `#challenge` section

**Domain noted:** `https://www.thefitnessreligioncompany.com.ng/challenge#challenge`

### Problem
The 300ms delay in `ScrollToTop.tsx` isn't long enough — the Challenge page has many heavy sections (videos, images, carousels) that haven't rendered by the time the scroll fires. The target `<section id="challenge">` is far down the page and simply isn't in the DOM yet at 300ms.

### Solution
Update `ScrollToTop.tsx` with a retry-based approach: instead of a single 300ms timeout, poll for the target element every 100ms for up to 2 seconds. This ensures the scroll works regardless of how long the page takes to render.

### Changes

| File | Change |
|------|--------|
| `src/components/ScrollToTop.tsx` | Replace single `setTimeout` with a polling interval that checks for the hash target element every 100ms, scrolls when found, and clears after 2s max |

### How it works
```
On mount / pathname change:
  if hash exists → poll every 100ms for element
    found → scrollIntoView({ behavior: 'smooth' }), stop polling
    2s elapsed → stop polling (element doesn't exist)
  else → scrollTo(0, 0)
```

