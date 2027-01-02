'use client';
import { useEffect } from 'react';
import { recordLeadToGoogleSheet } from '@/utils/leads';
import { trackWhatsAppClick, trackCallClick, trackPwaInstalled, trackPwaAppOpen } from '@/utils/analytics';
import { syncDynamicSiteSettings } from '@/utils/siteRuntime';
import { initGeoCaptureOnInteraction } from '@/utils/geo';
import { initPwaInstallListener } from '@/utils/pwaInstall';

/**
 * Global Lead, Click & Dynamic Settings Tracker for Rajvee Cab
 * Syncs dynamic phone/WhatsApp settings from Hostinger /api/settings.php (or local preview),
 * captures 100% of Phone Calls & WhatsApp clicks across the entire site,
 * and records each lead into GA4, Hostinger MySQL Backend, and Google Sheets!
 */
export default function GlobalWhatsAppTracker() {
  useEffect(() => {
    // Sync dynamic phone/WhatsApp/email overrides cleanly in background
    syncDynamicSiteSettings();
    trackPwaAppOpen();
    const cleanupGeo = initGeoCaptureOnInteraction();
    const cleanupPwa = initPwaInstallListener();

    const handleAppInstalled = () => {
      trackPwaInstalled();
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    const handleDocumentClick = (e) => {
      // Find closest anchor tag clicked
      const anchor = e.target && e.target.closest ? e.target.closest('a') : null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const btnLabel = (anchor.innerText || anchor.getAttribute('aria-label') || '').trim();
      const pageTitle = typeof document !== 'undefined' ? document.title.split('|')[0].trim() : '';

      // 1. Match Phone Call links (tel:...)
      if (href.startsWith('tel:')) {
        try {
          const source = btnLabel ? `${btnLabel} (${pageTitle || window.location.pathname})` : (pageTitle || 'Phone Button');
          trackCallClick(source);
          recordLeadToGoogleSheet({
            leadSource: 'Call',
            tripType: `Call Click (${btnLabel ? btnLabel.slice(0, 30) : 'Phone'})`,
            pickup: pageTitle || window.location.pathname || 'Rajkot',
            drop: 'Direct Phone Call',
            carType: 'Phone Inquiry',
            contactNo: 'Direct Call Click',
            pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          });
        } catch (_) {}
        return;
      }

      // 2. Match WhatsApp links
      if (href.includes('wa.me') || href.includes('whatsapp.com')) {
        try {
          let text = '';
          try {
            const urlObj = new URL(href, window.location.href);
            const rawText = urlObj.searchParams.get('text') || '';
            text = decodeURIComponent(rawText);
          } catch (_) {
            text = href;
          }

          let tripType = 'WhatsApp Click';
          let pickup = 'Rajkot / Gujarat';
          let drop = 'Gujarat Outstation';
          let carType = 'Swift Dzire (Sedan)';
          const date = 'Immediate / Today';

          const pickupMatch = text.match(/Pickup:\*?\s*([^\n\r]+)/i);
          const dropMatch = text.match(/(?:Destination|Drop):\*?\s*([^\n\r]+)/i);
          const routeMatch = text.match(/Route:\*?\s*([^\n\r➔\->]+)(?:➔|->)\s*([^\n\r]+)/i);
          const vehicleMatch = text.match(/Vehicle:\*?\s*([^\n\r]+)/i);
          const locationMatch = text.match(/Location:\*?\s*([^\n\r]+)/i);
          const purposeMatch = text.match(/inquire about ([^\n\r.]+)/i);
          const fareMatch = text.match(/(?:Tariff|Fare):\*?\s*([^\n\r]+)/i);

          if (routeMatch) {
            pickup = routeMatch[1].trim();
            drop = routeMatch[2].trim();
            tripType = 'Route Inquiry';
          } else {
            if (pickupMatch) pickup = pickupMatch[1].trim();
            if (dropMatch) drop = dropMatch[1].trim();
          }

          if (vehicleMatch) {
            carType = vehicleMatch[1].trim();
          } else if (fareMatch) {
            carType = fareMatch[1].trim();
          }

          if (locationMatch) {
            pickup = locationMatch[1].trim();
            drop = 'Outstation / Local';
            tripType = 'City Inquiry';
          }

          if (purposeMatch) {
            tripType = `WhatsApp: ${purposeMatch[1].trim()}`;
          }

          if (btnLabel && tripType === 'WhatsApp Click') {
            tripType = `WhatsApp (${btnLabel.replace(/\s+/g, ' ').slice(0, 30)})`;
          }

          // If on a specific route or city page, use page context for fallback
          if (typeof document !== 'undefined' && pageTitle && pickup === 'Rajkot / Gujarat') {
            pickup = pageTitle;
          }

          // 1. Record lead to Hostinger Backend & Google Sheets
          recordLeadToGoogleSheet({
            leadSource: 'WhatsApp',
            tripType,
            pickup,
            drop,
            carType,
            date,
            pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          });

          // 2. Track event in Google Analytics 4
          trackWhatsAppClick(btnLabel || tripType);
        } catch (_) {}
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      cleanupGeo();
      cleanupPwa();
      window.removeEventListener('appinstalled', handleAppInstalled);
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, []);

  return null;
}
