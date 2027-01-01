import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  Copy,
  Lock,
  MapPin,
  RotateCcw,
  Tag,
  X,
} from 'lucide-react';
import { Direction, GuessComparison, MatchStatus, PokemonEntry } from '../types/quiz';
import { comparePokemon, buildClassicShareText, getRandomPokemon } from '../utils/daily';
import { POKEMON_BY_ID, POKEMON_LIST, getEvolutionPhase } from '../data/pokemonData';
import { COLOR_SWATCH, TYPE_META } from '../data/typeMeta';
import { useI18n } from '../i18n/I18nContext';
import {
  getColorLabel,
  getHabitatLabel,
  getLocalizedPokemonMeta,
  getRegionLabel,
  getTypeLabel,
} from '../i18n/pokemonLabels';
import { PokemonSearchInput } from './PokemonSearchInput';
import { PokemonVisual } from './PokemonVisual';
import { TypeIcon } from './TypeIcon';
import { playGuessSound, playVictorySound, playWrongSound } from '../utils/sound';
import { AdSlot } from './AdSlot';
import { AdConsentState } from '../utils/ads';

const MAX_ATTEMPTS = 8;
const GENS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

interface ClassicModeProps {
  dayNumber: number;
  dateFormatted: string;
  countdown: string;
  dailyTarget: PokemonEntry;
  guessIds: number[];
  status: 'playing' | 'won' | 'lost';
  onGuessDaily: (pokemonId: number, won: boolean, lost: boolean) => void;
  onNotify: (msg: string) => void;
  onGoToMode: (mode: 'silhouette' | 'trivia') => void;
  adConsent: AdConsentState;
  initialPracticeGen?: number | null;
  practiceRequestToken?: number;
}

function cellClasses(match: MatchStatus): string {
  if (match === 'exact') {
    return 'bg-[#1a7f5a] border-[var(--border)] text-[#fbf8ee]';
  }
  if (match === 'partial') {
    return 'bg-[#f4a216] border-[var(--border)] text-[#1c1b18]';
  }
  return 'bg-[var(--bg-card-alt)] border-[var(--border)] text-[var(--ink)]';
}

function StatusMark({ status, direction }: { status: MatchStatus; direction?: Direction }) {
  if (status === 'exact') {
    return <Check className="h-3.5 w-3.5 text-[#fbf8ee] shrink-0" aria-hidden="true" />;
  }
  if (status === 'partial') {
    return (
      <span className="text-xs font-bold text-[#1c1b18] leading-none" aria-hidden="true">
        ≈
      </span>
    );
  }
  if (direction === 'up') {
    return <ArrowUp className="h-3.5 w-3.5 text-[var(--ink-red)] shrink-0" aria-hidden="true" />;
  }
  if (direction === 'down') {
    return <ArrowDown className="h-3.5 w-3.5 text-[var(--ink-red)] shrink-0" aria-hidden="true" />;
  }
  return <X className="h-3.5 w-3.5 text-[var(--ink-subtle)] shrink-0" aria-hidden="true" />;
}

