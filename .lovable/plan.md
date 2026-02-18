
## Understanding Your Two Requests

### 1. What is the Bouncing Ball / Circle?

The neon green circle you see bouncing behind the headline words (THE / 2004 / M00VE / EXPERIENCE) is a **choreographed animation element** — think of it like a "karaoke ball." It is purely decorative and serves a specific purpose:

- It **drops down** from above and **lands** on each headline word in sequence, triggering each word to "bounce in" dramatically
- It creates a cinematic, high-energy intro sequence that matches the urban performance brand tone
- After landing on "EXPERIENCE," it arcs toward the countdown timer and fades out
- This is intentional design — it adds energy and visual storytelling to the hero section

**No action needed** on the ball unless you'd like to remove it entirely.

---

### 2. Fix: Stats Bar Overlapping the Scroll Indicator

**Current Problem:**  
In `Challenge.tsx`, the scroll indicator (the bouncing pill/mouse icon) lives in a `div` block **below** the `HeroSection`. However, the Stats Bar (2,000+ Registered · 21 Day Challenge · FREE Entry) is the **last element inside** the `HeroSection`, and it sits at the very bottom of the section — visually colliding with or sitting too close to the scroll indicator above the Partners Bar.

**Root Cause:**  
The Stats Bar (`hero-el-stats`) appears at the bottom of the hero content container with only `mt-4` spacing. It renders right at the bottom edge of the hero section, pushing up against the scroll pill below it.

**The Fix — Two small changes:**

**A. `src/components/sections/HeroSection.tsx`**  
Add more bottom padding to the outer `section-container` div so the stats bar has breathing room and clears the bottom of the hero section cleanly. Change `py-4 sm:py-8` → `py-4 sm:py-8 pb-16 sm:pb-20` on the main content container.

Also increase the `mt-4` on the Stats Bar to `mt-6 md:mt-8` so it pushes itself further down from the CTAs, giving clear visual separation.

**B. `src/pages/Challenge.tsx`**  
The scroll indicator `div` currently has `py-6` padding. Increase it slightly to `py-8` and add a small `mt-2` to push it visually away from the hero section bottom edge — keeping it perfectly centered horizontally as it already is.

**Result:**  
- Stats bar moves down inside the hero, away from the bottom edge
- Scroll pill sits cleanly centered below, no overlap
- Everything remains centered as you want it

---

### Technical Summary

| File | Change |
|---|---|
| `src/components/sections/HeroSection.tsx` | Add `pb-16 sm:pb-20` to section-container, change stats `mt-4` → `mt-6 md:mt-8` |
| `src/pages/Challenge.tsx` | Change scroll indicator wrapper from `py-6` → `py-8 mt-2` |
