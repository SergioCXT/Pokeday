import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Lightbulb,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Direction, GuessComparison, MatchStatus, PokemonEntry } from '../types/quiz';
import { comparePokemon, buildClassicShareText, getRandomPokemon } from '../utils/daily';
import { POKEMON_BY_ID, POKEMON_LIST } from '../data/pokemonData';
import { COLOR_SWATCH } from '../data/typeMeta';
import { useI18n } from '../i18n/I18nContext';
import {
  getColorLabel,
  getHabitatLabel,
  getLocalizedPokemonMeta,
  getStageLabel,
  getTypeLabel,
} from '../i18n/pokemonLabels';
import { PokemonSearchInput } from './PokemonSearchInput';
import { PokemonVisual } from './PokemonVisual';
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
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGuessDaily: (pokemonId: number, won: boolean, lost: boolean) => void;
  onNotify: (msg: string) => void;
  onGoToMode: (mode: 'silhouette' | 'trivia') => void;
  adConsent: AdConsentState;
  initialPracticeGen?: number | null;
  practiceRequestToken?: number;
}

function cellClasses(match: MatchStatus): string {
  if (match === 'exact') {
    return 'bg-[#1a7f5a] border-[#1c1b18] text-[#fbf8ee]';
  }
  if (match === 'partial') {
    return 'bg-[#f4a216] border-[#1c1b18] text-[#1c1b18]';
  }
  return 'bg-[#efe9d8] border-[#1c1b18] text-[#1c1b18]';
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
    return <ArrowUp className="h-3.5 w-3.5 text-[#c82323] shrink-0" aria-hidden="true" />;
  }
  if (direction === 'down') {
    return <ArrowDown className="h-3.5 w-3.5 text-[#c82323] shrink-0" aria-hidden="true" />;
  }
  return <X className="h-3.5 w-3.5 text-[#6f695a] shrink-0" aria-hidden="true" />;
}

