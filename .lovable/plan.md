
# About Fitness Religion — Three New Sections

## Overview

Three additions will be made to the existing `/about` page (`src/pages/AboutFitnessReligion.tsx`), placed **below** the current "What We Do" section and **above** the final CTA:

```text
[Existing: InnerPageHero]
[Existing: Mission — "Who We Are"]
[Existing: Pillars — "Three Pillars We Stand On"]
[Existing: What We Do]
        ↓  NEW SECTIONS  ↓
[NEW 1] Founding Partner — Coach Graham bio + video + photo
[NEW 2] Instagram — @fitnessreligionng + @novarefitnesscommunity
[NEW 3] Community Gallery — CommunitySection (infinite scroll gallery)
[Existing: CTA — Join the M00VE / Get in Touch]
```

---

## Section 1 — Founding Partner: Coach Graham Oluwasanmi Lawal

### Layout (desktop: two-column, mobile: stacked)

```text
┌──────────────────────────────────────────────────────┐
│  FOUNDING PARTNER          (dark bg — bg-primary)    │
│                                                      │
│  ┌─── LEFT col ──────────┐  ┌─── RIGHT col ────────┐ │
│  │ [Placeholder photo]    │  │ Coach Graham         │ │
│  │  rounded-2xl          │  │ Oluwasanmi Lawal     │ │
│  │                        │  │                      │ │
│  │ [Instagram embed]      │  │ Bio paragraph(s)     │ │
│  │  (the video post)      │  │                      │ │
│  └───────────────────────┘  │ Value badges          │ │
│                              └──────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

### Instagram Post Embed (the video)

Instagram embeds work by loading their official oEmbed script. The implementation:

1. A `<blockquote class="instagram-embed">` tag is placed with the post URL as `data-instgrm-permalink`
2. Instagram's script tag `//www.instagram.com/embed.js` is loaded once (via a `useEffect` that appends it to `document.body` if not already present — avoids duplicate script tags)
3. After the script loads, `window.instgrm.Embeds.process()` is called to render the embed

This is the same technique Instagram's own "Embed" button generates — no API key required. The embed renders a responsive card with the video, caption, and the coach's IG profile.

The user will paste the specific Instagram post URL for Coach Graham's video when prompted.

**For now**, a placeholder `<blockquote>` will be coded with a comment indicating where to drop the real Instagram post URL — the user can provide it and we update one line.

### Placeholder Photo

Since no photo is uploaded yet, the left column will show a styled placeholder: a dark rounded card with Coach Graham's initials ("GOL") in gold/secondary text and a subtle gradient — consistent with the site's design language. This is easily swapped for a real `<img>` when the photo is provided.

### Bio Content

```text
Coach Graham Oluwasanmi Lawal
Founding Partner & Head Coach, Fitness Religion Company

Graham is the heartbeat of the Fitness Religion movement. A certified fitness 
professional and community builder, he has dedicated his career to bringing 
structured, joyful, and transformative fitness experiences to the streets of 
Lagos and beyond.

With a philosophy rooted in accessibility and accountability, Coach Graham 
believes that every body is an athlete in waiting — and that the right 
community makes all the difference.
```

Value badges (same pill style as other sections):
- Certified Coach
- Community Builder
- Lagos-Born

---

## Section 2 — Instagram Presence

### Two embedded Instagram profile widgets side by side

Instagram does **not** provide an official embeddable feed for free without an API token. The best approach without a backend is:

**Option A — LightWidget / Elfsight (third-party, needs account)**
Requires the user to create a free account and get an embed snippet.

**Option B — Direct "profile page" iFrame**
Instagram blocks iFraming their profile pages (X-Frame-Options).

**Option C — Static CTA cards linking to Instagram (recommended)**
Two beautifully designed cards, one per account, styled like an Instagram preview panel — showing the handle, a brief bio line, and a "Follow on Instagram" CTA button that opens the profile in a new tab. This is reliable, fast, on-brand, and requires no third-party service or API key.

This is the recommended approach: two dark cards with the Instagram gradient border effect, handle, bio, a grid of placeholder squares suggesting a photo grid, and a "Follow" button.

The cards will use:
- `@fitnessreligionng` — main Fitness Religion brand
- `@novarefitnesscommunity` — community page

Layout (desktop side-by-side, mobile stacked):
```text
┌──────────────────┐  ┌──────────────────┐
│  📸 Instagram     │  │  📸 Instagram     │
│                   │  │                   │
│  @fitnessreligion │  │  @novarefit...    │
│  ng               │  │  community        │
│                   │  │                   │
│  [· · ·] grid     │  │  [· · ·] grid     │
│  placeholder      │  │  placeholder      │
│                   │  │                   │
│  [Follow →]       │  │  [Follow →]       │
└──────────────────┘  └──────────────────┘
```

---

## Section 3 — Community Gallery

Re-use the existing `<CommunitySection />` component (the two-row infinite scroll gallery) directly inside the About page — exactly as it was added to the home page. No code changes to that component needed.

---

## Files to Modify

### `src/pages/AboutFitnessReligion.tsx` — primary file

Four additions:
1. Import `CommunitySection`
2. Add `useScrollAnimation` refs for the two new sections
3. Insert the **Founding Partner** section JSX (dark bg, two-col grid, placeholder photo, Instagram embed script loader via `useEffect`, bio)
4. Insert the **Instagram** section JSX (two profile CTA cards)
5. Insert `<CommunitySection />` before the final CTA

### No new files needed
All content is added inline in `AboutFitnessReligion.tsx`. The `CommunitySection` component already exists and is already used on both the home page and the Challenge page.

---

## Technical Notes

- The Instagram embed script (`instagram.com/embed.js`) is loaded via `useEffect` with a guard (`if (!document.getElementById('instagram-embed-script'))`) so it is only added once even if the component re-renders
- After the script loads, `window.instgrm?.Embeds?.process()` is called to hydrate any `<blockquote data-instgrm-permalink>` elements on the page
- The embed is responsive by default — Instagram's script sets `max-width: 540px` — we constrain it inside a `max-w-lg mx-auto` container so it fits neatly in the left column
- A TypeScript declaration `declare global { interface Window { instgrm?: { Embeds: { process: () => void } } } }` will be added at the top of the file to avoid TS errors on `window.instgrm`
- The Instagram post URL placeholder is clearly commented — once the user provides the specific Coach Graham post URL, it's a one-line swap
