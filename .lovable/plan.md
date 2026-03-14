

# Add Race Nav Link + Configure Race Route Map

## 1. Navigation: Add "20K 4 GLORY Race" to Events Dropdown

Add a new entry in the `navItems` array in `src/components/Header.tsx` under the Events dropdown children, linking to `/challenge#race`. This will appear in both desktop dropdown and mobile accordion.

**File:** `src/components/Header.tsx` — add `{ label: '20K 4 GLORY Race', href: '/challenge#race' }` to the Events dropdown children array.

## 2. Race Route Map: Replace Placeholder with Interactive Map

For the 22km route starting at Monastery Road, Sangotedo, passing through neighboring villages, coastal roads, and finishing at Novare Lekki Mall, the best approach is an **embedded Google Maps route** using a static directions URL in an iframe. This requires no API key for basic embed usage.

**Approach:** Use Google Maps Embed API with a directions embed:
- **Origin:** Monastery Road, Sangotedo, Lagos
- **Destination:** Novare Lekki Mall, Sangotedo, Lagos
- **Waypoints:** Coastal road points and village landmarks along the route to shape it into a ~22km loop

However, Google Maps directions will auto-optimize the shortest path, which won't give us precise control over the exact 22km course. Two better options:

### Option A: Google My Maps (Recommended)
1. You create a custom map at [Google My Maps](https://www.google.com/maps/d/) with the exact 22km route drawn manually — Monastery Road → surrounding villages → coastal roads → Novare Mall
2. You share the map publicly and give me the embed link
3. I replace the placeholder with the iframe embed — zero API key needed, fully interactive, shows the exact race course

### Option B: Static Route Image
I design a stylized SVG/visual route map showing the key landmarks and terrain segments along the course, with distance markers. Less interactive but fully self-contained.

**My recommendation is Option A** — you draw the precise route in Google My Maps (takes ~10 minutes), share the link, and I embed it. This gives runners an accurate, zoomable, interactive map of the exact 22km course.

## Files Changed

| File | Action |
|------|--------|
| `src/components/Header.tsx` | Edit — add "20K 4 GLORY Race" entry to Events dropdown |
| `src/components/sections/RaceSection.tsx` | Edit — replace route placeholder with embed or styled route visual (pending your choice) |