export function ClassicMode({
  dayNumber,
  dateFormatted,
  countdown,
  dailyTarget,
  guessIds,
  status,
  soundEnabled,
  onToggleSound,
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

  useEffect(() => {
    if (practiceRequestToken > 0) {
      const targetGen = initialPracticeGen ?? null;
      setPracticeGen(targetGen);
      setPracticeTarget(getRandomPokemon(dailyTarget.id, targetGen));
      setPracticeGuessIds([]);
      setPracticeStatus('playing');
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

    if (isWin) playVictorySound(soundEnabled);
    else if (isLoss) playWrongSound(soundEnabled);
    else playGuessSound(soundEnabled);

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
      threshold: 3,
      label: t.classic.hintHabitat,
      value: `${getHabitatLabel(activeTarget.habitat, locale)} · ${activeMeta.region} (G${activeTarget.generation})`,
    },
    {
      threshold: 5,
      label: t.classic.hintCategory,
      value: `${t.classic.pokemonLabel}: ${activeMeta.category}`,
    },
    {
      threshold: 7,
      label: t.classic.hintEntry,
      value: `${t.classic.startsWith} «${activeMeta.name[0]}» — ${activeMeta.clue}`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Retro Console Editorial Hero */}
      <section className="retro-card rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono tabular-nums font-semibold text-[#575246]">
              <span>
                {practiceMode ? t.classic.modePracticeTag : `${t.classic.challengeTag} #${dayNumber}`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {POKEMON_LIST.length.toLocaleString(intlLocale)} {t.common.pokemon}
              </span>
              <span aria-hidden="true">·</span>
              <span>{dateFormatted}</span>
            </div>
            <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#1c1b18] leading-tight">
              {practiceMode ? t.classic.titlePractice : t.classic.titleDaily}
            </h1>
            <p className="mt-2 text-[15px] text-[#454137] max-w-xl leading-relaxed">
              {t.classic.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center p-1 bg-[#e1dac5] border-2 border-[#1c1b18] rounded-md">
              <button
                type="button"
                onClick={() => setPracticeMode(false)}
                className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  !practiceMode
                    ? 'bg-[#1c1b18] text-[#fbf8ee]'
                    : 'text-[#454137] hover:text-[#1c1b18]'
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
                    ? 'bg-[#1c1b18] text-[#fbf8ee]'
                    : 'text-[#454137] hover:text-[#1c1b18]'
                }`}
              >
                {t.common.practice}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setRetroSprite((v) => !v)}
              className="retro-btn px-3 py-1.5 text-xs font-bold bg-[#fbf8ee] text-[#1c1b18] rounded-md whitespace-nowrap cursor-pointer font-mono"
            >
              {retroSprite ? t.common.spriteRetro : t.common.spriteHd}
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? t.common.mute : t.common.audio}
              className="retro-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#1c1b18] bg-[#fbf8ee] rounded-md whitespace-nowrap cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{soundEnabled ? t.common.audio : t.common.mute}</span>
            </button>

            {!practiceMode && (
              <span className="ml-auto text-xs text-[#454137] font-mono tabular-nums font-semibold whitespace-nowrap">
                {attemptsUsed}/{MAX_ATTEMPTS} · {t.common.resetIn} {countdown}
              </span>
            )}
          </div>

          {practiceMode && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t-2 border-dashed border-[#1c1b18]/20">
              <span className="text-[11px] font-mono font-bold text-[#575246] mr-1">
                {t.common.genPrefix}:
              </span>
              <button
                type="button"
                onClick={() => startPracticeRound(null)}
                className={`px-2 py-1 text-[11px] font-mono font-bold rounded border-2 border-[#1c1b18] cursor-pointer ${
                  practiceGen === null ? 'bg-[#f4a216] text-[#1c1b18]' : 'bg-[#fbf8ee] text-[#454137]'
                }`}
              >
                {t.common.all}
              </button>
              {GENS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => startPracticeRound(g)}
                  className={`px-2 py-1 text-[11px] font-mono font-bold rounded border-2 border-[#1c1b18] cursor-pointer ${
                    practiceGen === g ? 'bg-[#f4a216] text-[#1c1b18]' : 'bg-[#fbf8ee] text-[#454137]'
                  }`}
                >
                  G{g}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 relative min-h-[190px] lg:min-h-0 bg-[#e8e2d0] border-t-2 lg:border-t-0 lg:border-l-2 border-[#1c1b18] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}src/assets/images/retro_pokedex_hero_1798616583053.jpg`}
            alt="Retro handheld Pokémon quiz encyclopedia with red frame and classic LCD screen"
            width={1200}
            height={675}
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Search & Hints Area */}
      <section className="retro-card rounded-md p-5 sm:p-6 space-y-4">
        <PokemonSearchInput
          excludedIds={activeGuessIds}
          disabled={activeStatus !== 'playing'}
          generationFilter={practiceMode ? practiceGen : null}
          retroSprite={retroSprite}
          onSelect={handleSelectPokemon}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          {hints.map((hint) => {
            const unlocked = attemptsUsed >= hint.threshold || activeStatus !== 'playing';
            const remaining = Math.max(0, hint.threshold - attemptsUsed);
            return (
              <div
                key={hint.label}
                className={`rounded-md px-4 py-3 border-2 text-sm ${
                  unlocked
                    ? 'bg-[#c7d3a3]/55 border-[#1c1b18] text-[#1c1b18]'
                    : 'bg-[#efe9d8]/70 border-dashed border-[#1c1b18]/35 text-[#6f695a]'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Lightbulb
                    className={`h-3.5 w-3.5 ${unlocked ? 'text-[#c82323]' : 'text-[#8c8573]'}`}
                  />
                  <span>{hint.label}</span>
                  {!unlocked && (
                    <span className="ml-auto font-mono tabular-nums text-[11px]">
                      {t.classic.unlocksIn} {remaining}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs sm:text-[13px] leading-relaxed font-medium">
                  {unlocked ? hint.value : t.classic.hintLocked}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Result Banner */}
      {activeStatus !== 'playing' && (
        <section className="retro-card rounded-md p-6 animate-fade-in-up bg-[#fff9e6]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="lcd-screen rounded-md p-3 shrink-0">
              <PokemonVisual pokemon={activeTarget} size="lg" retroSprite={retroSprite} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono font-bold text-[#c82323]">
                {activeStatus === 'won'
                  ? `${t.classic.wonBanner} ${attemptsUsed} ${
                      attemptsUsed === 1
                        ? t.common.attempt.toUpperCase()
                        : t.common.attemptPlural.toUpperCase()
                    }`
                  : t.classic.lostBanner}
                {practiceMode ? ` · ${t.classic.modePracticeTag}` : ` · ${t.classic.challengeTag} #${dayNumber}`}
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#1c1b18]">
                {activeMeta.name}{' '}
                <span className="text-sm font-mono tabular-nums font-bold text-[#575246]">
                  No.{String(activeTarget.id).padStart(4, '0')}
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#454137] leading-relaxed">{activeMeta.clue}</p>
              <div className="mt-2 text-xs font-mono font-semibold text-[#575246]">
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
            className="mt-5 pt-4 border-t-2 border-dashed border-[#1c1b18]/20"
          />
        </section>
      )}

      {/* Comparison Board */}
      <section className="retro-card rounded-md overflow-hidden">
        {comparisons.length === 0 ? (
          <div className="px-6 py-12 text-center bg-[#fbf8ee]">
            <h2 className="text-sm sm:text-base font-bold text-[#1c1b18]">{t.classic.emptyTitle}</h2>
            <p className="mt-2 text-sm text-[#575246] max-w-md mx-auto">{t.classic.emptyBody}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[790px] text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#1c1b18] bg-[#e1dac5] text-[11px] font-bold text-[#1c1b18] font-mono">
                  <th className="py-3 px-4 w-[200px]">{t.classic.colPokemon}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colType1}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colType2}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colGen}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colColor}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colStage}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colHeight}</th>
                  <th className="py-3 px-2 text-center">{t.classic.colWeight}</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#1c1b18]/15">
                {comparisons.map((row) => {
                  const p = row.pokemon;
                  const pMeta = getLocalizedPokemonMeta(p, locale);
                  return (
                    <tr key={p.id} className="animate-cell-reveal bg-[#fbf8ee]">
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-3">
                          <PokemonVisual
                            pokemon={p}
                            size="sm"
                            retroSprite={retroSprite}
                            className="shrink-0 bg-[#e8e2d0] border-2 border-[#1c1b18] rounded-sm"
                          />
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-[#1c1b18] truncate">
                              {pMeta.name}
                            </div>
                            <div className="text-[11px] font-mono tabular-nums font-semibold text-[#666153]">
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
                          <span className="truncate">
                            {getTypeLabel(p.type2, locale, t.common.none)}
                          </span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1 text-xs font-bold font-mono tabular-nums ${cellClasses(row.generation.status)}`}
                        >
                          <StatusMark
                            status={row.generation.status}
                            direction={row.generation.direction}
                          />
                          <span>G{p.generation}</span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1.5 text-xs font-bold ${cellClasses(row.color)}`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-xs border border-[#1c1b18] shrink-0"
                            style={{ backgroundColor: COLOR_SWATCH[p.color] ?? '#94A3B8' }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{getColorLabel(p.color, locale)}</span>
                        </div>
                      </td>

                      <td className="p-2">
                        <div
                          className={`rounded-sm border-2 px-2 py-2.5 flex items-center justify-center gap-1 text-xs font-bold ${cellClasses(row.stage.status)}`}
                        >
                          <StatusMark
                            status={row.stage.status}
                            direction={row.stage.direction}
                          />
                          <span className="truncate">{getStageLabel(p.stage, locale)}</span>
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
