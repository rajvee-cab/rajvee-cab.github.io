'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Smartphone,
  Download,
  ShieldCheck,
  CheckCircle2,
  X,
  Phone,
  MapPin,
  Navigation,
  MessageCircle,
  Zap,
  Send,
} from 'lucide-react';
import {
  initPwaInstallListener,
  subscribePwaInstallState,
  triggerPwaInstall,
  isAppleTouchDevice,
} from '@/utils/pwaInstall';
import { isPwaStandalone, trackEvent, trackLeadSubmission } from '@/utils/analytics';
import { recordLeadToGoogleSheet } from '@/utils/leads';
import { formatWhatsAppBooking } from '@/utils/whatsapp';
import { getCachedUserGeo, requestUserGeo } from '@/utils/geo';

const POPUP_DISMISS_STORAGE_KEY = 'rajvee_app_popup_dismissed_at';
const POPUP_DELAY_MS = 90000; // 1.5 minutes (between 1–2 min; safe for Google PageSpeed & Lighthouse)
const POPUP_COOLDOWN_MS = 24 * 60 * 60 * 1000;

function useAppInstall(sourceTag) {
  const [canNativeInstall, setCanNativeInstall] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [guideMode, setGuideMode] = useState(''); // '' | 'ios' | 'browser'

  useEffect(() => {
    initPwaInstallListener();
    if (isPwaStandalone()) {
      setInstalled(true);
    }
    return subscribePwaInstallState((ev) => {
      setCanNativeInstall(Boolean(ev));
      if (isPwaStandalone()) setInstalled(true);
    });
  }, []);

  const handleInstallClick = async () => {
    trackEvent('pwa_install_cta_click', {
      event_category: 'PWA',
      event_label: sourceTag,
    });
    const outcome = await triggerPwaInstall();
    if (outcome === 'accepted') {
      setInstalled(true);
      setGuideMode('');
      return;
    }
    if (outcome === 'instructions') {
      setGuideMode(isAppleTouchDevice() ? 'ios' : 'browser');
    }
  };

  return {
    canNativeInstall,
    installed,
    guideMode,
    closeGuide: () => setGuideMode(''),
    handleInstallClick,
  };
}

function InstallGuideModal({ guideMode, onClose }) {
  if (!guideMode) return null;
  const isIos = guideMode === 'ios';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add Rajvee Cab App to Home Screen"
      className="fixed inset-0 z-[80] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 space-y-4 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 m-0">Install Rajvee Cab App</h3>
              <p className="text-[11px] text-emerald-700 font-bold m-0">100% Safe • Zero APK • &lt; 1 MB</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ol className="space-y-2.5 text-xs text-slate-700 font-medium pl-4 list-decimal m-0">
          {isIos ? (
            <>
              <li>
                Tap the <strong className="text-slate-900">Share</strong> icon at the bottom of Safari.
              </li>
              <li>
                Scroll slightly and tap <strong className="text-slate-900">&ldquo;Add to Home Screen&rdquo;</strong>.
              </li>
              <li>
                Tap <strong className="text-slate-900">Add</strong> — Rajvee Cab icon appears with zero extra permissions.
              </li>
            </>
          ) : (
            <>
              <li>
                Tap the browser <strong className="text-slate-900">Menu (⋮)</strong> or install icon in the address bar.
              </li>
              <li>
                Select <strong className="text-slate-900">&ldquo;Add to Home screen&rdquo;</strong> or{' '}
                <strong className="text-slate-900">&ldquo;Install app&rdquo;</strong>.
              </li>
              <li>Launch anytime in 1 tap — no storage heavy APK or Play Store login required.</li>
            </>
          )}
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer transition"
        >
          Got It
        </button>
      </div>
    </div>
  );
}

/**
 * Bottom App Download Section (Static & Lighthouse-safe with lazy-loaded WebP)
 */
