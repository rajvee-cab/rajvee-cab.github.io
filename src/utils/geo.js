/**
 * Browser Geolocation Helper for Rajvee Cab
 * Prompts on user interaction (Lighthouse-safe) or refreshes silently if already granted,
 * caching coordinates in sessionStorage so Form, WhatsApp & Call leads carry user location.
 */

const GEO_STORAGE_KEY = 'rajvee_user_geo_v1';
const GEO_PROMPTED_KEY = 'rajvee_geo_prompted_v1';

let memoryGeo = null;
let inflightPromise = null;

export function getCachedUserGeo() {
  if (memoryGeo && memoryGeo.lat && memoryGeo.lng) {
    return memoryGeo;
  }
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(GEO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.lat && parsed.lng) {
        memoryGeo = parsed;
        return parsed;
      }
    }
  } catch (_) {}
  return null;
}

function saveCachedGeo(geo) {
  memoryGeo = geo;
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(GEO_STORAGE_KEY, JSON.stringify(geo));
  } catch (_) {}
}

export function requestUserGeo({ force = false, resolveCity = false } = {}) {
  if (typeof window === 'undefined' || typeof navigator === 'undefined' || !navigator.geolocation) {
    return Promise.resolve(null);
  }

  const cached = getCachedUserGeo();
  if (!force && cached && cached.lat && cached.lng) {
    return Promise.resolve(cached);
  }

  if (inflightPromise && !force) {
    return inflightPromise;
  }

  try {
    window.sessionStorage.setItem(GEO_PROMPTED_KEY, '1');
  } catch (_) {}

  inflightPromise = new Promise((resolve) => {
    try {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = Number(pos.coords.latitude).toFixed(5);
          const lng = Number(pos.coords.longitude).toFixed(5);
          let locationLabel = '';

          if (resolveCity) {
            try {
              const ctrl = new AbortController();
              const t = setTimeout(() => ctrl.abort(), 1800);
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=12&accept-language=en`,
                { signal: ctrl.signal }
              );
              clearTimeout(t);
              if (res.ok) {
                const json = await res.json();
                const addr = (json && json.address) || {};
                const city = addr.city || addr.town || addr.village || addr.suburb || addr.county || '';
                const state = addr.state || '';
                locationLabel = [city, state].filter(Boolean).join(', ');
              }
            } catch (_) {}
          }

          const geo = {
            lat,
            lng,
            locationLabel,
            status: 'granted',
            capturedAt: Date.now(),
          };
          saveCachedGeo(geo);
          inflightPromise = null;
          resolve(geo);
        },
        () => {
          inflightPromise = null;
          resolve(null);
        },
        {
          enableHighAccuracy: false,
          timeout: 6000,
          maximumAge: 300000,
        }
      );
    } catch (_) {
      inflightPromise = null;
      resolve(null);
    }
  });

  return inflightPromise;
}

export function initGeoCaptureOnInteraction() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined' || !navigator.geolocation) {
    return () => {};
  }

  if (getCachedUserGeo()) {
    return () => {};
  }

  try {
    if (navigator.permissions && typeof navigator.permissions.query === 'function') {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((perm) => {
          if (perm && perm.state === 'granted') {
            requestUserGeo({ force: false });
          }
        })
        .catch(() => {});
    }
  } catch (_) {}

  let prompted = false;
  try {
    prompted = window.sessionStorage.getItem(GEO_PROMPTED_KEY) === '1';
  } catch (_) {}
  if (prompted) {
    return () => {};
  }

  const triggerOnce = () => {
    cleanup();
    requestUserGeo({ force: false });
  };

  const cleanup = () => {
    document.removeEventListener('pointerdown', triggerOnce, true);
    document.removeEventListener('focusin', triggerOnce, true);
  };

  document.addEventListener('pointerdown', triggerOnce, { capture: true, passive: true });
  document.addEventListener('focusin', triggerOnce, { capture: true, passive: true });

  return cleanup;
}
