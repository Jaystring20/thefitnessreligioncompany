

## Plan: Infographic Guide Carousel + Unified Registration Flow

### Overview
Create a seamless flow on the `/challenge` page: **How It Works → Visual Step-by-Step Guide (infographics) → Registration CTA → Onboarding**. Also unify the standalone `/register` page to show the onboarding dialog on success.

### Changes

#### 1. Create `ChallengeGuideSection.tsx` (new file)
A carousel section displaying the 7 uploaded infographic images (`1.jpg`–`7.jpg`):
- Dark themed (`bg-primary`) matching the page
- Section header: "Your Step-by-Step Setup Guide"
- Swipeable carousel using existing `Carousel` component
- Dot indicators + prev/next arrows
- CTA button at bottom linking to `#register` to continue the flow
- Images stored at `public/images/challenge-guide/1.jpg` through `7.jpg`

#### 2. Insert into Challenge page flow
In `Challenge.tsx`, add `ChallengeGuideSection` **after** `HowItWorksSection` and **before** `BenefitsSection`:

```
HowItWorksSection → ChallengeGuideSection (NEW) → BenefitsSection
```

This creates a natural progression: learn the 4 steps → see the visual guide → understand benefits → register.

#### 3. Add onboarding to Register.tsx
After successful registration on `/register`, instead of immediately redirecting to `/leaderboard`:
- Show a success state with the `OnboardingDialog` (same one used by `InlineRegistrationForm`)
- Include CTA buttons for "View Leaderboard" and "Join a Community Hub"
- This ensures every registrant sees the Stridekick setup steps

#### 4. Copy uploaded images
Save the 7 uploaded images to `public/images/challenge-guide/` (1.jpg–7.jpg).

### Files

| File | Action |
|------|--------|
| `public/images/challenge-guide/1–7.jpg` | New — copy uploaded images |
| `src/components/sections/ChallengeGuideSection.tsx` | New — infographic carousel |
| `src/pages/Challenge.tsx` | Edit — insert ChallengeGuideSection |
| `src/pages/Register.tsx` | Edit — add success state + OnboardingDialog |

