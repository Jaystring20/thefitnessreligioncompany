

## Fix: Hash anchor scroll not working on page load

### Problem
When navigating to `/challenge#challenge`, the page shows the Hero section instead of scrolling to the "30 Days of Evolution" section. This happens because React hasn't rendered the target `<section id="challenge">` by the time the browser processes the hash.

### Solution
Update `ScrollToTop.tsx` to handle hash scrolling after the page content has mounted. After the component mounts with a hash in the URL, wait briefly for React to render, then scroll the target element into view.

### Changes

| File | Change |
|------|--------|
| `src/components/ScrollToTop.tsx` | Add logic: when `window.location.hash` exists, use a short `setTimeout` + `document.getElementById(hash).scrollIntoView({ behavior: 'smooth' })` to scroll to the anchor after React renders |

### Result
`https://thefitnessreligioncompany.com/challenge#challenge` will land directly on the "30 Days of Evolution" section.

