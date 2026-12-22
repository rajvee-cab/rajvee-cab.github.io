/**
 * Central Site Configuration for Rajvee Cab
 * -----------------------------------------
 * Single source of truth for domain, contact phone, WhatsApp, email,
 * address, API endpoints, and analytics ID across all 538+ static pages,
 * metadata, canonical URLs, JSON-LD schemas, sitemap, and components.
 *
 * When migrating to rajveecab.in or changing the primary static number,
 * update the values here (and run static sync for public/llms*.txt & CNAME).
 * Live phone/WhatsApp overrides can also be updated dynamically from /admin/.
 */

export const SITE_CONFIG = {
  brandName: 'Rajvee Cab',
  alternateName: 'Rajvee Travels',
  domain: 'https://rajveecab.in',
  phoneE164: '+918238383222',
  phoneDisplay: '+91 82383 83222',
  phoneShort: '82383 83222',
  whatsappDigits: '918238383222',
  email: 'rajveecab@gmail.com',
  address: {
    street: 'Greenland Chokdi',
    line: 'Greenland Chokdi, Rajkot - 360003',
    city: 'Rajkot',
    state: 'Gujarat',
    postalCode: '360003',
    country: 'IN',
  },
  googleScriptUrl:
    'https://script.google.com/macros/s/AKfycbwoaEXOm-0jOjo_4T_tcfg5slMBHE2XFTMOHLkPFBFe_n5BB2ZJnE99Qd7RmgIVIKiNMg/exec',
  backendApiBase: '/api',
  ga4MeasurementId: 'G-Q158Y8TLVZ',
  social: {
    facebook: 'https://www.facebook.com/rajveecab/',
    instagram: 'https://www.instagram.com/rajveecab/',
  },
};

/**
 * Formats an Indian 10-digit or 12-digit phone string cleanly into display variants.
 */
export function normalizePhoneVariants(rawPhone, rawWhatsapp) {
  const cleanDigits = String(rawPhone || SITE_CONFIG.whatsappDigits).replace(/\D/g, '');
  const tenDigits = cleanDigits.length >= 10 ? cleanDigits.slice(-10) : '8238383222';
  const e164Digits = cleanDigits.length === 10 ? `91${tenDigits}` : cleanDigits || SITE_CONFIG.whatsappDigits;

  const waClean = String(rawWhatsapp || e164Digits).replace(/\D/g, '');
  const waDigits = waClean.length === 10 ? `91${waClean}` : waClean || e164Digits;

  const shortFormatted = `${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
  return {
    phoneE164: `+${e164Digits}`,
    phoneDisplay: `+91 ${shortFormatted}`,
    phoneShort: shortFormatted,
    whatsappDigits: waDigits,
  };
}
