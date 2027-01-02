export type AdConsentState = 'accepted' | 'declined' | null;
export type AdProvider = 'adsterra' | 'adsense';

const CONSENT_STORAGE_KEY = 'pokedia_ad_consent_v1';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const DEFAULT_ADSENSE_CLIENT_ID = 'ca-pub-4905679424988536';

export function getActiveAdProvider(): AdProvider {
  const raw = (import.meta.env.VITE_AD_PROVIDER ?? 'adsterra').trim().toLowerCase();
  return raw === 'adsense' ? 'adsense' : 'adsterra';
}

export function getAdConfig(): {
  clientId: string;
  footerSlot: string;
  resultSlot: string;
  isConfigured: boolean;
} {
  const clientId = (import.meta.env.VITE_ADSENSE_CLIENT_ID || DEFAULT_ADSENSE_CLIENT_ID).trim();
  const footerSlot = (import.meta.env.VITE_ADSENSE_SLOT_FOOTER ?? '').trim();
  const resultSlot = (import.meta.env.VITE_ADSENSE_SLOT_RESULT ?? '').trim();
  const isConfigured = /^ca-pub-\d{10,}$/.test(clientId);

  return {
    clientId,
    footerSlot,
    resultSlot,
    isConfigured,
  };
}

export const ADSTERRA_CONFIG = {
  nativeContainerId: 'container-cb152666bbf6017932910b7b9e103376',
  nativeScriptSrc: 'https://bauval.org/21/cb152666bbf6017932910b7b9e103376',
  banner728Key: '96f2e461e2c1daeae531901d9c338048',
  banner728ScriptSrc: 'https://bauval.org/22/96f2e461e2c1daeae531901d9c338048',
  banner728Width: 728,
  banner728Height: 90,
  sidebarWidth: 160,
  sidebarHeight: 600,
  sidebarLeftKey: (
    import.meta.env.VITE_ADSTERRA_SIDEBAR_LEFT_KEY || '2fd3a47e7f22e52f91ea9f102f2dae67'
  ).trim(),
  sidebarLeftScriptSrc: (
    import.meta.env.VITE_ADSTERRA_SIDEBAR_LEFT_SRC ||
    'https://bauval.org/22/2fd3a47e7f22e52f91ea9f102f2dae67'
  ).trim(),
  sidebarRightKey: (
    import.meta.env.VITE_ADSTERRA_SIDEBAR_RIGHT_KEY || '2fd3a47e7f22e52f91ea9f102f2dae67'
  ).trim(),
  sidebarRightScriptSrc: (
    import.meta.env.VITE_ADSTERRA_SIDEBAR_RIGHT_SRC ||
    'https://bauval.org/22/2fd3a47e7f22e52f91ea9f102f2dae67'
  ).trim(),
} as const;

export function loadAdConsent(): AdConsentState {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

export function saveAdConsent(state: Exclude<AdConsentState, null>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
  } catch {
    // Ignorar errores de almacenamiento local
  }
}

let scriptPromise: Promise<boolean> | null = null;

export function loadAdSenseScript(clientId: string): Promise<boolean> {
  if (typeof window === 'undefined' || !clientId) return Promise.resolve(false);
  if (scriptPromise) return scriptPromise;

  const existing = document.querySelector<HTMLScriptElement>(
    'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
  );
  if (existing) {
    return Promise.resolve(true);
  }

  scriptPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      clientId
    )}`;
    script.dataset.pokediaAdsense = 'true';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });

  return scriptPromise;
}
