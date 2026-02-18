
# Navigation Restructure: Events Dropdown + New Fitness Religion "About" Page

## What's Changing

The current flat navigation has 6 items. The request is to:

1. **Collapse event-specific pages into an "Events" dropdown** — The Challenge, Sponsors, and About (the M00VE story) all live under one dropdown trigger called "Events"
2. **Rename the current `/about` page** to something more specific — it currently tells the story of the 2004 M00VE Experience, so it will live at `/events/about` (or stay at `/about` and be renamed "About the M00VE")
3. **Create a brand-new `/about` page** — a general "About Fitness Religion" page covering who Fitness Religion Company is as an organisation, their mission, and values

---

## New Navigation Structure

```text
BEFORE (flat):
Home | The Challenge | About | Sponsors | Leaderboard | Contact

AFTER (with dropdown):
Home | Events ▾ | Leaderboard (live) | Contact
              └── The Challenge  →  /challenge
              └── Sponsors       →  /sponsors
              └── About the M00VE →  /about  (existing content, renamed)
```

Plus a new top-level page:
- **About Fitness Religion** → `/about-us` (new page, accessed via footer or a subtle link)

Actually, re-reading the request: the user wants "About" in the nav to now be a **general Fitness Religion about page**, and "About the M00VE" goes inside the Events dropdown. So the structure is:

```text
Home | Events ▾ | About | Leaderboard (live) | Contact
      └── The Challenge
      └── Sponsors
      └── About the M00VE
```

- `/about` → **NEW** general Fitness Religion Company page
- `/about-moove` → **MOVED** (rename of current `/about` — About the M00VE Experience)

---

## Files to Create / Modify

### 1. NEW FILE: `src/pages/AboutFitnessReligion.tsx`
A brand-new "About Fitness Religion" page covering:
- Who Fitness Religion is (mission, vision)
- What they stand for — the brand values
- What they do (classes, programs, community)
- A CTA to join the movement

Will use the same `InnerPageHero` pattern as other inner pages, with `title="ABOUT FITNESS RELIGION"` and `accentWord="RELIGION"`.

### 2. RENAME/MOVE: `/about` → `/about-moove`
The existing `src/pages/About.tsx` content (About the M00VE Experience) stays identical but moves to a new route. The file itself does not need to change — only the route registration and nav links are updated.

### 3. MODIFY: `src/App.tsx`
Add two route changes:
```tsx
// OLD
<Route path="/about" element={<Layout><About /></Layout>} />

// NEW
<Route path="/about" element={<Layout><AboutFitnessReligion /></Layout>} />
<Route path="/about-moove" element={<Layout><About /></Layout>} />
```

### 4. MODIFY: `src/components/Header.tsx`
This is the biggest change. Replace the flat `navItems` array and simple `NavItem` renderer with:

- A new data structure distinguishing plain links from dropdown groups
- A desktop **Events dropdown** using Radix `DropdownMenu` (already installed)
- A mobile **accordion-style expandable** "Events" section inside the existing Sheet

**New nav structure in data:**
```ts
const navItems = [
  { label: 'Home', href: '/' },
  {
    label: 'Events',
    dropdown: true,
    children: [
      { label: 'The Challenge', href: '/challenge' },
      { label: 'Sponsors',      href: '/sponsors' },
      { label: 'About the M00VE', href: '/about-moove' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Leaderboard', href: '/leaderboard', live: true },
  { label: 'Contact', href: '/contact' },
];
```

**Desktop dropdown:**
Uses `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem` from the already-installed Radix dropdown. The trigger will show a `CaretDown` Phosphor icon. The dropdown panel will use `bg-primary border border-secondary/20` to match the header's dark theme — no transparent background issues.

**Mobile (Sheet) accordion:**
Instead of a flat list item, the "Events" entry becomes an expandable section using a simple `useState` toggle — tapping "Events" expands it inline to show the three child links indented beneath it.

### 5. MODIFY: `src/components/Footer.tsx`
Update the quick links in the footer to reflect the new routes:
- Change `{ label: 'About', href: '/about' }` to point to `/about` (new Fitness Religion about page)
- Add `{ label: 'About the M00VE', href: '/about-moove' }`
- Keep The Challenge and Sponsors as-is (they still work as standalone pages too)

---

## New "About Fitness Religion" Page Content

The page will cover:
- **Hero**: "ABOUT FITNESS RELIGION" with accentWord="RELIGION"
- **Mission block**: "We are a movement, not just a gym" — 2–3 paragraphs about who Fitness Religion is as a company
- **Pillars grid**: 3 value pillars (Community, Movement, Purpose) with Hugeicons icons — same card style as other inner pages
- **What we do**: Brief overview of their programs and events
- **CTA**: Links to `/challenge` ("Join the M00VE") and `/contact`

---

## Technical Notes

- The Radix `DropdownMenu` is already installed (`@radix-ui/react-dropdown-menu`) and configured in the project
- `CaretDown` icon is available from `@phosphor-icons/react` (same as `CaretRight` used in dropdown-menu.tsx)
- The dropdown content will be styled with `bg-primary` to match the header dark background — ensuring it is never transparent
- Active state detection for the dropdown trigger: if any child route is active (`location.pathname` matches any child `href`), the "Events" trigger will display in `text-accent`
- The existing `/about` URL currently appears in About.tsx's `InnerPageHero` title — this will be updated to render the new Fitness Religion About content instead
- No database changes needed