export function AppDownloadSection() {
  const { installed, guideMode, closeGuide, handleInstallClick } = useAppInstall('bottom_section');
  const openQuickModal = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('rajvee-open-app-popup'));
    }
  };

  return (
    <>
      <section
        id="download-app"
        className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-slate-950 rounded-3xl border border-amber-500/30 shadow-2xl p-6 sm:p-10 lg:p-12 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_85%_50%,rgba(245,158,11,0.14),rgba(15,23,42,0))] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Left Copy & Trust Details */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                  <span>Official Rajvee Cab Web App • Safe &amp; Lightweight</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight m-0">
                  Book Gujarat Cabs in 1 Tap with the{' '}
                  <span className="text-amber-400">Rajvee Cab App</span>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl m-0">
                  Install our verified lightweight web app directly from your browser in 2 seconds — no risky third-party APK files, no unwanted phone permissions, and under 1 MB storage.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200 font-semibold pt-1 m-0 list-none p-0">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Zero unwanted permissions required</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Instant fare quote &amp; driver details</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Works smoothly on Android &amp; iPhone</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>24x7 Airport &amp; Outstation support</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    aria-label="Download or Install Rajvee Cab Mobile App"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition cursor-pointer min-h-[48px]"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{installed ? 'App Ready / View Guide' : 'Download Official App'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={openQuickModal}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition cursor-pointer min-h-[48px]"
                  >
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Quick Booking Form</span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 m-0">
                  Verified HTTPS Progressive Web App (rajveecab.in) &bull; Uninstall anytime with 1 tap.
                </p>
              </div>

              {/* Right Mockup Graphic (Optimized 560x630 WebP, lazy loaded, zero CLS) */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative w-56 sm:w-64 lg:w-72 mx-auto">
                  <Image
                    src="/frontend/imgs/rajvee-mobile-app.webp"
                    alt="Rajvee Cab Mobile App — Instant Cab Booking across Rajkot, Ahmedabad and Gujarat"
                    width={560}
                    height={630}
                    loading="lazy"
                    fetchPriority="low"
                    sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                    className="w-full h-auto drop-shadow-[0_18px_32px_rgba(245,158,11,0.22)] select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InstallGuideModal guideMode={guideMode} onClose={closeGuide} />
    </>
  );
}

/**
 * Delayed Trust-First App Download + Quick Booking Pop-up
 * Appears only after 1.5 minutes (90s) so initial Lighthouse audit & first impression have 0 popups.
 */
