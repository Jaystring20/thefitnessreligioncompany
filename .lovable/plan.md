

## Add DCH Logo and Improve Logo Visibility in Partners Slider

### What Changes

1. **Add Digital Creatives Hub (DCH) logo** to the partners slider (9 logos total)
2. **Replace the grayscale/black-white filter effect** with a cleaner, more legible style that keeps logos visible at all times

### New Logo

| Logo | Source | Notes |
|------|--------|-------|
| Digital Creatives Hub | Uploaded PNG | New addition |

### Improved Logo Styling

Instead of `grayscale brightness-200 opacity-70` (which washes logos out), we'll use:
- **Default state**: Full-color logos at **70% opacity** with a subtle soft glow -- no grayscale, no brightness boost
- **Hover state**: **100% opacity** with a gentle scale-up (`scale(1.08)`) and a faint drop shadow for emphasis

This keeps logos legible and recognizable at all times while still giving a premium hover interaction.

### Technical Details

**File to copy:**
- `user-uploads://Digital_Creatives_HUb_Logo_1-2.png` -> `src/assets/logos/dch-logo.png`

**File: `src/components/PartnersBar.tsx`**
- Add DCH import and entry to the partners array
- Replace logo classes from `grayscale brightness-200 opacity-70` to `opacity-70`
- Update hover classes to `hover:opacity-100 hover:scale-[1.08] hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]`

**File: `src/index.css`**
- No changes needed (slider animation stays the same)

**Update project memory:**
- Update `brand/partners` to reflect DCH now appears in the Partners Bar

