/**
 * Shared PWA Install Prompt Manager for Rajvee Cab
 * Defers browser's automatic mini-infobar on load so first-time visitors are never interrupted,
 * and triggers installation only when the user explicitly clicks an "Install / Download App" CTA.
 */

let deferredInstallEvent = null;
const listeners = new Set();

function notifyListeners() {
  listeners.forEach((cb) => {
    try {
      cb(deferredInstallEvent);
    } catch (_) {}
  });
}

export function initPwaInstallListener() {
  if (typeof window === 'undefined' || window.__rajveePwaBound) return () => {};
  window.__rajveePwaBound = true;

  const onBeforeInstall = (e) => {
    // Prevent unsolicited immediate install prompt on page load (Lighthouse & UX best practice)
    e.preventDefault();
    deferredInstallEvent = e;
    notifyListeners();
  };

  const onAppInstalled = () => {
    deferredInstallEvent = null;
    notifyListeners();
  };

  window.addEventListener('beforeinstallprompt', onBeforeInstall);
  window.addEventListener('appinstalled', onAppInstalled);

  return () => {
    window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    window.removeEventListener('appinstalled', onAppInstalled);
    window.__rajveePwaBound = false;
  };
}

export function subscribePwaInstallState(cb) {
  listeners.add(cb);
  cb(deferredInstallEvent);
  return () => listeners.delete(cb);
}

export async function triggerPwaInstall() {
  if (deferredInstallEvent && typeof deferredInstallEvent.prompt === 'function') {
    try {
      deferredInstallEvent.prompt();
      const choice = await deferredInstallEvent.userChoice;
      deferredInstallEvent = null;
      notifyListeners();
      return choice && choice.outcome === 'accepted' ? 'accepted' : 'dismissed';
    } catch (_) {
      return 'instructions';
    }
  }
  return 'instructions';
}

export function isAppleTouchDevice() {
  if (typeof navigator === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}
