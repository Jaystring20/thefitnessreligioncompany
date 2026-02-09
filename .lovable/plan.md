

# Reduce Hero Headline Font Size

## What's Changing
Slightly reduce the `headline-massive` font size so the full 5-line headline ("THE / 2004 / M00VE / EXPERIENCE") fits comfortably in the hero section on desktop without feeling oversized.

## Technical Detail
In `src/index.css`, update the `.headline-massive` class:

- **Current**: `font-size: clamp(4rem, 15vw, 10rem);`
- **New**: `font-size: clamp(3.5rem, 12vw, 8rem);`

This reduces the maximum desktop size from `10rem` to `8rem` and scales more gently (`12vw` instead of `15vw`), while keeping mobile sizes similar (`3.5rem` floor). The change is subtle but gives the 5-line headline proper breathing room.

Only one line in one file needs to change.

