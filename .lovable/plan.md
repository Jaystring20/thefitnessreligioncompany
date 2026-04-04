

# Add Sign In Access to the Site

## Problem
The `/auth` page exists but is completely hidden — no navigation link points to it. Users must manually type the URL to sign in.

## Solution
Add a "Sign In" link/button to the header navigation so admins (and community members) can access the login page naturally.

## Steps

### 1. Add "Sign In" button to Header
- In `src/components/Header.tsx`, add a "Sign In" link that appears when the user is NOT logged in
- When the user IS logged in, show their name or a "My Account" dropdown with a "Sign Out" option
- On desktop: place it next to the "Register Now" CTA button
- On mobile: add it to the slide-out menu

### 2. Immediate action for admin setup
Once the plan is implemented:
- Navigate to `/auth` (or click the new "Sign In" button)
- Sign up with `info@thefitnessreligioncompany.com.ng` and a password
- Confirm the email if required
- I then assign the `admin` role to that account via a database insert

## Technical Details
- Uses the existing `useAuth()` hook to check login state
- Shows "Sign In" when `user` is null, shows user info + "Sign Out" when authenticated
- The admin link in the header already exists conditionally via `useAdmin()` — no changes needed there

