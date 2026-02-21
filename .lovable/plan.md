

# Add Meta Pixel and Google Tag Manager Integration

## What's Changing

Adding tracking scripts to the site for ad retargeting and analytics:
1. **Meta Pixel** -- adding now (you have the ID ready)
2. **Google Tag Manager** -- placeholder ready, will activate once you have your GTM container ID

## How It Works

Both Meta Pixel and GTM are client-side tracking scripts that go into the HTML head of your site. They fire on every page load and track user behavior for retargeting ads and measuring conversions.

## Implementation

### Step 1: Meta Pixel

Add the standard Meta Pixel base code to `index.html` inside the `<head>` tag. This includes:
- The Facebook SDK initialization script
- The `fbq('init', 'YOUR_PIXEL_ID')` call
- The `fbq('track', 'PageView')` default event
- A `<noscript>` fallback image tag in the `<body>`

You'll need to provide your Pixel ID so I can insert it into the code.

### Step 2: Google Tag Manager (when ready)

When you have your GTM container ID (format: `GTM-XXXXXXX`), we'll add:
- The GTM script tag in `<head>`
- The GTM `<noscript>` iframe fallback in `<body>`

## Files Changed

| File | Change |
|---|---|
| `index.html` | Add Meta Pixel script in head + noscript in body; prepare for GTM later |

## Next Step

After you approve this plan, I'll need your **Meta Pixel ID** (a number like `1234567890`) to insert into the tracking code.

