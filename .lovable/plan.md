

# iOS-Specific PWA Install Prompt

## What's Changing

Safari doesn't fire `beforeinstallprompt`, so iOS users never see the install banner. We'll detect iOS Safari and show a manual "Add to Home Screen" instruction banner with step-by-step guidance.

## File: `src/components/PWAInstallBanner.tsx`

### Detection Logic

Add a helper to detect iOS Safari (not already in standalone/PWA mode):

```typescript
const isIOS = () => {
  const ua = window.navigator.userAgent;
  const isIPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIPhone = /iPhone/.test(ua);
  return (isIPad || isIPhone) && !(window.navigator as any).standalone;
};
```

### State Changes

- Add an `isIOSDevice` state that gets set on mount
- Show the banner if either `beforeinstallprompt` fires (Android/desktop Chrome) OR `isIOSDevice` is true
- Both respect the same `localStorage` dismiss key

### UI for iOS

When `isIOSDevice` is true, render a slightly different banner:

- Icon: Share icon (from Lucide's `Share` or a custom SVG matching iOS share icon)
- Text: **"Install Fitness Religion"** / "Tap the share button, then 'Add to Home Screen'"
- No "Install" button (since we can't trigger it programmatically)
- Same dismiss X button

### Standalone Detection

If the app is already running as a PWA (standalone mode), hide the banner entirely:

```typescript
const isStandalone = window.matchMedia('(display-mode: standalone)').matches
  || (window.navigator as any).standalone;
```

This is a single-file change to `src/components/PWAInstallBanner.tsx`.

