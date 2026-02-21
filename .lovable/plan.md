

# Add Google Tag Manager (GTM) to Centralize Tracking

## Why GTM

You're already running Meta Pixel and plan to add TikTok Pixel. GTM acts as a single container where you can manage both (and any future scripts) from a web dashboard — no code changes needed after this one-time setup.

## What You Need First

Before I can implement this, you'll need to:
1. Go to [tagmanager.google.com](https://tagmanager.google.com) and sign in with any Google account
2. Create a new container for your site (select "Web" as the platform)
3. Copy your Container ID — it looks like `GTM-XXXXXXX`

Once GTM is installed, you can move your Meta Pixel and TikTok Pixel into GTM tags via the dashboard, keeping your codebase clean.

## Implementation

### File: `index.html`

1. Add the GTM `<script>` snippet inside `<head>` (before the existing Meta Pixel script)
2. Add the GTM `<noscript>` iframe immediately after the opening `<body>` tag (before the existing Meta noscript)

The GTM code follows the same pattern as the Meta Pixel you already have — a script tag in the head and a noscript fallback in the body.

## After Installation

From the GTM dashboard you can:
- Move Meta Pixel into a GTM tag (and remove it from the HTML)
- Add TikTok Pixel as a GTM tag
- Add Google Analytics, Google Ads, or any other tracker
- Set up triggers (e.g., fire CompleteRegistration on form submit) without code changes

## What I Need From You

Please share your GTM Container ID (e.g., `GTM-XXXXXXX`) so I can add it to the site.

