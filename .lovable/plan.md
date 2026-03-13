

## Understanding

The current registration form bundles the **30-Day Steps Challenge** and the **Main Event** into a single flow. You want to:

1. **Decouple** — The current registration is for the **Steps Challenge only**
2. **Later** — You'll provide an external link for Main Event registration separately
3. **Focus** — Post-registration should emphasize the Stridekick onboarding flow

## Changes

### 1. Update registration copy to be Steps Challenge-only
**Files:** `InlineRegistrationForm.tsx`, `Register.tsx`, `FinalCTASection.tsx`

- Remove all "Main Event Day pass" references from terms checkbox text
- Change to: *"I agree to the terms and conditions for the 30-Day Steps Challenge."*
- Update success toast from "2004 M00VE Experience" → "2004 Steps Challenge"
- Update `Register.tsx` subtitle from "Register for the 30-Day Challenge & Main Event in one step" → "Register for the 30-Day Steps Challenge"

### 2. Update FinalCTASection perks strip
- Remove "Entry to FREE event (Apr 4th)" perk or change it to something challenge-specific
- Keep challenge-focused perks: prizes, 30-day access, certificate, leaderboard

### 3. Streamline post-registration success state
**File:** `InlineRegistrationForm.tsx`

- Make "Set Up Step Tracking" (onboarding modal) the **primary** CTA — more prominent
- Keep "Join a Community Hub" and "View Leaderboard" as secondary options
- Update success heading/copy to focus on Steps Challenge participation

### 4. Update FAQ and section copy
**Files:** `FAQSection.tsx`, `ChallengeBreakdownSection.tsx`

- Adjust any copy that implies registration covers both challenge + event
- Keep Main Event references as informational, but clarify it has separate registration (coming soon)

**No structural or layout changes needed — just copy/messaging updates across ~5 files.**

