/**
 * Google Analytics 4 (GA4) Event Tracking Helper for Rajvee Cab
 */

export function isPwaStandalone() {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(
      (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
    );
  } catch (_) {
    return false;
  }
}

export function trackPwaInstalled() {
  trackEvent('pwa_app_installed', {
    event_category: 'PWA',
    event_label: 'Rajvee Cab App Installed',
    app_mode: 'pwa_standalone',
  });
}

export function trackPwaAppOpen() {
  if (!isPwaStandalone()) return;
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (sessionStorage.getItem('rajvee_pwa_open_tracked')) return;
      sessionStorage.setItem('rajvee_pwa_open_tracked', '1');
    }
  } catch (_) {}
  trackEvent('pwa_app_open', {
    event_category: 'PWA',
    event_label: 'Opened from Installed App',
    app_mode: 'pwa_standalone',
  });
}

export function trackEvent(eventName, eventParams = {}) {
  try {
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, eventParams);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: eventName,
          ...eventParams,
        });
      }
    }
  } catch (_) {}
}

export function trackLeadSubmission(params = {}) {
  trackEvent('generate_lead', {
    event_category: 'Booking',
    event_label: `${params.pickup || ''} to ${params.drop || ''}`,
    trip_type: params.tripType || '',
    car_type: params.carType || '',
    pickup: params.pickup || '',
    drop: params.drop || '',
    app_mode: isPwaStandalone() ? 'pwa_standalone' : 'browser',
    currency: 'INR',
  });
}

export function trackCallClick(source = 'general') {
  const appMode = isPwaStandalone() ? 'pwa_standalone' : 'browser';
  trackEvent('click_to_call', {
    event_category: 'Contact',
    event_label: source,
    method: 'phone',
    app_mode: appMode,
  });
  trackEvent('phone_call_click', {
    event_category: 'Contact',
    event_label: source,
    app_mode: appMode,
  });
  trackEvent('generate_lead', {
    event_category: 'Lead',
    event_label: `Phone Call (${source})`,
    method: 'phone',
    app_mode: appMode,
  });
}

export function trackWhatsAppClick(source = 'general') {
  const appMode = isPwaStandalone() ? 'pwa_standalone' : 'browser';
  trackEvent('click_to_whatsapp', {
    event_category: 'Contact',
    event_label: source,
    method: 'whatsapp',
    app_mode: appMode,
  });
  trackEvent('whatsapp_click', {
    event_category: 'Contact',
    event_label: source,
    app_mode: appMode,
  });
  trackEvent('generate_lead', {
    event_category: 'Lead',
    event_label: `WhatsApp (${source})`,
    method: 'whatsapp',
    app_mode: appMode,
  });
}
