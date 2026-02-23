

# Mobile-First PWA Transformation

## Overview

Three major changes: (1) replace the visible "Admin" text link with a discreet admin icon, (2) add a fixed bottom navigation bar on mobile, and (3) upgrade the app into a proper PWA using `vite-plugin-pwa` so users can install it to their home screens.

---

## 1. Admin Link -- Icon Only

**File: `src/components/Header.tsx`**

- Remove the "Admin" text link from both desktop nav and mobile drawer
- Add a small shield/gear icon button next to the theme toggle (visible only when `isAdmin` is true)
- Clicking it navigates to `/admin`
- Subtle styling so it blends in and isn't obvious to regular users

---

## 2. Mobile Bottom Navigation Bar

**New file: `src/components/BottomNav.tsx`**

A fixed bottom bar visible only on mobile (below `md` breakpoint) with 4 tabs:

| Icon | Label | Route |
|------|-------|-------|
| House | Home | `/` |
| Calendar | Events | `/events` |
| Users | Community | `/community` |
| Clipboard | Register | `/challenge#register` |

- Active tab highlighted with accent color
- Sits above the safe area (accounts for iPhone notch/home indicator)
- Uses Phosphor icons for consistency with the rest of the site

**File: `src/components/Layout.tsx`**

- Import and render `BottomNav` below `<Footer />`
- Add bottom padding to `<main>` on mobile so content isn't hidden behind the nav bar

**File: `src/components/Header.tsx`**

- Hide the "Register Now" button on mobile since it's now in the bottom nav
- The hamburger menu still works for accessing dropdown items (Gallery, Sponsors, Leaderboard, etc.)

**File: `src/components/Footer.tsx`**

- Add bottom padding on mobile so footer content isn't obscured by the bottom nav

---

## 3. PWA Upgrade

The current `manifest.json` and `sw.js` are outdated (still reference "Innerspace"). We'll replace them with a proper setup using `vite-plugin-pwa`.

**Install:** `vite-plugin-pwa`

**File: `vite.config.ts`**

- Add VitePWA plugin with:
  - App name: "Fitness Religion Company"
  - Short name: "Fitness Religion"
  - Theme color matching the brand
  - Network-first strategy (matching current caching approach)
  - `navigateFallbackDenylist: [/^\/~oauth/]` for auth safety
  - Icons pointing to existing `/icon-192.png` and `/icon-512.png`

**File: `public/manifest.json`**

- Update name, short_name, description, colors to match Fitness Religion branding

**File: `public/sw.js`**

- Remove the manual service worker (vite-plugin-pwa generates one automatically)

**File: `index.html`**

- Update PWA meta tags (theme-color, apple-mobile-web-app-title) to match new branding
- Remove manual SW registration script (handled by the plugin)

---

## Technical Details

- Bottom nav uses `fixed bottom-0` with `z-50` and `pb-safe` for iOS safe area
- `useIsMobile()` hook already exists and will be used for conditional rendering
- The bottom nav hides on scroll-down and shows on scroll-up (optional, can keep always visible)
- Footer gets `pb-16 md:pb-0` to account for bottom nav on mobile
- No database changes required

