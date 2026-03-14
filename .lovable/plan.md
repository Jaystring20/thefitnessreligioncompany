

## Plan: Challenge Guide Infographics Section

### What we're building

A new **"How To Get Started" infographic carousel/guide section** on the `/challenge` page that visually walks users through the challenge steps using the 7 infographic images from your carousel.

### Prerequisite

**You need to upload the 7 images (1.jpg–7.jpg) directly into this chat.** I cannot download from Google Drive. Just drag and drop them here.

### Changes

#### 1. Add images to project
Save the 7 uploaded images to `public/images/challenge-guide/` (1.jpg through 7.jpg).

#### 2. Create `ChallengeGuideSection.tsx`
A new section component featuring:
- **Swipeable carousel** of the 7 infographic slides using the existing Carousel UI component (`src/components/ui/carousel.tsx`)
- Previous/Next navigation arrows and dot indicators
- Mobile-friendly swipe support (already built into the Carousel component)
- Dark themed to match the rest of the `/challenge` page
- Section header: "Your Step-by-Step Guide" or similar

#### 3. Place it in the Challenge page flow
Insert the new section in `Challenge.tsx` right after `HowItWorksSection` and before `BenefitsSection` — this positions it as the actionable follow-up to the "4-Step System" overview.

#### 4. Fix OnboardingDialog app store links (consolidation)
While we're improving the flow, fix the broken `href="#"` links in `OnboardingDialog.tsx`:
- iOS → `https://apps.apple.com/app/stridekick/id889498468`
- Android → `https://play.google.com/store/apps/details?id=co.stridekick.app`

### Files to create/modify

| File | Action |
|------|--------|
| `public/images/challenge-guide/*.jpg` | New — 7 uploaded infographic images |
| `src/components/sections/ChallengeGuideSection.tsx` | New — carousel infographic section |
| `src/pages/Challenge.tsx` | Edit — add ChallengeGuideSection after HowItWorksSection |
| `src/components/OnboardingDialog.tsx` | Edit — fix app store URLs (lines 143, 149) |