export function AppDownloadPopup({ forceOpen = false, onCloseForce }) {
  const [isOpen, setIsOpen] = useState(false);
  const [pickup, setPickup] = useState('Rajkot');
  const [drop, setDrop] = useState('Ahmedabad');
  const [phone, setPhone] = useState('');
  const [gpsNotice, setGpsNotice] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { installed, guideMode, closeGuide, handleInstallClick } = useAppInstall('delayed_popup');

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      return undefined;
    }
    if (typeof window === 'undefined') return undefined;

    try {
      const savedPhone = window.localStorage.getItem('rajvee_user_phone');
      if (savedPhone) setPhone(savedPhone);
    } catch (_) {}

    const params = new URLSearchParams(window.location.search);
    if (params.get('show_app_popup') === '1') {
      setIsOpen(true);
      return undefined;
    }

    const handleManualOpen = () => setIsOpen(true);
    window.addEventListener('rajvee-open-app-popup', handleManualOpen);

    if (isPwaStandalone()) {
      return () => window.removeEventListener('rajvee-open-app-popup', handleManualOpen);
    }

    let timer = null;
    try {
      const rawDismiss = window.localStorage.getItem(POPUP_DISMISS_STORAGE_KEY);
      if (rawDismiss && Date.now() - Number(rawDismiss) < POPUP_COOLDOWN_MS) {
        return () => window.removeEventListener('rajvee-open-app-popup', handleManualOpen);
      }
    } catch (_) {}

    timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => {
      window.removeEventListener('rajvee-open-app-popup', handleManualOpen);
      if (timer) window.clearTimeout(timer);
    };
  }, [forceOpen]);

  useEffect(() => {
    const existing = getCachedUserGeo();
    if (existing && existing.locationLabel) {
      setGpsNotice(`📍 ${existing.locationLabel}`);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      window.localStorage.setItem(POPUP_DISMISS_STORAGE_KEY, String(Date.now()));
    } catch (_) {}
    if (onCloseForce) onCloseForce();
  };

  const handleOptionalGps = async () => {
    setGpsNotice('Detecting city...');
    const res = await requestUserGeo({ force: true, resolveCity: true });
    if (res && res.locationLabel) {
      setGpsNotice(`📍 ${res.locationLabel}`);
      if (!pickup || pickup === 'Rajkot') {
        const cityOnly = res.locationLabel.split(',')[0].trim();
        if (cityOnly) setPickup(cityOnly);
      }
    } else if (res && res.lat) {
      setGpsNotice('📍 GPS Ready');
    } else {
      setGpsNotice('Location optional — enter city manually');
    }
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
    if (cleanPhone) {
      try {
        window.localStorage.setItem('rajvee_user_phone', cleanPhone);
      } catch (_) {}
    }

    recordLeadToGoogleSheet({
      leadSource: 'Form',
      tripType: 'App Popup Inquiry',
      carType: 'Swift Dzire (Sedan 4+1)',
      pickup: pickup || 'Rajkot',
      drop: drop || 'Ahmedabad',
      date: 'Immediate / Today',
      contactNo: cleanPhone || 'WhatsApp Lead',
      notes: 'Via Official App & Callback Popup',
      pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    });

    trackLeadSubmission({
      tripType: 'App Popup Inquiry',
      carType: 'Swift Dzire',
      pickup: pickup || 'Rajkot',
      drop: drop || 'Ahmedabad',
    });

    setSubmitted(true);
    try {
      window.localStorage.setItem(POPUP_DISMISS_STORAGE_KEY, String(Date.now()));
    } catch (_) {}
  };

  if (!isOpen) {
    return <InstallGuideModal guideMode={guideMode} onClose={closeGuide} />;
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Rajvee Cab Official App & Quick Booking"
        className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <div
          className="w-full max-w-md bg-slate-950 text-white border-2 border-amber-400/75 rounded-3xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="px-5 pt-4 pb-3 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Image
                src="/frontend/imgs/rajvee-mobile-app.webp"
                alt="Rajvee Cab Official App"
                width={560}
                height={630}
                loading="lazy"
                className="w-11 h-12 object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="w-3 h-3 shrink-0" />
                  <span>Verified Web App • No APK</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-white m-0 leading-snug">
                  Rajvee Cab App &amp; Quick Quote
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close app download popup"
              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Step 1: Safe App Install Button */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
              <p className="text-[11.5px] text-slate-300 leading-relaxed m-0">
                Install our official lightweight app (&lt; 1 MB) for 1-tap cab rates —{' '}
                <span className="text-amber-300 font-semibold">zero unwanted device permissions</span>.
              </p>
              <button
                type="button"
                onClick={handleInstallClick}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow cursor-pointer transition min-h-[44px]"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{installed ? 'Official App Installed' : 'Download / Install Official App'}</span>
              </button>
            </div>

            {/* Step 2: Quick Booking Form inside Popup */}
            {submitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-4 text-center space-y-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                <p className="text-xs font-extrabold text-white m-0">
                  Inquiry Received! Rajvee Cab dispatch will call/WhatsApp you shortly.
                </p>
                <a
                  href={formatWhatsAppBooking({
                    pickup: pickup || 'Rajkot',
                    drop: drop || 'Ahmedabad',
                    phone,
                    tripType: 'App Popup Inquiry',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Quote</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Or Request Quick Callback
                  </span>
                  <button
                    type="button"
                    onClick={handleOptionalGps}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>{gpsNotice || 'Use GPS (Optional)'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="Pickup city"
                      required
                      aria-label="Pickup city"
                      className="w-full pl-8 pr-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 absolute left-2.5 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={drop}
                      onChange={(e) => setDrop(e.target.value)}
                      placeholder="Drop city"
                      required
                      aria-label="Drop city"
                      className="w-full pl-8 pr-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Phone className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-3 pointer-events-none" />
                    <input
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      required
                      aria-label="Mobile number"
                      className="w-full pl-8 pr-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shrink-0 min-h-[38px]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Get Fare</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <InstallGuideModal guideMode={guideMode} onClose={closeGuide} />
    </>
  );
}
