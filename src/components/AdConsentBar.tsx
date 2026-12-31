import { useI18n } from '../i18n/I18nContext';

interface AdConsentBarProps {
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export function AdConsentBar({ visible, onAccept, onDecline }: AdConsentBarProps) {
  const { t } = useI18n();

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.common.privacy}
      className="fixed bottom-0 inset-x-0 z-50 border-t-[3px] border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 shadow-[0_-4px_0_rgba(0,0,0,0.2)]"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
        <p className="text-[var(--ink-muted)] leading-snug">{t.ads.consentText}</p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDecline}
            className="retro-btn px-3 py-1.5 rounded-md bg-[var(--bg-card-alt)] text-[var(--ink)] font-bold whitespace-nowrap cursor-pointer"
          >
            {t.ads.essentialOnly}
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="retro-btn px-3 py-1.5 rounded-md bg-[#1a7f5a] text-[#fbf8ee] font-bold whitespace-nowrap cursor-pointer"
          >
            {t.ads.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
