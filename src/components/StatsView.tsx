import { Check, Copy, Minus, X } from 'lucide-react';
import { StoredProgress } from '../types/quiz';
import { calculateStreak } from '../utils/storage';
import { buildFullDailyShareText } from '../utils/daily';
import { GENERATION_COUNTS } from '../data/pokemonData';
import { useI18n } from '../i18n/I18nContext';
import { getRegionLabel } from '../i18n/pokemonLabels';

interface StatsViewProps {
  dayNumber: number;
  todayKey: string;
  progress: StoredProgress;
  onNotify: (msg: string) => void;
}

export function StatsView({ dayNumber, todayKey, progress, onNotify }: StatsViewProps) {
  const { locale, t, intlLocale } = useI18n();
  const streak = calculateStreak(progress.history, todayKey);
  const classicEntries = Object.values(progress.classic).filter((c) => c.status !== 'playing');
  const classicWins = classicEntries.filter((c) => c.status === 'won').length;
  const classicWinRate =
    classicEntries.length > 0 ? Math.round((classicWins / classicEntries.length) * 100) : 0;

  const triviaEntries = Object.values(progress.trivia).filter((t) => t.status === 'finished');
  const triviaTotalCorrect = triviaEntries.reduce((acc, item) => acc + item.score, 0);
  const triviaTotalQuestions = triviaEntries.length * 5;
  const triviaPct =
    triviaTotalQuestions > 0 ? Math.round((triviaTotalCorrect / triviaTotalQuestions) * 100) : 0;

  const dist = Array.from({ length: 8 }, (_, idx) => {
    const attempts = idx + 1;
    const count = classicEntries.filter(
      (c) => c.status === 'won' && c.guessIds.length === attempts
    ).length;
    return { attempts, count };
  });
  const maxDist = Math.max(1, ...dist.map((d) => d.count));

  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const [y, m, d] = todayKey.split('-').map(Number);
    const dt = new Date(y, m - 1, d - idx);
    const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;
    const label = dt.toLocaleDateString(intlLocale, { day: 'numeric', month: 'short' });
    return { key, label, entry: progress.history[key] };
  });

  const handleCopyDaily = async () => {
    const todayClassic = progress.classic[todayKey];
    const todaySil = progress.silhouette[todayKey];
    const todayWordle = progress.wordle[todayKey];
    const todayTrivia = progress.trivia[todayKey];
    const text = buildFullDailyShareText(
      dayNumber,
      locale,
      todayClassic && todayClassic.status !== 'playing'
        ? { attempts: todayClassic.guessIds.length, won: todayClassic.status === 'won', max: 8 }
        : undefined,
      todaySil && todaySil.status !== 'playing'
        ? { attempts: todaySil.guessIds.length, won: todaySil.status === 'won', max: 6 }
        : undefined,
      todayTrivia && todayTrivia.status === 'finished'
        ? { score: todayTrivia.score, total: 5 }
        : undefined,
      todayWordle && todayWordle.status !== 'playing'
        ? { attempts: todayWordle.guesses.length, won: todayWordle.status === 'won', max: 6 }
        : undefined
    );
    try {
      await navigator.clipboard.writeText(text);
      onNotify(t.stats.summaryCopied);
    } catch {
      onNotify(t.common.copyFailed);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-[var(--ink-subtle)]">{t.stats.kicker}</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
            {t.stats.title}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleCopyDaily}
          className="retro-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#2554b0] text-[#fbf8ee] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.stats.copyToday}</span>
        </button>
      </div>

      {/* 4 KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: t.stats.currentStreak,
            value: `${streak.current}`,
            unit: streak.current === 1 ? t.common.day : t.common.days,
          },
          {
            label: t.stats.bestStreak,
            value: `${streak.best}`,
            unit: streak.best === 1 ? t.common.day : t.common.days,
          },
          {
            label: t.stats.classicWins,
            value: `${classicWinRate}%`,
            unit: `${classicWins}/${classicEntries.length}`,
          },
          {
            label: t.stats.triviaAccuracy,
            value: `${triviaPct}%`,
            unit: `${triviaTotalCorrect}/${triviaTotalQuestions}`,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="retro-card rounded-md p-5 flex flex-col justify-between gap-1"
          >
            <span className="text-xs font-mono font-bold text-[var(--ink-subtle)]">{kpi.label}</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold text-[var(--ink)] font-mono tabular-nums">
                {kpi.value}
              </span>
              <span className="text-xs text-[var(--ink-subtle)] font-mono tabular-nums font-semibold">
                {kpi.unit}
              </span>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-6">
          <section className="retro-card rounded-md p-6 space-y-4">
            <div>
              <h2 className="text-sm font-bold text-[var(--ink)]">{t.stats.distTitle}</h2>
              <p className="text-xs text-[var(--ink-subtle)] mt-0.5">{t.stats.distSubtitle}</p>
            </div>
            <div className="space-y-2.5 pt-1">
              {dist.map((row) => {
                const pct = row.count > 0 ? Math.max(14, Math.round((row.count / maxDist) * 100)) : 0;
                return (
                  <div key={row.attempts} className="flex items-center gap-3 text-xs">
                    <span className="w-4 font-mono tabular-nums font-bold text-[var(--ink)] text-right">
                      {row.attempts}
                    </span>
                    <div className="flex-1 h-7 bg-[var(--bg-card-alt)] border-2 border-[var(--border)] rounded-sm overflow-hidden">
                      {row.count > 0 ? (
                        <div
                          className="h-full bg-[#d62828] flex items-center justify-end pr-2 text-[#fbf8ee] font-mono tabular-nums font-bold transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        >
                          {row.count}
                        </div>
                      ) : (
                        <div className="h-full flex items-center pl-2 text-[var(--ink-subtle)] font-mono tabular-nums font-semibold">
                          0
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="retro-card rounded-md p-6 space-y-3">
            <h2 className="text-sm font-bold text-[var(--ink)]">{t.stats.pokedexTitle}</h2>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((gen) => (
                <div
                  key={gen}
                  className="bg-[var(--bg-card-alt)] border-2 border-[var(--border)] rounded-sm px-2.5 py-2"
                >
                  <div className="text-[11px] font-mono font-bold text-[var(--ink-subtle)]">
                    G{gen} · {getRegionLabel(gen, locale)}
                  </div>
                  <div className="text-base font-mono tabular-nums font-bold text-[var(--ink)]">
                    {GENERATION_COUNTS[gen] ?? 0}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="lg:col-span-7 retro-card rounded-md overflow-hidden">
          <div className="px-6 py-4 border-b-2 border-[var(--border)] bg-[var(--bg-header-strip)]">
            <h2 className="text-sm font-bold text-[var(--ink)]">{t.stats.historyTitle}</h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">{t.stats.historySubtitle}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--bg-card-alt)] border-b-2 border-[var(--border)] text-[11px] font-mono font-bold text-[var(--ink)]">
                  <th className="py-2.5 px-4 sm:px-6">{t.stats.colDate}</th>
                  <th className="py-2.5 px-3 text-center">{t.stats.colClassic}</th>
                  <th className="py-2.5 px-3 text-center">{t.stats.colSilhouette}</th>
                  <th className="py-2.5 px-3 text-center">{t.stats.colWordle}</th>
                  <th className="py-2.5 px-4 sm:px-6 text-right">{t.stats.colTrivia}</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[var(--border-subtle)] bg-[var(--bg-card)]">
                {last14Days.map(({ key, label, entry }) => (
                  <tr key={key} className="hover:bg-[var(--bg-hover-row)] transition-colors">
                    <td className="py-2.5 px-4 sm:px-6 font-bold text-[var(--ink)] whitespace-nowrap text-xs sm:text-sm">
                      {label}
                      {key === todayKey && (
                        <span className="ml-2 text-[11px] font-mono text-[var(--ink-red)]">
                          {t.common.today}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {entry?.classic === 'won' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-green)] font-mono tabular-nums">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {entry.classicAttempts}/8
                        </span>
                      ) : entry?.classic === 'lost' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-red)] font-mono">
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          X/8
                        </span>
                      ) : (
                        <Minus className="h-3.5 w-3.5 text-[var(--ink-subtle)] mx-auto" aria-hidden="true" />
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {entry?.silhouette === 'won' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-green)] font-mono tabular-nums">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {entry.silhouetteAttempts}/6
                        </span>
                      ) : entry?.silhouette === 'lost' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-red)] font-mono">
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          X/6
                        </span>
                      ) : (
                        <Minus className="h-3.5 w-3.5 text-[var(--ink-subtle)] mx-auto" aria-hidden="true" />
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {entry?.wordle === 'won' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-green)] font-mono tabular-nums">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {entry.wordleAttempts}/6
                        </span>
                      ) : entry?.wordle === 'lost' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-red)] font-mono">
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          X/6
                        </span>
                      ) : (
                        <Minus className="h-3.5 w-3.5 text-[var(--ink-subtle)] mx-auto" aria-hidden="true" />
                      )}
                    </td>
                    <td className="py-2.5 px-4 sm:px-6 text-right font-mono tabular-nums text-xs">
                      {entry?.triviaScore !== undefined ? (
                        <span className="font-bold text-[var(--ink)]">
                          {entry.triviaScore}/{entry.triviaTotal ?? 5}
                        </span>
                      ) : (
                        <span className="text-[var(--ink-subtle)]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
