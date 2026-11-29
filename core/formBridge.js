/* ==========================================================================
   FORM BRIDGE (Phase 15.2 · OMEGA v3.6)
   Connects public forms (Ley 21.020 Alert, Foster, Adoption, CSR) to a real
   endpoint (Formspree or Google Apps Script Web App) with automatic offline
   fallback to localStorage so demos never fail without Wi-Fi.
   ========================================================================== */

export const FORM_BRIDGE_CONFIG = {
  // Paste your Formspree URL (e.g. 'https://formspree.io/f/xxxxxxx')
  // OR your Google Apps Script Web App URL ('https://script.google.com/macros/s/.../exec')
  endpointUrl: 'https://script.google.com/macros/s/AKfycbycf5DnDmMNSIfhaO_9y7XUbnWhCNXPp2xeJOttCMy4j7K4r0oc9jGyuNHEu-P4vuxe/exec',
  timeoutMs: 6500
};

const QUEUE_KEY = 'fgc_omega_offline_form_queue';

function enqueueOffline(entry) {
  try {
    const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
    q.unshift({ ...entry, queuedAt: new Date().toISOString() });
    localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(0, 50)));
  } catch {}
}

export async function submitToFormBridge(formType, payload) {
  const url = (FORM_BRIDGE_CONFIG.endpointUrl || '').trim();
  const body = {
    formType,
    source: 'fundacion-galgos-omega-v3.6',
    submittedAt: new Date().toISOString(),
    ...payload
  };

  if (!url) {
    return { delivered: false, mode: 'local-demo' };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    enqueueOffline(body);
    return { delivered: false, mode: 'offline-queued' };
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), FORM_BRIDGE_CONFIG.timeoutMs) : null;

  try {
    const isAppsScript = url.includes('script.google.com');
    const res = await fetch(url, {
      method: 'POST',
      mode: isAppsScript ? 'no-cors' : 'cors',
      headers: isAppsScript
        ? { 'Content-Type': 'text/plain;charset=utf-8' }
        : { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller ? controller.signal : undefined
    });
    if (timer) clearTimeout(timer);
    if (isAppsScript || res.ok) {
      return { delivered: true, mode: isAppsScript ? 'apps-script' : 'formspree' };
    }
    enqueueOffline(body);
    return { delivered: false, mode: 'http-fallback', status: res.status };
  } catch {
    if (timer) clearTimeout(timer);
    enqueueOffline(body);
    return { delivered: false, mode: 'network-fallback' };
  }
}
