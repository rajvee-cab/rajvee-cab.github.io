/**
 * Guaranteed Lead Capture for Rajvee Cab
 * 1. Sends to Hostinger MySQL/PHP Backend (/api/leads.php)
 * 2. Preserves backup recording to Google Sheets (Apps Script)
 * 3. Stores local preview record in localStorage when testing on localhost/file
 * Uses navigator.sendBeacon with fetch keepalive fallback
 */

import { SITE_CONFIG } from '@/config/site';
import { LOCAL_LEADS_STORAGE_KEY } from '@/utils/siteRuntime';
import { isPwaStandalone } from '@/utils/analytics';
import { getCachedUserGeo } from '@/utils/geo';

function sendToEndpoint(url, jsonBody, isSameOriginJson = false) {
  if (!url) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const mime = isSameOriginJson ? 'application/json;charset=UTF-8' : 'text/plain;charset=UTF-8';
      const blob = new Blob([jsonBody], { type: mime });
      const sent = navigator.sendBeacon(url, blob);
      if (sent) return;
    }

    if (typeof fetch === 'function') {
      fetch(url, {
        method: 'POST',
        mode: isSameOriginJson ? 'cors' : 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': isSameOriginJson ? 'application/json;charset=UTF-8' : 'text/plain;charset=UTF-8' },
        body: jsonBody,
      }).catch(() => {});
    }
  } catch (_) {}
}

function saveLocalPreviewLead(enrichedPayload) {
  if (typeof window === 'undefined') return;
  try {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || window.location.protocol === 'file:') {
      const raw = window.localStorage.getItem(LOCAL_LEADS_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (enrichedPayload.chatSessionId) {
        const idx = list.findIndex((item) => item && item.chatSessionId === enrichedPayload.chatSessionId && !item.deleted_at);
        if (idx !== -1) {
          const prev = list[idx];
          const hasNewPhone = enrichedPayload.contactNo && enrichedPayload.contactNo !== 'AI Chat Inquiry' && enrichedPayload.contactNo !== 'WhatsApp Lead';
          list[idx] = {
            ...prev,
            ...enrichedPayload,
            contactNo: hasNewPhone ? enrichedPayload.contactNo : (prev.contactNo || enrichedPayload.contactNo),
            notes: enrichedPayload.notes || prev.notes || '',
          };
          window.localStorage.setItem(LOCAL_LEADS_STORAGE_KEY, JSON.stringify(list.slice(0, 200)));
          return;
        }
      }
      list.unshift({
        id: Date.now(),
        status: 'New',
        quotedFare: '',
        driverName: '',
        notes: '',
        ...enrichedPayload,
      });
      window.localStorage.setItem(LOCAL_LEADS_STORAGE_KEY, JSON.stringify(list.slice(0, 200)));
    }
  } catch (_) {}
}

export function recordLeadToGoogleSheet(payload = {}) {
  try {
    const savedPhone =
      typeof window !== 'undefined'
        ? localStorage.getItem('rajvee_user_phone') || ''
        : '';

    const pageUrl =
      payload.pageUrl ||
      payload.pageLink ||
      (typeof window !== 'undefined' ? window.location.href : '');

    let utmSource = payload.utmSource || '';
    let referrer = '';
    if (typeof window !== 'undefined') {
      try {
        const sp = new URLSearchParams(window.location.search);
        utmSource = utmSource || sp.get('utm_source') || '';
        const rawRef = typeof document !== 'undefined' ? document.referrer || '' : '';
        if (rawRef && !rawRef.includes(window.location.host)) {
          referrer = rawRef;
        }
      } catch (_) {}
    }

    const geo = getCachedUserGeo();

    const enrichedPayload = {
      timestamp:
        payload.timestamp ||
        new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      leadSource: payload.leadSource || (payload.tripType?.startsWith('Call') ? 'Call' : payload.contactNo === 'WhatsApp Lead' ? 'WhatsApp' : 'Form'),
      tripType: payload.tripType || 'One Way',
      carType: payload.carType || 'Swift Dzire (Sedan 4+1)',
      pickup: payload.pickup || payload.from || 'Rajkot',
      drop: payload.drop || payload.to || 'Ahmedabad',
      date: payload.date || 'Immediate / Today',
      contactNo: payload.contactNo || payload.phone || savedPhone || 'WhatsApp Lead',
      notes: payload.notes || '',
      pageUrl: pageUrl,
      pageLink: pageUrl,
      utmSource: utmSource || (isPwaStandalone() ? 'pwa_app' : referrer.includes('google') ? 'google' : referrer ? referrer : 'direct'),
      userLat: payload.userLat || (geo && geo.lat) || '',
      userLng: payload.userLng || (geo && geo.lng) || '',
      userLocation: payload.userLocation || (geo && geo.locationLabel) || '',
      chatSessionId: payload.chatSessionId || '',
    };

    const data = JSON.stringify(enrichedPayload);

    // 1. Hostinger PHP/MySQL Backend API
    if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
      sendToEndpoint(`${SITE_CONFIG.backendApiBase}/leads.php`, data, true);
    }

    // 2. Existing Google Sheets Apps Script Backup
    sendToEndpoint(SITE_CONFIG.googleScriptUrl, data, false);

    // 3. Local Admin Preview Store (only on localhost / local file review)
    saveLocalPreviewLead(enrichedPayload);
  } catch (_) {}
}