export function ClassicMode({
  dayNumber,
  dateFormatted,
  countdown,
  dailyTarget,
  guessIds,
  status,
  onGuessDaily,
  onNotify,
  onGoToMode,
  adConsent,
  initialPracticeGen = null,
  practiceRequestToken = 0,
}: ClassicModeProps) {
  const { locale, t, intlLocale } = useI18n();
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceGen, setPracticeGen] = useState<number | null>(null);
  const [retroSprite, setRetroSprite] = useState(true);
  const [practiceTarget, setPracticeTarget] = useState<PokemonEntry>(() =>
    getRandomPokemon(dailyTarget.id)
  );
  const [practiceGuessIds, setPracticeGuessIds] = useState<number[]>([]);
  const [practiceStatus, setPracticeStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (practiceRequestToken > 0) {
      const targetGen = initialPracticeGen ?? null;
      setPracticeGen(targetGen);
      setPracticeTarget(getRandomPokemon(dailyTarget.id, targetGen));
      setPracticeGuessIds([]);
      setPracticeStatus('playing');
      setOpenHints({});
      setPracticeMode(true);
    }
    // Only trigger when a new practice request token arrives
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practiceRequestToken]);

  const activeTarget = practiceMode ? practiceTarget : dailyTarget;
  const activeMeta = getLocalizedPokemonMeta(activeTarget, locale);
  const activeGuessIds = practiceMode ? practiceGuessIds : guessIds;
  const activeStatus = practiceMode ? practiceStatus : status;

  const comparisons: GuessComparison[] = useMemo(() => {
    return [...activeGuessIds]
      .reverse()
      .map((id) => POKEMON_BY_ID[id])
      .filter((p): p is PokemonEntry => Boolean(p))
      .map((p) => comparePokemon(p, activeTarget));
  }, [activeGuessIds, activeTarget]);

  const orderedComparisons: GuessComparison[] = useMemo(
    () => [...comparisons].reverse(),
    [comparisons]
  );

  const handleSelectPokemon = (pokemon: PokemonEntry) => {
    if (activeStatus !== 'playing' || activeGuessIds.includes(pokemon.id)) return;
    const isWin = pokemon.id === activeTarget.id;
    const nextCount = activeGuessIds.length + 1;
    const isLoss = !isWin && nextCount >= MAX_ATTEMPTS;

    // Audio is always active
    if (isWin) playVictorySound(true);
    else if (isLoss) playWrongSound(true);
    else playGuessSound(true);

    if (practiceMode) {
      setPracticeGuessIds((prev) => [...prev, pokemon.id]);
      if (isWin) setPracticeStatus('won');
      else if (isLoss) setPracticeStatus('lost');
    } else {
      onGuessDaily(pokemon.id, isWin, isLoss);
    }
  };

  const startPracticeRound = (genOverride?: number | null) => {
    const chosenGen = genOverride !== undefined ? genOverride : practiceGen;
    setPracticeGen(chosenGen);
    setPracticeTarget(getRandomPokemon(activeTarget.id, chosenGen));
    setPracticeGuessIds([]);
    setPracticeStatus('playing');
    setOpenHints({});
    setPracticeMode(true);
  };

  const handleShare = async () => {
    const text = buildClassicShareText(
      dayNumber,
      orderedComparisons,
      activeStatus === 'won',
      MAX_ATTEMPTS,
      locale
    );
    try {
      await navigator.clipboard.writeText(text);
      onNotify(t.common.copied);
    } catch {
      onNotify(t.common.copyFailed);
    }
  };

  const attemptsUsed = activeGuessIds.length;
  const hints = [
    {
      key: 'habitat',
      icon: MapPin,
      unlockAt: 2,
      label: t.classic.hintHabitat,
      value: `${getHabitatLabel(activeTarget.habitat, locale)} · ${activeMeta.region} (G${activeTarget.generation})`,
    },
    {
      key: 'category',
      icon: Tag,
      unlockAt: 4,
      label: t.classic.hintCategory,
      value: `${t.classic.pokemonLabel}: ${activeMeta.category}`,
    },
    {
      key: 'entry',
      icon: BookOpen,
      unlockAt: 6,
      label: t.classic.hintEntry,
      value: `${t.classic.startsWith} «${activeMeta.name[0]}» — ${activeMeta.clue}`,
    },
  ];

  const isHintUnlocked = (unlockAt: number) =>
    activeStatus !== 'playing' || attemptsUsed >= unlockAt;

  const toggleHint = (index: number) => {
    const hint = hints[index];
    if (!hint || !isHintUnlocked(hint.unlockAt)) return;
    setOpenHints((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const activeHints = hints.filter(
    (hint, idx) => isHintUnlocked(hint.unlockAt) && Boolean(openHints[idx])
  );

  return (
    <div className="space-y-6">
      {/* Compact Header matching Silhouette & Trivia */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums font-semibold text-[var(--ink-subtle)]">
            <span>
              {practiceMode ? t.classic.modePracticeTag : `${t.classic.challengeTag} #${dayNumber}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>{dateFormatted}</span>
            <span aria-hidden="true">·</span>
            <span>
              {attemptsUsed}/{MAX_ATTEMPTS} {t.common.attempts}
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
            {t.classic.titleDaily}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center p-1 bg-[var(--bg-header-strip)] border-2 border-[var(--border)] rounded-md">
            <button
              type="button"
              onClick={() => {
                setPracticeMode(false);
                setOpenHints({});
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                !practiceMode
                  ? 'bg-[var(--chip-active-bg)] text-[var(--chip-active-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.common.daily}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!practiceMode) startPracticeRound();
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                practiceMode
                  ? 'bg-[var(--chip-active-bg)] text-[var(--chip-active-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.common.practice}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRetroSprite((v) => !v)}
            className="retro-btn px-3 py-1.5 text-xs font-bold bg-[var(--bg-card)] text-[var(--ink)] rounded-md whitespace-nowrap cursor-pointer font-mono"
          >
            {retroSprite ? t.common.spriteRetro : t.common.spriteHd}
          </button>
        </div>
      </div>

      {/* Practice Generation Filter Bar (matches SilhouetteMode) */}
      {practiceMode && (
        <div className="retro-card-sm rounded-md px-4 py-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold text-[var(--ink-subtle)] mr-1">
            {t.common.filterLabel} ({POKEMON_LIST.length.toLocaleString(intlLocale)}):
          </span>
          <button
            type="button"
            onClick={() => startPracticeRound(null)}
            className={`px-2 py-1 text-[11px] font-mono font-bold rounded border-2 border-[var(--border)] cursor-pointer ${
              practiceGen === null
                ? 'bg-[#f4a216] text-[#1c1b18]'
                : 'bg-[var(--bg-card-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {t.common.all}
          </button>
          {GENS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => startPracticeRound(g)}
              className={`px-2 py-1 text-[11px] font-mono font-bold rounded border-2 border-[var(--border)] cursor-pointer ${
                practiceGen === g
                  ? 'bg-[#f4a216] text-[#1c1b18]'
                  : 'bg-[var(--bg-card-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              G{g}
            </button>
          ))}
        </div>
      )}

      {/* Search & 3 Optional Icon Hints */}
      <section className="retro-card rounded-md p-5 sm:p-6 space-y-4">
        <PokemonSearchInput
          excludedIds={activeGuessIds}
          disabled={activeStatus !== 'playing'}
          generationFilter={practiceMode ? practiceGen : null}
          retroSprite={retroSprite}
          onSelect={handleSelectPokemon}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[var(--ink-subtle)] mr-1">
              {t.classic.hintsOptional}:
            </span>
            {hints.map((hint, idx) => {
              const Icon = hint.icon;
              const unlocked = isHintUnlocked(hint.unlockAt);
              const remaining = Math.max(0, hint.unlockAt - attemptsUsed);
              const isOpen = unlocked && Boolean(openHints[idx]);
              const label = unlocked
                ? hint.label
                : `${hint.label} (${t.classic.unlocksIn} ${remaining})`;
              return (
                <button
                  key={hint.key}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => toggleHint(idx)}
                  aria-pressed={unlocked ? isOpen : undefined}
                  aria-label={label}
                  title={label}
                  className={`retro-btn h-10 inline-flex items-center justify-center gap-1 rounded-md transition-colors ${
                    !unlocked
                      ? 'px-2.5 bg-[var(--bg-card-alt)] text-[var(--ink-subtle)] opacity-70 cursor-not-allowed'
                      : isOpen
                        ? 'w-10 bg-[#f4a216] text-[#1c1b18] cursor-pointer'
                        : 'w-10 bg-[var(--bg-card-alt)] text-[var(--ink)] hover:bg-[var(--bg-hover-row)] cursor-pointer'
                  }`}
                >
                  {unlocked ? (
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-mono font-bold tabular-nums">
                        {remaining}
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {!practiceMode && (
            <span className="text-xs text-[var(--ink-subtle)] font-mono tabular-nums font-semibold whitespace-nowrap">
              {t.common.resetIn} {countdown}
            </span>
          )}
        </div>

        {activeHints.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 animate-fade-in-up">
            {activeHints.map((hint) => {
              const Icon = hint.icon;
              return (
                <div
                  key={hint.key}
                  className="rounded-md px-4 py-3 border-2 border-[var(--border)] bg-[var(--bg-card-soft)] text-sm"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-red)]">
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{hint.label}</span>
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed font-medium text-[var(--ink)]">
                    {hint.value}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Result Banner */}
      {activeStatus !== 'playing' && (
        <section className="retro-card rounded-md p-6 animate-fade-in-up bg-[var(--bg-result)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="lcd-screen rounded-md p-3 shrink-0">
              <PokemonVisual pokemon={activeTarget} size="lg" retroSprite={retroSprite} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono font-bold text-[var(--ink-red)]">
                {activeStatus === 'won'
                  ? `${t.classic.wonBanner} ${attemptsUsed} ${
                      attemptsUsed === 1
                        ? t.common.attempt.toUpperCase()
                        : t.common.attemptPlural.toUpperCase()
                    }`
                  : t.classic.lostBanner}
                {practiceMode
                  ? ` · ${t.classic.modePracticeTag}`
                  : ` · ${t.classic.challengeTag} #${dayNumber}`}
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[var(--ink)]">
                {activeMeta.name}{' '}
                <span className="text-sm font-mono tabular-nums font-bold text-[var(--ink-subtle)]">
                  No.{String(activeTarget.id).padStart(4, '0')}
                </span>
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">{activeMeta.clue}</p>
              <div className="mt-2 text-xs font-mono font-semibold text-[var(--ink-subtle)]">
                {getTypeLabel(activeTarget.type1, locale, t.common.none)}
                {activeTarget.type2
                  ? ` / ${getTypeLabel(activeTarget.type2, locale, t.common.none)}`
                  : ''}{' '}
                · {activeMeta.region} (G{activeTarget.generation}) · {activeTarget.height.toFixed(1)}m ·{' '}
                {activeTarget.weight.toFixed(1)}kg
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2.5 w-full sm:w-auto shrink-0">
              {!practiceMode && (
                <button
                  type="button"
                  onClick={handleShare}
                  className="retro-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#d62828] hover:bg-[#e33232] text-[#fbf8ee] text-xs font-bold whitespace-nowrap cursor-pointer"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.common.share}</span>
                </button>
              )}
              {practiceMode ? (
                <button
                  type="button"
                  onClick={() => startPracticeRound()}
                  className="retro-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#1a7f5a] hover:bg-[#219268] text-[#fbf8ee] text-xs font-bold whitespace-nowrap cursor-pointer"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.classic.playAnother}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onGoToMode('silhouette')}
                  className="retro-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#2554b0] hover:bg-[#2f63c7] text-[#fbf8ee] text-xs font-bold whitespace-nowrap cursor-pointer"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <span>{t.classic.goToSilhouette}</span>
                </button>
              )}
            </div>
          </div>
          <AdSlot
            variant="result"
            consent={adConsent}
            className="mt-5 pt-4 border-t-2 border-dashed border-[var(--border-dashed)]"
          />
        </section>
      )}

      {/* Comparison Board */}
      <section className="retro-card rounded-md overflow-hidden">
        {comparisons.length === 0 ? (
          <div className="px-6 py-12 text-center bg-[var(--bg-card)]">
            <h2 className="text-sm sm:text-base font-bold text-[var(--ink)]">{t.classic.emptyTitle}</h2>
            <p className="mt-2 text-sm text-[var(--ink-subtle)] max-w-md mx-auto">{t.classic.emptyBody}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[var(--border)] bg-[var(--bg-header-strip)] text-[11px] font-bold text-[var(--ink)] font-mono">
                  <th className="py-3 px-4 w-[195px]">{t.classic.colPokemon}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colType1}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colType2}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colGen}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colColor}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colStage}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colHeight}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colWeight}</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[var(--border-subtle)]">
                {comparisons.map((row) => {
                  const p = row.pokemon;
                  const pMeta = getLocalizedPokemonMeta(p, locale);
                  return (
                    <tr key={p.id} className="animate-cell-reveal bg-[var(--bg-card)]">
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-3">
                          <PokemonVisual
                            pokemon={p}
                            size="sm"
                            retroSprite={retroSprite}
                            className="shrink-0 bg-[var(--bg-card-alt)] border-2 border-[var(--border)] rounded-sm"
                          />
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-[var(--ink)] truncate">
                              {pMeta.name}
                            </div>
                            <div className="text-[11px] font-mono tabular-nums font-semibold text-[var(--ink-subtle)]">
                              No.{String(p.id).padStart(4, '0')}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1.5 text-xs font-bold ${cellClasses(row.type1)}`}
                        >
                          <StatusMark status={row.type1} />
                          <TypeIcon
                            type={p.type1}
                            color={row.type1 === 'wrong' ? TYPE_META[p.type1].color : undefined}
                          />
                          <span className="truncate">
                            {getTypeLabel(p.type1, locale, t.common.none)}
                          </span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1.5 text-xs font-bold ${cellClasses(row.type2)}`}
                        >
                          <StatusMark status={row.type2} />
                          <TypeIcon
                            type={p.type2}
                            color={
                              row.type2 === 'wrong' && p.type2
                                ? TYPE_META[p.type2].color
                                : undefined
                            }
                          />
                          <span className="truncate">
                            {getTypeLabel(p.type2, locale, t.common.none)}
                          </span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-1.5 flex flex-col items-center justify-center leading-tight ${cellClasses(row.generation.status)}`}
                        >
                          <div className="flex items-center gap-1 text-xs font-bold font-mono tabular-nums">
                            <StatusMark
                              status={row.generation.status}
                              direction={row.generation.direction}
                            />
                            <span>{p.generation}</span>
                          </div>
                          <span className="text-[10px] font-semibold opacity-90 truncate max-w-full">
                            {getRegionLabel(p.generation, locale)}
                          </span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1.5 text-xs font-bold ${cellClasses(row.color)}`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-xs border border-[var(--border)] shrink-0"
                            style={{ backgroundColor: COLOR_SWATCH[p.color] ?? '#94A3B8' }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{getColorLabel(p.color, locale)}</span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1 text-sm font-bold font-mono tabular-nums ${cellClasses(row.stage.status)}`}
                        >
                          <StatusMark
                            status={row.stage.status}
                            direction={row.stage.direction}
                          />
                          <span>{getEvolutionPhase(p)}</span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1 text-xs font-bold font-mono tabular-nums ${cellClasses(row.height.status)}`}
                        >
                          <StatusMark
                            status={row.height.status}
                            direction={row.height.direction}
                          />
                          <span>{p.height.toFixed(1)}m</span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1 text-xs font-bold font-mono tabular-nums ${cellClasses(row.weight.status)}`}
                        >
                          <StatusMark
                            status={row.weight.status}
                            direction={row.weight.direction}
                          />
                          <span>{p.weight.toFixed(1)}kg</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
