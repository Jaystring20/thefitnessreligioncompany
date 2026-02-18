
# Update: 21-Day Challenge — Dates, Countdown & Ambassador Copy

## What's Changing

The challenge duration is being shortened from 30 days to 21 days, running **March 14 → April 3, 2026**. The Ambassador goal also changes from "complete 20 of 30 days" to "complete all 21 days — maintain the streak."

---

## Files & Exact Changes

### 1. `src/components/sections/HeroSection.tsx`
- **Countdown date**: `"2026-03-01T00:00:00"` → `"2026-03-14T00:00:00"`
- **Stats bar**: `"30"` Day Challenge → `"21"` Day Challenge

### 2. `src/components/sections/BenefitsSection.tsx`
- **Section heading**: `"Complete 20 of 30 Days. Become An Ambassador."` → `"Complete All 21 Days. Become An Ambassador."`
- **Requirements list item 1**: `"Commit to 30 days of the 2004 challenge"` → `"Commit to all 21 days of the 2004 challenge"`

### 3. `src/components/sections/FinalCTASection.tsx`
- **Perks strip item**: `"30-day challenge access"` → `"21-day challenge access"`

### 4. `src/components/sections/FAQSection.tsx`
- **"What do I get for registering?" answer**: `"full 30-day challenge"` → `"full 21-day challenge"`
- **"Is this really free?" answer**: `"The 30-day challenge is 100% free. The April 4th event is free for 2004 Ambassadors (those who complete 20+ days)."` → `"The 21-day challenge is 100% free. The April 4th event is free for 2004 Ambassadors (those who complete all 21 days)."` 

### 5. `src/components/sections/PortfolioSection.tsx`
- **Body copy**: `"At the end of the 30 days"` → `"At the end of the 21 days"`

### 6. `src/components/InlineRegistrationForm.tsx`
- **Terms label**: `"registration includes both the 30-Day Challenge"` → `"registration includes both the 21-Day Challenge"`

### 7. `src/pages/Register.tsx`
- **Perks list**: `"30-Day Challenge Access"` → `"21-Day Challenge Access"`
- **Subtitle in InnerPageHero call**: `"Register for the 30-Day Challenge"` → `"Register for the 21-Day Challenge"`
- **Terms label**: `"30-Day Challenge"` → `"21-Day Challenge"`

### 8. `src/pages/Sponsors.tsx`
- **Campaign duration stat**: `"30 Days"` → `"21 Days"`

### 9. `src/pages/FitnessReligion.tsx`
- **Event description**: `"a 30-day community challenge"` → `"a 21-day community challenge"`

### 10. `src/pages/About.tsx`
- **Body copy**: `"Over 30 days, participants commit"` → `"Over 21 days, participants commit"`

### 11. `src/pages/Leaderboard.tsx`
- **Preview banner**: `"LIVE DATA LAUNCHES MARCH 1, 2026"` → `"LIVE DATA LAUNCHES MARCH 14, 2026"`

---

## Summary of Key Date/Number Changes

| Item | Before | After |
|---|---|---|
| Challenge start | March 1, 2026 | March 14, 2026 |
| Challenge end | March 30, 2026 | April 3, 2026 |
| Challenge duration | 30 days | 21 days |
| Ambassador threshold | Complete 20 of 30 days | Complete all 21 days (full streak) |
| Grand Finale | April 4, 2026 | April 4, 2026 (unchanged) |

The April 4th grand finale date and the `FinalCTASection` countdown to April 4th remain untouched — the event day is the same, just the challenge window shifts.
