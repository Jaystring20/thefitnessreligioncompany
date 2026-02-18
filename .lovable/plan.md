
# Site Refinement Audit — Full Review

After reviewing every page and every section of the site, here are the areas that still need attention, organized by priority.

---

## 1. Data Consistency Issues (High Priority)

There are conflicting numbers across multiple pages that need to be unified into one set of canonical figures:

| Page / Section | What it says | Issue |
|---|---|---|
| Homepage (`FitnessReligion.tsx`) hero stats | "2,000+ Builders Registered" | Correct |
| Challenge (`HeroSection.tsx`) stats bar | "10,000+ Joining" | Conflicts with above |
| About page (`About.tsx`) key facts strip | "10,000+ Target Participants" | Challenge goal, not current count — needs a label fix |
| About page | "100% Free Entry" + "Apr 4 Grand Finale" | Correct |
| Sponsors page | "10,000+ Expected Participants" | Fine as aspirational target but should say "Target" not just a raw number |
| CommunitySection | "2,000+ builders already inside" | Correct |
| `FitnessReligion.tsx` CTA section | "10,000+ builders are waiting for you" | Should reflect current 2,000+ registered and 10,000+ target |
| Leaderboard page | Mock data only — no "Coming Soon" signal | Visitors don't know it's placeholder data |

**Fix:** Standardize language across the site. Current registered = 2,000+. Target = 10,000+. Challenge starts March 1 2026. Grand finale = April 4 2026.

---

## 2. "Watch The Manifesto Video" Button — Dead Link (High Priority)

In `HeroSection.tsx` (the Challenge page hero), there is a **"WATCH THE MANIFESTO VIDEO"** secondary CTA button. It has no `href`, no `onClick` handler, and no video attached. Clicking it does nothing. This is a broken call-to-action on the most important section of the site.

**Fix options:**
- Option A: Remove the button entirely until the video exists
- Option B: Replace with a link to the About page or the community section
- Option C: Add an "In Production" state (dimmed, tooltip: "Coming soon")

---

## 3. About Page — Logo Still Uses `.jpg` (Medium Priority)

In `About.tsx` line 4:
```
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.jpg';
```

The rest of the site (Header, Footer, PartnersBar, FitnessReligion.tsx) all import `fitness-religion-logo.png`. The About page partner card for "Fitness Religion" is still using the `.jpg` version which has a white background and will look inconsistent — especially on the dark partner card background (`bg-primary`).

**Fix:** Update the import in `About.tsx` to use `fitness-religion-logo.png` (and apply `mix-blend-mode: screen` in the `<img>` style like the header does).

---

## 4. Inner Page Heroes — Purely Typographic, No Photos (Medium Priority)

The `InnerPageHero` component used on About, Sponsors, and Contact pages is a solid dark gradient with no photography. Every other section of the site uses community photos as visual anchors. The inner page heroes feel flat and disconnected from the brand.

**Fix:** Add a subtle community photo as the background of `InnerPageHero`, with a strong `bg-primary/90` overlay so the text remains fully legible. A single choice like `community-mc-jump.jpg` or `community-dancer.jpg` would provide the kinetic energy the inner pages currently lack.

---

## 5. Footer — Fitness Religion Logo Still Has White Box (Medium Priority)

The footer's `Footer.tsx` imports `fitness-religion-logo.png` and renders it, but does **not** apply `mixBlendMode: 'screen'`. On the `bg-primary` (deep charcoal) footer background, the logo will show as a white rectangle — the same bug that was just fixed in the header.

**Fix:** Apply `style={{ mixBlendMode: 'screen' }}` to the footer logo `<img>` when `isHomePage` is true (same conditional as the header).

---

## 6. PartnersBar — Fitness Religion Logo Has White Box in Scroll Strip (Medium Priority)

In `PartnersBar.tsx`, the `fitnessReligionLogo` is rendered inside a `bg-primary` dark band. Like the footer, it doesn't apply `mix-blend-mode: screen`. The white background of the logo will show as a white box in the partners marquee.

