/* ================================
 * firebase-messaging-sw.js
 * (FCM Service Worker for Web)
 * ================================ */

/**
 * IMPORTANT:
 * 1) File name exactly "firebase-messaging-sw.js" hona chahiye
 * 2) File project ke web root par rahe:  https://app.posttrr.com/firebase-messaging-sw.js
 * 3) Nginx/Apache me is path ko SPA rewrite se bypass karwana na bhoolein
 */

/* ---- Load Firebase (compat) in SW context ---- */
importScripts('https://www.gstatic.com/firebasejs/9.6.11/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.6.11/firebase-messaging-compat.js');

/* ---- Your Firebase config (FILL THESE) ---- */
const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyBA4kdEMnfBYdoTUa285Oiz8Dc7YlspmPg",
  authDomain:        "dalone-e2ca8.firebaseapp.com",
  projectId:         "dalone-e2ca8",
  storageBucket:     "dalone-e2ca8.firebasestorage.app",
  messagingSenderId: "472477682553",
  appId:             "1:472477682553:web:b720a5103dde1d2b323da8",
  measurementId:  "G-FYPYE83T9Q"  // optional
};

/* ---- Safe init (guard if already initialized) ---- */
try {
  if (firebase.apps?.length) {
    // already initialized
  } else {
    firebase.initializeApp(FIREBASE_CONFIG);
  }
} catch (e) {
  // ignore duplicate-initialization errors
}

/* ---- Messaging support check ---- */
let messaging = null;
try {
  // Some browsers (e.g., older Safari) may not support messaging in SW
  messaging = firebase.messaging?.();
} catch (err) {
  // no-op
}

/* =========================================================
 * Background message handler
 *  - Jab app foreground me nahi hai, FCM yahan land hota hai
 *  - payload structure aapke server se bheje gaye JSON par depend karta hai
 * ========================================================= */
if (messaging) {
  messaging.onBackgroundMessage((payload) => {
    // Common payload sources:
    // 1) payload.notification  (title, body, icon)
    // 2) payload.data           (custom keys like url, image, actions, etc.)

    const n = payload?.notification || {};
    const d = payload?.data || {};

    // Prefer notification fields; fallback to data
    const title = n.title || d.title || 'New Notification';
    const body  = n.body  || d.body  || '';
    const icon  = n.icon  || d.icon  || '/icons/icon-192.png'; // keep a valid icon in your app
    const badge = n.badge || d.badge || undefined;
    const image = n.image || d.image || undefined;

    // Deep link / click-through URL (customize as needed)
    const clickUrl = d.click_action || d.url || '/';

    const options = {
      body,
      icon,
      badge,
      image,
      data: { clickUrl },
      // Android-like vibration pattern (optional)
      // vibrate: [100, 50, 100],
      // Tag to group notifications (optional)
      // tag: d.tag || 'general',
      // Actions (optional)
      // actions: [{ action: 'open', title: 'Open' }]
    };

    self.registration.showNotification(title, options);
  });
}

/* =========================================================
 * Notification click handler
 *  - Notification par click pe existing tab focus ya new tab open
 * ========================================================= */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const url = event.notification?.data?.clickUrl || '/';

  event.waitUntil((async () => {
    const allClients = await clients.matchAll({ type: 'window', includeUncontrolled: true });

    // Try to focus an existing tab of the same origin
    for (const client of allClients) {
      try {
        const cUrl = new URL(client.url);
        if (cUrl.origin === self.location.origin) {
          // If already on same path, just focus
          // else, navigate then focus
          if (cUrl.pathname !== url && 'navigate' in client) {
            await client.navigate(url);
          }
          await client.focus();
          return;
        }
      } catch (_) {}
    }

    // If no existing tab, open a new one
    if (clients.openWindow) {
      await clients.openWindow(url);
    }
  })());
});

/* =========================================================
 * SW lifecycle niceties (optional)
 * ========================================================= */
self.addEventListener('install', (event) => {
  // Immediately activate the new SW after install
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Take control of uncontrolled pages
  event.waitUntil(self.clients.claim());
});

/* =========================================================
 * Fallback (if you temporarily don't use FCM)
 *  - If you’re not sending FCM yet, keeping this file prevents 404s.
 * ========================================================= */
// Nothing else required.
