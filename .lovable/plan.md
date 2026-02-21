

# Add Social Media Icons to Footer

## What's Changing

Add Instagram, Facebook, and TikTok icon links to the "Connect" section of the footer, right below the email and address.

## Implementation

**File:** `src/components/Footer.tsx`

1. Import `Instagram, Facebook` from `lucide-react` (TikTok is not in Lucide, so we'll use a small inline SVG for it)
2. Add a row of three icon buttons after the address line (line 91), inside the existing "Connect" section
3. Each icon links to the respective social page, opening in a new tab

**Links:**
- Instagram: `https://www.instagram.com/fitnessreligionng?igsh=dzZreW0zN2U4cW92&utm_source=qr`
- TikTok: `https://www.tiktok.com/@fitnessreligionng?_r=1&_t=ZS-946uSfK2a1p`
- Facebook: `https://web.facebook.com/profile.php?id=61588534437957`

**Styling:** Icons will be rendered at 20px, styled `text-primary-foreground/60 hover:text-accent` to match the existing footer link style, displayed in a horizontal row with spacing, centered on mobile and left-aligned on desktop.

## Files Changed

| File | Change |
|---|---|
| `src/components/Footer.tsx` | Add Lucide imports, add social icon row in Connect section |

