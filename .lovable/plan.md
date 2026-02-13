
# Differentiate Challenge vs. Main Event Countdowns

## Current State
There's a single `CountdownTimer` component hardcoded to **April 4th** (the main event date). It's used in two places:
- **Hero Section** -- labeled "CHALLENGE STARTS IN"
- **Final CTA Section** -- also counting down to April 4th

Both point to the same date, which is incorrect since the challenge starts **March 1st**.

## Plan

### 1. Make CountdownTimer Accept Props
Convert the component to accept a `targetDate` and `label` prop instead of being hardcoded. This allows each instance to count down to a different date with a different heading.

### 2. Hero Section -- Challenge Countdown (March 1st)
- Pass `targetDate="2026-03-01T00:00:00"` and `label="CHALLENGE STARTS IN"`
- This is the 30-day challenge kickoff

### 3. Final CTA Section -- Main Event Countdown (April 4th)
- Pass `targetDate="2026-04-04T00:00:00"` and `label="MAIN EVENT IN"`
- This is the culminating event day

### 4. Tablet Timer Sizing (from previous request)
The existing tablet-specific media queries already added will apply to both timers.

---

## Technical Details

### CountdownTimer.tsx Changes
- Add props: `targetDate: string` and `label: string`
- Replace hardcoded `new Date('2026-04-04T00:00:00')` with `new Date(props.targetDate)`
- Replace hardcoded "CHALLENGE STARTS IN" text with `props.label`

### HeroSection.tsx Changes
```
<CountdownTimer targetDate="2026-03-01T00:00:00" label="CHALLENGE STARTS IN" />
```

### FinalCTASection.tsx Changes
```
<CountdownTimer targetDate="2026-04-04T00:00:00" label="MAIN EVENT IN" />
```

### Files to Modify
| File | Change |
|------|--------|
| `src/components/CountdownTimer.tsx` | Add `targetDate` and `label` props |
| `src/components/sections/HeroSection.tsx` | Pass challenge date (March 1st) |
| `src/components/sections/FinalCTASection.tsx` | Pass main event date (April 4th) |