**Fix:** Apply `style={{ mixBlendMode: 'screen' }}` to the Fitness Religion logo specifically (it's already identified as `partner.name === 'Fitness Religion'`).

---

## 7. Leaderboard — No "Mock Data" Disclaimer (Medium Priority)

The Leaderboard page shows a full podium and rankings table using `mockParticipants` from `mockLeaderboardData.ts`. The page header says "LIVE CAMPAIGN TRACKER" with a live pulsing badge — but the data is entirely fictional. There is no signal to visitors that this is a preview/placeholder state.

**Fix:** Add a small "Preview Mode" or "Launching [date]" banner below the LIVE badge so visitors understand this is a preview. Change the pulsing dot colour to amber (secondary) instead of accent green when in mock mode.

---

## 8. Sponsors Page — "Download Brochure" Button Is a Dead Link (Lower Priority)

In `Sponsors.tsx`, the "Download Brochure (PDF)" button has no `href` or `onClick`. Clicking it does nothing. The fine print below it says "Brochure coming soon — contact us for early access" but the button itself appears fully active with no disabled state.

**Fix:** Either disable the button with `disabled` prop (and a tooltip "Coming soon") or change it to an "Email Us for Brochure" link pointing to the contact page.

---

## 9. About Page — QShelter and 2004 Estate Logos Use `.jpg` With White Boxes (Lower Priority)

In `About.tsx`:
```
import qshelterLogo from '@/assets/logos/qshelter-logo.png';      ← .png ✓
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.jpg';  ← .jpg ✗
import estatesLogo from '@/assets/logos/2004-estate-logo.jpg';    ← .jpg ✗
```

The partner cards have `bg-primary` dark backgrounds. The `.jpg` logos may render with white backgrounds.

**Fix:** Swap to `.png` equivalents which exist in the assets folder: `fitness-religion-logo.png` and `2004-estate-logo.png`. The `qshelter-logo.png` is already correct.

---

## 10. Mobile Header Height vs Logo Size (Lower Priority)

After the recent logo enlargement to `h-16 md:h-24`, the header container is still `h-16 md:h-20`. On mobile, the `h-16` logo fills `h-16` header exactly — there's zero vertical padding, and the logo may clip against the header top/bottom edges.

**Fix:** Increase the header height on mobile from `h-16` to `h-20` when on the homepage, so the enlarged logo has breathing room.

---

## Summary — What to Fix and In What Order

```text
Priority 1 — Data & Broken Buttons (Credibility Damage)
  ├─ Fix "Watch Manifesto Video" dead button (HeroSection.tsx)
  ├─ Fix "Download Brochure" dead button (Sponsors.tsx)
  └─ Standardize participant numbers site-wide

Priority 2 — Logo Rendering (Visual Consistency)
  ├─ Footer: add mix-blend-mode: screen to FR logo
  ├─ PartnersBar: add mix-blend-mode: screen to FR logo
  ├─ About.tsx: switch from fitness-religion-logo.jpg → .png
  └─ About.tsx: switch from 2004-estate-logo.jpg → .png

Priority 3 — UX Polish
  ├─ InnerPageHero: add community photo background
  ├─ Leaderboard: add "Preview / Coming Soon" mode indicator
  └─ Header: increase mobile height for larger logo
```

**Files to modify:**
- `src/components/sections/HeroSection.tsx` — dead video button
- `src/pages/Sponsors.tsx` — dead brochure button
- `src/pages/FitnessReligion.tsx` — participant number consistency in CTA section
- `src/components/Footer.tsx` — mix-blend-mode on FR logo
- `src/components/PartnersBar.tsx` — mix-blend-mode on FR logo
- `src/pages/About.tsx` — logo file references + mix-blend-mode
- `src/components/sections/InnerPageHero.tsx` — add photo background
- `src/pages/Leaderboard.tsx` — preview mode indicator
- `src/components/Header.tsx` — mobile header height adjustment
