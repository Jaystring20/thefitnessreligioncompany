

# Replace Text Logo with Official 2004 MOOVE Experience Logo

## What Will Change
The current text-based "2004 M00VE" logo in both the header and footer will be replaced with the official 2004 MOOVE Experience graphic logo you uploaded. The white background will be removed so it sits cleanly on the dark theme.

## Steps

1. **Process the logo** -- Remove the white background from the uploaded image to make it transparent, then copy it into the project assets folder.

2. **Update the Header** -- Replace the current styled text logo (`<span>` elements spelling out "2004 M00VE") with an `<img>` tag referencing the new logo. It will be sized appropriately for the navbar (roughly 120-140px wide on desktop, slightly smaller on mobile).

3. **Update the Footer** -- Same replacement in the footer section, swapping the text-based logo for the image logo, sized to fit the footer layout.

## Technical Details

- Copy `user-uploads://Untitled_design_6.png` to `src/assets/logos/2004-moove-logo.png`
- Use AI image generation to produce a version with transparent background
- Import the logo in both `src/components/Header.tsx` and `src/components/Footer.tsx` using ES6 module imports
- Header logo: `h-10 md:h-14 w-auto`
- Footer logo: `h-12 md:h-14 w-auto`
- Both wrapped in the existing `<Link to="/">` elements

