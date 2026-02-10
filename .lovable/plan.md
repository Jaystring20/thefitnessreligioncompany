

## Bouncing Ball Animation for Hero Headline

### What This Does
Adds a small, glowing ball (like a karaoke-style bouncing ball) that visually drops onto each headline word in sequence: **THE** → **2004** → **M00VE** → **EXPERIENCE**, then triggers the screen shake, splashes into the countdown timer, and finally the CTAs and stats appear.

### How It Works
The ball starts above the first word, drops down onto "THE", bounces up, moves to "2004", drops again, and so on — creating a playful, rhythmic effect where each word reveals as the ball lands on it.

### Visual Details
- The ball is a small neon-green circle (~14px) with a gold glow/trail
- It follows an arc path between each word, using CSS keyframe animation
- On each "landing", the corresponding word triggers its cascade bounce
- After landing on "EXPERIENCE", the ball flies down into the countdown area, triggering the screen shake and splash ripple
- The ball fades out after the splash

### Technical Approach

**New Elements (HeroSection.tsx):**
- Add a single `.bouncing-ball` div positioned absolutely inside the headline container
- The ball is purely CSS-animated with a single multi-step `@keyframes bouncingBall` animation that encodes all the positional stops

**New CSS (index.css):**
- `@keyframes bouncingBall` — a long keyframe sequence that moves the ball's `top` and `left` (using `translate`) through each word position with arc-like vertical movement between stops:
  - 0%: Above "THE", invisible
  - ~8%: Land on "THE" (word appears)
  - ~18%: Arc up and right
  - ~25%: Land on "2004" (word appears)
  - ~35%: Arc up and right
  - ~42%: Land on "M00VE" (word appears)
  - ~52%: Arc up and right
  - ~58%: Land on "EXPERIENCE" (word appears + screen shake)
  - ~70%: Arc down toward countdown
  - ~80%: Impact on countdown (splash + ripple)
  - ~100%: Fade out
- Ball styling: neon green with a radial glow, slight motion blur via `box-shadow`
- Total duration: ~3.2s (synced to the existing stagger delays)

**Timing Adjustments:**
- The cascade bounce delays for each word will be re-synced to match when the ball "lands" on that word, so the ball impact and word appearance happen simultaneously
- Screen shake fires when ball hits "EXPERIENCE" (~1.9s, already set)
- Countdown splash fires when ball arrives at the timer (~2.2s)

**Files Modified:**
1. `src/index.css` — Add `@keyframes bouncingBall`, `.bouncing-ball` styles, and adjust hero element animation delays to match ball landing times
2. `src/components/sections/HeroSection.tsx` — Add the bouncing ball `div` inside the headline block, controlled by the `hero-animate` / `hero-hidden` visibility system already in place
