import { SITE_CONFIG, normalizePhoneVariants } from '@/config/site';

export const LOCAL_SETTINGS_STORAGE_KEY = 'rajvee_local_admin_settings';
export const LOCAL_LEADS_STORAGE_KEY = 'rajvee_local_leads';
export const LOCAL_DRIVERS_STORAGE_KEY = 'rajvee_local_drivers';

let cachedRuntimeSettings = null;

/**
 * Returns the currently active contact settings.
 * Always returns static SITE_CONFIG during SSR and initial React hydration
 * so props never mismatch; runtime overrides apply post-hydration via syncDynamicSiteSettings().
 */
export function getActiveSiteSettings() {
  if (cachedRuntimeSettings) return cachedRuntimeSettings;

  return {
    ...SITE_CONFIG,
    dispatchStatus: '24x7 Active',
  };
}

/**
 * Fetches dynamic settings from Hostinger PHP API (/api/settings.php) or local preview store,
 * and updates DOM tel: links, WhatsApp links, and visible default phone numbers cleanly.
 */
export async function syncDynamicSiteSettings() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  let nextRaw = null;

  try {
    const localRaw = window.localStorage.getItem(LOCAL_SETTINGS_STORAGE_KEY);
    if (localRaw) {
      const parsed = JSON.parse(localRaw);
      // Auto-purge stale unflagged seeded defaults from earlier sessions
      if (parsed && !parsed.customOverride && (parsed.whatsappNumber === '919737872972' || parsed.domain === 'https://rajvee-cab.github.io')) {
        window.localStorage.removeItem(LOCAL_SETTINGS_STORAGE_KEY);
      } else {
        nextRaw = parsed;
      }
    }
  } catch (_) {}

  // Try live Hostinger PHP backend if hosted on HTTP(S) (skip Next.js local dev port 3000)
  if (window.location.protocol.startsWith('http') && window.location.port !== '3000') {
    try {
      const res = await fetch(`${SITE_CONFIG.backendApiBase}/settings.php`, {
        method: 'GET',
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && json.settings) {
          nextRaw = json.settings;
        }
      }
    } catch (_) {
      // Silently fall back to localStorage or static SITE_CONFIG defaults
    }
  }

  if (!nextRaw) return getActiveSiteSettings();

  const variants = normalizePhoneVariants(nextRaw.callPhone, nextRaw.whatsappNumber);
  cachedRuntimeSettings = {
    ...SITE_CONFIG,
    ...variants,
    email: nextRaw.email || SITE_CONFIG.email,
    dispatchStatus: nextRaw.dispatchStatus || '24x7 Active',
  };

  applyDynamicSettingsToDom(cachedRuntimeSettings);
  return cachedRuntimeSettings;
}

/**
 * Updates static HTML tel:, wa.me, mailto:, and visible phone text nodes to match dynamic settings.
 */
export function applyDynamicSettingsToDom(settings) {
  if (typeof document === 'undefined' || !settings) return;

  const defaultShort = SITE_CONFIG.phoneShort;
  const defaultDisplay = SITE_CONFIG.phoneDisplay;
  const defaultDigits = SITE_CONFIG.whatsappDigits;

  const phoneChanged =
    settings.phoneE164 !== SITE_CONFIG.phoneE164 ||
    settings.phoneDisplay !== defaultDisplay;
  const whatsappChanged = settings.whatsappDigits !== defaultDigits;
  const emailChanged = Boolean(settings.email && settings.email !== SITE_CONFIG.email);

  if (!phoneChanged && !whatsappChanged && !emailChanged) return;

  // 1. Update tel: links & visible phone labels safely without destroying React DOM nodes
  if (phoneChanged) {
    document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
      el.setAttribute('href', `tel:${settings.phoneE164}`);
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let textNode;
      while ((textNode = walker.nextNode())) {
        const val = textNode.nodeValue;
        if (!val) continue;
        if (val.includes(defaultDisplay)) {
          textNode.nodeValue = val.split(defaultDisplay).join(settings.phoneDisplay);
        } else if (val.includes(defaultShort)) {
          textNode.nodeValue = val.split(defaultShort).join(settings.phoneShort);
        }
      }
      const aria = el.getAttribute('aria-label');
      if (aria && aria.includes(defaultDisplay)) {
        el.setAttribute('aria-label', aria.split(defaultDisplay).join(settings.phoneDisplay));
      } else if (aria && aria.includes(defaultShort)) {
        el.setAttribute('aria-label', aria.split(defaultShort).join(settings.phoneShort));
      }
    });
  }

  // 2. Update WhatsApp links (wa.me/...)
  document.querySelectorAll('a[href*="wa.me/"]').forEach((el) => {
    const href = el.getAttribute('href') || '';
    if (href.includes(`wa.me/${defaultDigits}`)) {
      el.setAttribute(
        'href',
        href.split(`wa.me/${defaultDigits}`).join(`wa.me/${settings.whatsappDigits}`)
      );
    }
  });

  // 3. Update mailto: links if email changed
  if (settings.email && settings.email !== SITE_CONFIG.email) {
    document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
      el.setAttribute('href', `mailto:${settings.email}`);
      if (el.textContent && el.textContent.includes(SITE_CONFIG.email)) {
        el.textContent = el.textContent.split(SITE_CONFIG.email).join(settings.email);
      }
    });
  }

  // 4. Update any remaining visible text nodes containing the static phone number
  if (settings.phoneDisplay !== defaultDisplay) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const val = node.nodeValue;
      if (!val) continue;
      if (val.includes(defaultDisplay)) {
        node.nodeValue = val.split(defaultDisplay).join(settings.phoneDisplay);
      } else if (val.includes(defaultShort)) {
        node.nodeValue = val.split(defaultShort).join(settings.phoneShort);
      }
    }
  }
}
