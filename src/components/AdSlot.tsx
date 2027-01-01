import { useEffect, useRef } from 'react';
import {
  ADSTERRA_CONFIG,
  AdConsentState,
  getActiveAdProvider,
  getAdConfig,
  loadAdSenseScript,
} from '../utils/ads';
import { useI18n } from '../i18n/I18nContext';

interface AdSlotProps {
  variant: 'footer' | 'result';
  consent: AdConsentState;
  className?: string;
}

const BANNER_728_SRCDOC = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body style="margin:0;padding:0;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center;">
    <script>
      atOptions = {
        'key' : '${ADSTERRA_CONFIG.banner728Key}',
        'format' : 'iframe',
        'height' : ${ADSTERRA_CONFIG.banner728Height},
        'width' : ${ADSTERRA_CONFIG.banner728Width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${ADSTERRA_CONFIG.banner728ScriptSrc}"></script>
  </body>
</html>`;

function AdsterraNativeUnit() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Reset container and re-inject script so SPA navigation mounts cleanly
    el.innerHTML = '';
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-adsterra-native="${ADSTERRA_CONFIG.nativeContainerId}"]`
    );
    if (existing) {
      existing.remove();
    }

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-native', ADSTERRA_CONFIG.nativeContainerId);
    script.src = ADSTERRA_CONFIG.nativeScriptSrc;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id={ADSTERRA_CONFIG.nativeContainerId}
      className="w-full min-h-[100px]"
    />
  );
}

function AdsterraBanner728Unit() {
  return (
    <div className="w-full overflow-x-auto flex justify-center">
      <iframe
        title="Advertisement"
        srcDoc={BANNER_728_SRCDOC}
        width={ADSTERRA_CONFIG.banner728Width}
        height={ADSTERRA_CONFIG.banner728Height}
        loading="lazy"
        scrolling="no"
        frameBorder={0}
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="block shrink-0 border-0 bg-transparent"
      />
    </div>
  );
}

export function AdSlot({ variant, consent, className = '' }: AdSlotProps) {
  const { t } = useI18n();
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const config = getAdConfig();
  const slotId = variant === 'footer' ? config.footerSlot : config.resultSlot;
  const useAdSense =
    getActiveAdProvider() === 'adsense' && config.isConfigured && Boolean(slotId);
  const canRenderLive = useAdSense ? consent === 'accepted' : consent !== 'declined';

  useEffect(() => {
    if (!useAdSense || !canRenderLive || pushedRef.current) return;
    let cancelled = false;
    loadAdSenseScript(config.clientId).then((loaded) => {
      if (!loaded || cancelled || pushedRef.current || !insRef.current) return;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushedRef.current = true;
      } catch {
        // Ignore ad blocker or unavailable network errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, [useAdSense, canRenderLive, config.clientId]);

  if (consent === 'declined') {
    return null;
  }

  const heightClass = variant === 'footer' ? 'min-h-[90px]' : 'min-h-[100px]';

  return (
    <aside aria-label={t.ads.label} className={`w-full ${className}`}>
      <div className="flex items-center justify-between px-1 mb-1 text-[10px] font-mono font-semibold text-[var(--ink-subtle)]">
        <span>{t.ads.label}</span>
      </div>

      <div
        className={`w-full ${heightClass} rounded-md border-2 border-dashed border-[var(--border-dashed)] bg-[var(--bg-ad)] flex items-center justify-center overflow-hidden px-2 sm:px-4 py-2`}
      >
        {canRenderLive ? (
          useAdSense ? (
            <ins
              ref={insRef}
              className="adsbygoogle block w-full"
              style={{ display: 'block' }}
              data-ad-client={config.clientId}
              data-ad-slot={slotId}
              data-ad-format={variant === 'footer' ? 'horizontal' : 'auto'}
              data-full-width-responsive="true"
            />
          ) : variant === 'footer' ? (
            <AdsterraBanner728Unit />
          ) : (
            <AdsterraNativeUnit />
          )
        ) : (
          <div className="text-center py-1">
            <p className="text-xs font-mono font-bold text-[var(--ink-muted)]">
              {variant === 'footer' ? t.ads.footerSlot : t.ads.resultSlot}
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--ink-subtle)]">
              {t.ads.needsConsent}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
