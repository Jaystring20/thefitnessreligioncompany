
# Integrate the "About Us" Copy — Full Page Rewrite + Homepage Teaser

## What You Asked For

1. **The `/about` page (About Fitness Religion)** — integrate the new "About Us" copy you provided into the existing sections, rewriting the text throughout the page to match your authentic voice and founding story.
2. **The homepage (`/`) — landing page** — add a short "About Us" teaser section that surfaces a compelling excerpt from the copy, with a clear link to the full About page.

---

## Part 1 — About Fitness Religion Page (`/about`)

The page already has the right structure (Mission, Pillars, What We Do, Founding Partner, Instagram). The copy just needs to be refreshed to match your exact narrative. Here is what changes in each section:

### "Who We Are" / Mission Section (lines 113–135)
**Current:** Generic language about Lagos-born roots, Dr. Cooper quote, obesity stats.  
**New:** Opens with **"Founded in 2022"** and the founding goal — *"to make fitness feel human again."* Keeps the narrative of changing the perception that fitness is only for athletes and gym lovers. The Dr. Cooper quote can remain as supporting wisdom.

Updated paragraph structure:
- Para 1: "When we started the Fitness Religion Company in 2022, the goal was simple: to make fitness feel human again…"
- Para 2: "Fitness has always been seen as something for athletes, gym lovers, or the perfect people you see online. We exist to change that narrative."
- Para 3: Dr. Cooper quote as a supporting pull-quote (already present — keep it).

### Mission / What We Stand For section (inside Pillars — lines 137–172)
The three pillars stay, but the section **intro copy** is updated to reference your three tenets from the new copy:
- Accessibility
- Enjoyability
- A natural part of everyday life (walking, eating mindfully, small habits)

### "What We Do" section (lines 174–208)
The section header eyebrow + intro sentence is updated:  
**Current:** "How We Show Up"  
**New:** Introduce the **F.R.E.E. acronym explicitly** — *"We don't just organise programmes; we create movements. Through F.R.E.E. (Fitness Religion Experiential Events), we design experiences to elevate healthy living across cities, cultures, and communities."*

The four What We Do cards (Fitness Events, Corporate Wellness, Partnerships, Community Health) stay — they align well with the content.

### Founding Partner section (lines 210–346)
Unchanged in structure. The bio copy for Coach Graham stays as-is.

### Closing / CTA (lines 436–458)
Update the closing paragraph to echo:  
*"We remain committed to bringing this movement to your city and all over multiple cities and inner cities across Nigeria — to create a new religion where fitness becomes a way of life. We are the Fitness Religion Company."*

---

## Part 2 — Homepage Teaser Section (FitnessReligion.tsx)

A new section called **`AboutTeaserSection`** is inserted into `FitnessReligion.tsx` between the `StatsSection` and `QuoteSection` (i.e., after the global inactivity data, before the Dr. Cooper quote).

### Teaser Design

```text
┌─────────────────────────────────────────────────────────────┐
│  WHO WE ARE                                                  │
│                                                              │
│  "When we started the Fitness Religion Company               │
│   in 2022, the goal was simple: to make fitness             │
│   feel human again."                                         │
│                                                              │
│  [Founded 2022]  [100% Free]  [Nigeria-wide]                │
│                                                              │
│  [Read Our Full Story →]                                    │
└─────────────────────────────────────────────────────────────┘
```

- Background: `bg-primary` (dark, matches the page's alternating rhythm)
- Left side: the opening sentence of the new copy as a bold editorial pull-quote
- Right side: a short paragraph distilling the mission (2–3 sentences max), ending with a "Read Our Full Story" button that links to `/about`
- Three small stat/fact chips below: "Founded 2022", "For Everyone", "Nigeria-Wide"

This teaser is self-contained and does **not** duplicate full content — it invites curiosity and drives traffic to `/about`.

---

## Files to Modify

| File | Change |
|---|---|
| `src/pages/AboutFitnessReligion.tsx` | Update copy in Mission section, Pillars intro, What We Do intro, and closing CTA paragraph |
| `src/pages/FitnessReligion.tsx` | Add new `AboutTeaserSection` component between StatsSection and QuoteSection |

---

## What Does NOT Change

- Page structure and layout — all sections remain
- The Founding Partner reel + community photo layout (just implemented)
- All icons, pillars, and What We Do cards
- The Instagram section and Community Gallery
- All navigation, routing, and CTAs

