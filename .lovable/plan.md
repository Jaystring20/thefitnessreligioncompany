
# Expanded Multi-Page Website + Leaderboard

## Overview
Transform the single-page landing into a structured multi-page website with 5 routes, including a strategically positioned **Leaderboard** page that drives hype, engagement, and participation tracking for the 2004 M00VE campaign.

## Site Structure

```text
/                --> Home (current landing page, participant-focused)
/about           -> About the Event (QShelter + Fitness Religion story)
/sponsors        -> Sponsorship Tiers + Benefits + Brochure download
/leaderboard     -> Campaign Leaderboard (engagement tracker + rankings)
/contact         -> Contact / Enquiry form
```

## The Leaderboard Page (`/leaderboard`)

This is the engagement engine of the campaign -- designed to build hype and drive participation.

### Key Sections

**1. Leaderboard Hero**
- Bold headline: "WHO'S LEADING THE M00VE?"
- Live participant count + total kilometers/points tracked
- Animated energy bar showing campaign progress toward a collective goal

**2. Top Performers Podium**
- Top 3 participants displayed in a podium-style layout (gold/silver/bronze)
- Profile avatar, name, score/points, and rank badge
- Pulsing glow effects matching the design system (gold, silver, bronze tones)

**3. Full Rankings Table**
- Scrollable table showing all participants: Rank, Name, Points/KM, Days Active, Streak
- Search/filter functionality to find specific participants
- Highlighted row for "Your Position" (future auth integration)
- Alternating row styling with the charcoal/gold aesthetic

**4. Campaign Stats Bar**
- Total participants, total distance covered, days remaining, top streak
- Animated count-up numbers when scrolling into view

**5. Challenge Categories (Tabs)**
- Overall, Weekly, Monthly views
- Category filters: Distance, Consistency, Community Impact
- Each tab shows its own ranked list

**6. "Join the Challenge" CTA**
- Prominent call-to-action for people not yet participating
- Links back to the home page registration or contact form

### Strategic Positioning
- **Header Nav**: Leaderboard gets a dedicated nav item with a subtle pulse/badge indicator (e.g., "LIVE" dot) to draw attention
- **Home Page Integration**: A "Leaderboard Preview" mini-section on the homepage showing the top 5 with a "See Full Leaderboard" link -- placed between Testimonials and FAQ sections to create natural curiosity
- **Footer**: Linked prominently

### Data Approach
- Initially uses static mock data (sample participants with names, scores, avatars)
- Structured so it can easily connect to a Supabase backend later for real-time data
- Data stored in a simple TypeScript array/object for now

---

## Other Pages (from previous plan)

### About Page (`/about`)
- Event story, mission, purpose
- Host spotlight: **Fitness Religion** (logo + description)
- Headline Sponsor: **QShelter** (logo + description)
- Visionaries: **2004 Estate** and **Digital Creatives Hub**
- CTA to join or explore sponsorship

### Sponsors Page (`/sponsors`)
- "Partner With The Movement" hero
- Three sponsorship tier cards: **Gold, Silver, Bronze** with benefits lists
- Brochure download section (PDF placeholder)
- Current partners bar (reuse `PartnersBar`)
- Contact CTA

### Contact Page (`/contact`)
- Enquiry form: Name, Email, Phone, Interest type dropdown, Message
- Contact details and social links

---

## Technical Implementation

### New Files to Create
- `src/components/Layout.tsx` -- shared wrapper with Header + Footer
- `src/components/ScrollToTop.tsx` -- scroll reset on route change
- `src/pages/About.tsx`
- `src/pages/Sponsors.tsx`
- `src/pages/Leaderboard.tsx`
- `src/pages/Contact.tsx`
- `src/components/sections/SponsorTierCard.tsx` -- reusable tier card
- `src/components/sections/LeaderboardPreview.tsx` -- homepage mini-leaderboard
- `src/components/sections/InnerPageHero.tsx` -- shorter hero for inner pages
- `src/data/mockLeaderboardData.ts` -- sample participant data

### Files to Modify
- `src/App.tsx` -- add all new routes
- `src/components/Header.tsx` -- convert to React Router links, add Leaderboard with "LIVE" indicator
- `src/components/Footer.tsx` -- add cross-page navigation links
- `src/pages/Index.tsx` -- insert `LeaderboardPreview` section between Testimonials and FAQ

### Implementation Order
1. Create `Layout` wrapper, `ScrollToTop`, and `InnerPageHero` shared components
2. Update `App.tsx` routing and `Header.tsx` navigation (with Leaderboard "LIVE" dot)
3. Build About page
4. Build Sponsors page with tier cards and brochure download
5. Create mock leaderboard data file
6. Build Leaderboard page (podium, table, stats, tabs)
7. Build `LeaderboardPreview` and insert into Home page
8. Build Contact page with enquiry form
9. Update Footer with cross-page links

### Design Consistency
- All pages use the same High-Octane Urban aesthetic (deep charcoal, muted gold, neon green)
- Inner page heroes are 40-50vh (shorter than homepage)
- Leaderboard uses gold/silver/bronze color accents for tier rankings
- Existing `useScrollAnimation` hook reused for entrance animations
- The "LIVE" indicator on the nav uses a pulsing neon green dot
