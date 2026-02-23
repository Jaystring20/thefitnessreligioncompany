

# End-to-End 2004 Steps Challenge Campaign Flow

## Current State

The site currently has these pieces in place but they're not fully connected:
- **Registration form** at `/challenge#register` (inline collapsible form)
- **Community Hub** at `/community` (hub directory with join functionality)
- **Leaderboard** at `/leaderboard` (mock data, preview mode)
- **Challenge page** at `/challenge` (marketing funnel with How It Works, Benefits, etc.)

The problem: these pieces exist in isolation. A visitor can register for the challenge without joining a hub, the leaderboard has no real data, and the prize details (1M, 500K, 300K naira) aren't prominently featured anywhere.

---

## Proposed Campaign Architecture

The flow should work like this:

```text
Promotion Link (ads, social)
        |
        v
  /challenge  (The 2004 M00VE Experience page)
        |
        |--- Prize Section (NEW) --- 1M / 500K / 300K details
        |--- How It Works (existing, enhanced)
        |--- Benefits / Ambassador (existing, enhanced with prizes)
        |
        v
  #register (inline form on same page)
        |--- Select Hub Category + Hub Name
        |--- Submit --> creates challenge_registrations record
        |
        v
  /community (join a hub for team tracking)
        |--- Auth required to join
        |--- Hub membership enables leaderboard grouping
        |
        v
  /leaderboard (real-time rankings via API integration)
        |--- Individual + Hub-based rankings
        |--- Prize tiers visible at top
```

---

## What Will Be Built

### 1. Prize Showcase Section (NEW)
A bold, high-impact section on the `/challenge` page positioned right after the Hero or after the Solution section, featuring:
- **3 prize tiers** displayed as podium-style cards: 1st Place (1,000,000 naira), 2nd Place (500,000 naira), 3rd Place (300,000 naira)
- Visual gold/silver/bronze styling consistent with the leaderboard podium
- A strong CTA driving users to register immediately
- This is the section that social media ads will link to directly (e.g., `/challenge#prizes`)

### 2. Enhanced Benefits Section
Update the existing "Become a 2004 Ambassador" section to prominently feature the cash prizes alongside the existing perks:
- Add the prize amounts to the "What You Get" column
- Make the prize tier information impossible to miss

### 3. Smarter Registration-to-Community Flow
After a successful registration, instead of just redirecting to `/leaderboard`, present a clear next step:
- Show a success screen with two CTAs: "Join a Community Hub" (goes to `/community`) and "View Leaderboard" (goes to `/leaderboard`)
- This connects registration to the community ecosystem naturally

### 4. Leaderboard Prize Banner
Add a prize reminder banner at the top of the leaderboard page showing the 3 prize tiers, reinforcing the stakes and motivation.

### 5. Challenge Details Enhancement
Enhance the How It Works section with more specifics about the 21-day challenge:
- Daily target: 2,004 steps minimum
- Duration: March 14 -- April 3, 2026
- Tracking: App integration (coming soon) + manual logging
- Prizes clearly stated at the WIN step

### 6. Navigation and Linking Updates
- The "Register Now" header button already points to `/challenge#register` (good)
- Add anchor `#prizes` support on the challenge page so ads can link directly to the prize section
- Leaderboard "Join" CTA should point to `/challenge#register` instead of `/contact`

---

## Technical Details

### New Component
- `src/components/sections/PrizeSection.tsx` -- Prize showcase with 3 tier cards, animated entry, and register CTA

### Modified Files
| File | Changes |
|------|---------|
| `src/pages/Challenge.tsx` | Add PrizeSection after SolutionSection, add `#prizes` anchor |
| `src/components/sections/BenefitsSection.tsx` | Add prize amounts to perks list |
| `src/components/sections/HowItWorksSection.tsx` | Update Step 04 (WIN) description to mention cash prizes |
| `src/components/InlineRegistrationForm.tsx` | After success, show choice: "Join a Hub" or "View Leaderboard" instead of auto-redirect |
| `src/pages/Leaderboard.tsx` | Add prize banner below hero; fix Join CTA link from `/contact` to `/challenge#register` |
| `src/components/sections/FinalCTASection.tsx` | Add prize mention to the perks strip |

### No Database Changes Required
The existing `challenge_registrations` and `community_hubs`/`community_memberships` tables already support this flow. The leaderboard API integration (connecting to the external fitness tracking app) will be a separate future phase -- for now, the leaderboard stays in preview mode with the prize information visible.

### Leaderboard API Integration (Future Phase)
You mentioned the leaderboard will integrate with an app participants download. When that app is ready, we'll:
- Create a backend function to receive activity data from the app's API
- Store daily step counts in a new `challenge_activity` table
- Replace mock data with real aggregated rankings
- This is a separate piece of work once the app API details are available

---

## Promotional Landing Flow
When you start promoting, share links like:
- `yourdomain.com/challenge` -- Full challenge page experience
- `yourdomain.com/challenge#prizes` -- Jumps directly to prize showcase
- `yourdomain.com/challenge#register` -- Jumps directly to registration form

Each link gives a tailored entry point while keeping users on the same comprehensive page.

