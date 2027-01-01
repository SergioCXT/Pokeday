import { useEffect } from 'react';
import { ArrowDown, ArrowUp, Check, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ open, onClose }: HowToPlayModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
      onClick={onClose}
    >
      <div
        className="retro-card w-full max-w-lg rounded-md overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#c82323] border-b-2 border-[var(--border)] px-5 py-4 flex items-center justify-between gap-4">
          <h2
            id="help-modal-title"
            className="text-base sm:text-lg font-bold text-[#fbf8ee]"
            style={{ textShadow: '2px 2px 0px #1c1b18' }}
          >
            {t.help.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="retro-btn p-1.5 bg-[var(--bg-card)] text-[var(--ink)] rounded cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm text-[var(--ink)]">
          <p className="text-[var(--ink-muted)] leading-relaxed">
            {t.help.introBefore}
            <strong className="text-[var(--ink)]">{t.help.introBold}</strong>
            {t.help.introAfter}
          </p>

          <div>
            <h3 className="text-sm font-bold text-[var(--ink)]">{t.help.classicTitle}</h3>
            <p className="mt-1 text-[var(--ink-muted)] leading-relaxed">{t.help.classicBody}</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs font-semibold">
              <div className="flex items-center gap-2 p-2.5 rounded bg-[var(--bg-pill-exact)] text-[var(--ink-pill-exact)] border-2 border-[var(--border)]">
                <Check className="h-4 w-4 shrink-0" />
                <span>{t.help.legendExact}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded bg-[var(--bg-pill-partial)] text-[var(--ink-pill-partial)] border-2 border-[var(--border)]">
                <span className="font-bold shrink-0 text-sm">≈</span>
                <span>{t.help.legendPartial}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded bg-[var(--bg-card-alt)] text-[var(--ink)] border-2 border-[var(--border)]">
                <ArrowUp className="h-4 w-4 shrink-0 text-[var(--ink-red)]" />
                <span>{t.help.legendHigher}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded bg-[var(--bg-card-alt)] text-[var(--ink)] border-2 border-[var(--border)]">
                <ArrowDown className="h-4 w-4 shrink-0 text-[var(--ink-red)]" />
                <span>{t.help.legendLower}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t-2 border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-[var(--ink)]">{t.help.silhouetteTitle}</h3>
            <p className="mt-1 text-[var(--ink-muted)] leading-relaxed">{t.help.silhouetteBody}</p>
          </div>

          <div className="pt-4 border-t-2 border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-[var(--ink)]">{t.help.wordleTitle}</h3>
            <p className="mt-1 text-[var(--ink-muted)] leading-relaxed">{t.help.wordleBody}</p>
          </div>

          <div className="pt-4 border-t-2 border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-[var(--ink)]">{t.help.triviaTitle}</h3>
            <p className="mt-1 text-[var(--ink-muted)] leading-relaxed">{t.help.triviaBody}</p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="retro-btn px-5 py-2.5 rounded-md bg-[#1a7f5a] hover:bg-[#219268] text-[#fbf8ee] text-xs font-bold cursor-pointer"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t.common.gotIt}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
