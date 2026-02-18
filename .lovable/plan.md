
## The Problem: Service Worker Cache is Blocking Updates

### Root Cause

Your site has a PWA (Progressive Web App) service worker installed at `public/sw.js`. This was set up to allow the site to work offline — but it has a critical flaw in how it handles updates.

**The exact problem — two issues in `public/sw.js`:**

Issue 1 — Cache-First Strategy (lines 17-26):
When a user visits the site, the service worker intercepts every network request. The current code checks the cache FIRST and serves that immediately if it finds a match. This means even after you publish updates, returning visitors get the old cached version instead of the new one.

Issue 2 — Static Cache Name (line 1):
```
const CACHE_NAME = 'innerspace-v1';
```
The cache name never changes. The service worker only deletes old caches when the name changes. Since it's always `'innerspace-v1'`, the old cache is never cleared, so updates are permanently hidden from returning visitors.

Issue 3 — No Immediate Takeover:
When a new service worker is deployed, browsers make it wait until all open tabs are closed before activating it. This means even if the cache was cleared, users with the tab open still see the old version.

---

### The Full Fix: 3 Changes to `public/sw.js`

**Change 1 — Version the cache name**

Update the cache name to something that will change with each major publish, so old caches are always cleared:

```js
// Before
const CACHE_NAME = 'innerspace-v1';

// After
const CACHE_NAME = '2004-moove-v2';
```

**Change 2 — Switch to Network-First strategy**

Instead of cache-first (which hides updates), switch to network-first: always try to get fresh content from the network, only fall back to cache if offline.

```js
// Before (cache-first - serves stale content):
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;   // serves old cache!
        }
        return fetch(event.request);
      })
  );
});

// After (network-first - always fresh, offline fallback):
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Got fresh content - update the cache too
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        // Network failed (offline) - fall back to cache
        return caches.match(event.request);
      })
  );
});
```

**Change 3 — Force immediate activation**

Add `skipWaiting()` and `clients.claim()` so the new service worker takes over immediately on the next refresh without requiring all tabs to be closed first:

```js
self.addEventListener('install', (event) => {
  self.skipWaiting();  // ← add this
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    clients.claim().then(() =>   // ← add this
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
          })
        );
      })
    )
  );
});
```

---

### What This Achieves

| Behaviour | Before Fix | After Fix |
|---|---|---|
| User refreshes after publish | Sees old cached page | Sees new page immediately |
| User is offline | Works from cache | Still works from cache |
| New service worker deploys | Waits for all tabs to close | Takes over on next refresh |
| Old cache cleared on deploy | Never (name never changes) | Yes, automatically |

---

### Technical File Summary

| File | Change |
|---|---|
| `public/sw.js` | Update cache name to `'2004-moove-v2'`, switch fetch handler to network-first, add `skipWaiting()` + `clients.claim()` |

No other files need to change. This is a single-file fix.

**Note for future deploys:** If the caching issue ever returns after a future update, you can simply bump the cache version number (e.g. `'2004-moove-v3'`) in `public/sw.js` to force all users to clear their old cache.
