

## Plan: Progressive CTA Flow — Guide Users Through Sections Before Registration

### The Idea
Instead of every CTA jumping straight to `#register`, create a **guided scroll journey** where each button takes users to the **next section** in the funnel. Users absorb all the information progressively before reaching the final registration form.

### Current Flow (all CTAs → #register)
```text
HeroSection          → "REGISTER NOW"        → jumps to #register
ChallengeBreakdown   → "Register Now"        → jumps to #register
PrizeSection         → "REGISTER & COMPETE"  → jumps to #register
HowItWorksSection    → "BEGIN YOUR EVOLUTION" → jumps to #register
ChallengeGuideSection→ "I'M READY — REGISTER"→ jumps to #register
```

### New Flow (each CTA → next section)
```text
HeroSection           → "JOIN THE MOVEMENT"       → scrolls to #prizes
ChallengeBreakdown    → "SEE WHAT YOU CAN WIN"    → scrolls to #prizes
PrizeSection          → "SEE HOW IT WORKS"        → scrolls to #how-it-works
HowItWorksSection     → "VIEW SETUP GUIDE"        → scrolls to #challenge-guide
ChallengeGuideSection → "I'M READY — REGISTER NOW"→ scrolls to #register (FINAL)
```

Only the **last CTA** (Challenge Guide) takes users to the registration form. Every other button guides them to the next piece of information.

### Changes

| File | Change |
|------|--------|
| `src/pages/Challenge.tsx` | Add `id` attributes to sections: `id="prizes"` (already exists), `id="challenge-guide"` on the guide section wrapper |
| `src/components/sections/HeroSection.tsx` | Change CTA href from `/#register` → `#prizes` and update label to "JOIN THE MOVEMENT" |
| `src/components/sections/ChallengeBreakdownSection.tsx` | Change CTA href from `#register` → `#prizes`, update label to "SEE WHAT YOU CAN WIN →" |
| `src/components/sections/PrizeSection.tsx` | Change CTA href from `/challenge#register` → `#how-it-works`, update label to "SEE HOW IT WORKS" |
| `src/components/sections/HowItWorksSection.tsx` | Change CTA href from `/challenge#register` → `#challenge-guide`, update label to "VIEW SETUP GUIDE" |
| `src/components/sections/ChallengeGuideSection.tsx` | Keep as-is — this is the **final gateway** to `#register` with "I'M READY — REGISTER NOW" |
| `src/components/sections/ActivitiesSection.tsx` | Change CTA href from `/challenge#register` → `#how-it-works` |

### Section IDs needed on Challenge.tsx
- `#prizes` — already on PrizeSection
- `#how-it-works` — already wrapped
- `#challenge-guide` — needs adding around ChallengeGuideSection
- `#register` — already wrapped

This creates a clean funnel: **Learn → See Prizes → Understand How → Visual Guide → Register**.

