import { useEffect, useRef, useState } from 'react';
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

const NATIVE_BANNER_SRCDOC = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
        overflow: hidden;
      }
      #${ADSTERRA_CONFIG.nativeContainerId} {
        width: 100%;
        min-height: 100px;
      }
    </style>
  </head>
  <body>
    <div id="${ADSTERRA_CONFIG.nativeContainerId}"></div>
    <script async fetchpriority="high" data-cfasync="false" src="${ADSTERRA_CONFIG.nativeScriptSrc}"></script>
    <script>
      (function () {
        var lastHeight = 0;
        function reportHeight() {
          var root = document.getElementById('${ADSTERRA_CONFIG.nativeContainerId}');
          var h = Math.max(
            root ? root.scrollHeight : 0,
            document.body ? document.body.scrollHeight : 0
          );
          if (h > 0 && Math.abs(h - lastHeight) > 4) {
            lastHeight = h;
            window.parent.postMessage({ type: 'pokeday-native-ad-height', height: h }, '*');
          }
        }
        if (typeof ResizeObserver !== 'undefined') {
          var ro = new ResizeObserver(reportHeight);
          ro.observe(document.documentElement);
          if (document.body) ro.observe(document.body);
        }
        if (typeof MutationObserver !== 'undefined') {
          var mo = new MutationObserver(reportHeight);
          mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
        }
        window.addEventListener('load', reportHeight);
        setTimeout(reportHeight, 500);
        setTimeout(reportHeight, 1500);
      })();
    </script>
  </body>
</html>`;

function AdsterraNativeUnit() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [height, setHeight] = useState(120);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) return;
      const data = event.data;
      if (
        data &&
        typeof data === 'object' &&
        data.type === 'pokeday-native-ad-height' &&
        typeof data.height === 'number' &&
        Number.isFinite(data.height)
      ) {
        const clamped = Math.min(480, Math.max(100, Math.ceil(data.height)));
        setHeight(clamped);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      title="Advertisement"
      srcDoc={NATIVE_BANNER_SRCDOC}
      loading="eager"
      scrolling="no"
      frameBorder={0}
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      className="block w-full border-0 bg-transparent transition-[height] duration-150"
      style={{ height: `${height}px` }}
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
