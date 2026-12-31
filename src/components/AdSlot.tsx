import { useEffect, useRef } from 'react';
import { AdConsentState, getAdConfig, loadAdSenseScript } from '../utils/ads';
import { useI18n } from '../i18n/I18nContext';

interface AdSlotProps {
  variant: 'footer' | 'result';
  consent: AdConsentState;
  className?: string;
}

export function AdSlot({ variant, consent, className = '' }: AdSlotProps) {
  const { t } = useI18n();
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const config = getAdConfig();
  const slotId = variant === 'footer' ? config.footerSlot : config.resultSlot;
  const canRenderLive = config.isConfigured && Boolean(slotId) && consent === 'accepted';

  useEffect(() => {
    if (!canRenderLive || pushedRef.current) return;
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
  }, [canRenderLive, config.clientId]);

  if (consent === 'declined') {
    return null;
  }

  const heightClass = variant === 'footer' ? 'min-h-[90px]' : 'min-h-[100px]';
  const envName =
    variant === 'footer' ? 'VITE_ADSENSE_SLOT_FOOTER' : 'VITE_ADSENSE_SLOT_RESULT';

  return (
    <aside aria-label={t.ads.label} className={`w-full ${className}`}>
      <div className="flex items-center justify-between px-1 mb-1 text-[10px] font-mono font-semibold text-[var(--ink-subtle)]">
        <span>{t.ads.label}</span>
        {!config.isConfigured && <span>{t.ads.pending}</span>}
      </div>

      <div
        className={`w-full ${heightClass} rounded-md border-2 border-dashed border-[var(--border-dashed)] bg-[var(--bg-ad)] flex items-center justify-center overflow-hidden px-4 py-3`}
      >
        {canRenderLive ? (
          <ins
            ref={insRef}
            className="adsbygoogle block w-full"
            style={{ display: 'block' }}
            data-ad-client={config.clientId}
            data-ad-slot={slotId}
            data-ad-format={variant === 'footer' ? 'horizontal' : 'auto'}
            data-full-width-responsive="true"
          />
        ) : (
          <div className="text-center">
            <p className="text-xs font-mono font-bold text-[var(--ink-muted)]">
              {variant === 'footer' ? t.ads.footerSlot : t.ads.resultSlot}
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--ink-subtle)]">
              {config.isConfigured
                ? consent === 'accepted'
                  ? t.ads.missingSlot(envName, config.clientId)
                  : t.ads.needsConsent
                : t.ads.needsClient}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
