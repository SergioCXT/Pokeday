import { useState } from 'react';
import { Check, Copy, Eye, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PokemonEntry } from '../types/quiz';
import { getRandomPokemon } from '../utils/daily';
import { POKEMON_BY_ID, POKEMON_LIST } from '../data/pokemonData';
import { COLOR_SWATCH } from '../data/typeMeta';
import { useI18n } from '../i18n/I18nContext';
import { getColorLabel, getLocalizedPokemonMeta, getTypeLabel } from '../i18n/pokemonLabels';
import { PokemonSearchInput } from './PokemonSearchInput';
import { PokemonVisual } from './PokemonVisual';
import { playGuessSound, playVictorySound, playWrongSound } from '../utils/sound';
import { AdSlot } from './AdSlot';
import { AdConsentState } from '../utils/ads';

const MAX_ATTEMPTS = 6;
const ZOOM_STEPS = [1.85, 1.6, 1.4, 1.22, 1.08, 1.0];
const GENS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

interface SilhouetteModeProps {
  dayNumber: number;
  dateFormatted: string;
  countdown: string;
  dailyTarget: PokemonEntry;
  guessIds: number[];
  status: 'playing' | 'won' | 'lost';
  soundEnabled: boolean;
  onGuessDaily: (pokemonId: number, won: boolean, lost: boolean) => void;
  onNotify: (msg: string) => void;
  onGoToTrivia: () => void;
  adConsent: AdConsentState;
}

export function SilhouetteMode({
  dayNumber,
  dateFormatted,
  countdown,
  dailyTarget,
  guessIds,
  status,
  soundEnabled,
  onGuessDaily,
  onNotify,
  onGoToTrivia,
  adConsent,
}: SilhouetteModeProps) {
  const { locale, t, intlLocale } = useI18n();
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceGen, setPracticeGen] = useState<number | null>(null);
  const [retroSprite, setRetroSprite] = useState(true);
  const [practiceTarget, setPracticeTarget] = useState<PokemonEntry>(() =>
    getRandomPokemon(dailyTarget.id)
  );
  const [practiceGuessIds, setPracticeGuessIds] = useState<number[]>([]);
  const [practiceStatus, setPracticeStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [manualFullView, setManualFullView] = useState(false);

  const activeTarget = practiceMode ? practiceTarget : dailyTarget;
  const activeMeta = getLocalizedPokemonMeta(activeTarget, locale);
  const activeGuessIds = practiceMode ? practiceGuessIds : guessIds;
  const activeStatus = practiceMode ? practiceStatus : status;

  const isRevealed = activeStatus !== 'playing';
  const zoomIndex = Math.min(activeGuessIds.length, ZOOM_STEPS.length - 1);
  const effectiveZoom = isRevealed || manualFullView ? 1 : ZOOM_STEPS[zoomIndex];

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
    setManualFullView(false);
    setPracticeMode(true);
  };

  const handleShare = async () => {
    const line = `POKEDLE #${dayNumber} · ${t.nav.silhouette} ${
      activeStatus === 'won' ? activeGuessIds.length : 'X'
    }/${MAX_ATTEMPTS}`;
    const blocks = activeGuessIds.map((id) => (id === activeTarget.id ? '🟩' : '🟥')).join('');
    try {
      await navigator.clipboard.writeText(`${line}\n${blocks}`);
      onNotify(t.common.copied);
    } catch {
      onNotify(t.common.copyFailed);
    }
  };

  const clueCards = [
    {
      unlockAt: 1,
      label: t.silhouette.clueColor,
      content: (
        <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ink)]">
          <span
            className="w-3 h-3 rounded-xs border border-[var(--border)]"
            style={{ backgroundColor: COLOR_SWATCH[activeTarget.color] ?? '#94A3B8' }}
          />
          {getColorLabel(activeTarget.color, locale)}
        </span>
      ),
    },
    {
      unlockAt: 2,
      label: t.silhouette.clueRegion,
      content: (
        <span className="font-bold text-[var(--ink)]">
          {activeMeta.region} · G{activeTarget.generation}
        </span>
      ),
    },
    {
      unlockAt: 3,
      label: t.silhouette.clueTypes,
      content: (
        <span className="font-bold text-[var(--ink)]">
          {getTypeLabel(activeTarget.type1, locale, t.common.none)}
          {activeTarget.type2
            ? ` / ${getTypeLabel(activeTarget.type2, locale, t.common.none)}`
            : ''}
        </span>
      ),
    },
    {
      unlockAt: 4,
      label: t.silhouette.clueMeasures,
      content: (
        <span className="font-bold text-[var(--ink)] font-mono tabular-nums">
          {activeTarget.height.toFixed(1)}m · {activeTarget.weight.toFixed(1)}kg ·{' '}
          {activeMeta.category}
        </span>
      ),
    },
    {
      unlockAt: 5,
      label: t.silhouette.clueEntry,
      content: <span className="text-[var(--ink-muted)] font-medium">{activeMeta.clue}</span>,
    },
  ];

  const wrongAttempts = activeGuessIds.length;

  return (
    <div className="space-y-6">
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
              {wrongAttempts}/{MAX_ATTEMPTS} {t.common.attempts}
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
            {t.silhouette.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center p-1 bg-[var(--bg-header-strip)] border-2 border-[var(--border)] rounded-md">
            <button
              type="button"
              onClick={() => {
                setPracticeMode(false);
                setManualFullView(false);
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

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-6 retro-card rounded-md p-4 bg-[var(--stage-frame)] flex flex-col justify-between gap-3">
          <div className="relative lcd-screen rounded-sm min-h-[320px] flex flex-col items-center justify-center p-5 overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/retro_lcd_stage_1798616583481.jpg`}
              alt="Retro LCD scanner grid"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />

            <div className="relative z-10 flex flex-col items-center">
              <PokemonVisual
                pokemon={activeTarget}
                silhouette={!isRevealed}
                revealColor={wrongAttempts >= 1 && !isRevealed}
                zoomLevel={effectiveZoom}
                retroSprite={retroSprite}
                size="xl"
                showFallbackHint
              />

              {isRevealed && (
                <div className="mt-3 px-4 py-2 rounded-sm bg-[var(--bg-card)] border-2 border-[var(--border)] text-center shadow-[2px_2px_0px_var(--shadow-hard)]">
                  <div className="text-base font-bold text-[var(--ink)]">
                    {activeMeta.name}{' '}
                    <span className="text-xs font-mono tabular-nums font-bold text-[var(--ink-subtle)]">
                      No.{String(activeTarget.id).padStart(4, '0')}
                    </span>
                  </div>
                  <div className="text-xs font-mono font-semibold text-[var(--ink-subtle)]">
                    {getTypeLabel(activeTarget.type1, locale, t.common.none)}
                    {activeTarget.type2
                      ? ` / ${getTypeLabel(activeTarget.type2, locale, t.common.none)}`
                      : ''}{' '}
                    · {activeMeta.region}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 px-1">
            <span className="text-[11px] font-mono font-bold text-[#fbf8ee]">
              {isRevealed
                ? t.silhouette.scanComplete
                : `${t.silhouette.zoomLabel} ${(effectiveZoom * 100).toFixed(0)}%`}
            </span>

            {!isRevealed && (
              <button
                type="button"
                onClick={() => setManualFullView((v) => !v)}
                className="retro-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[var(--bg-card)] text-[11px] font-bold text-[var(--ink)] cursor-pointer"
              >
                {manualFullView ? (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.silhouette.enableZoom}</span>
                  </>
                ) : (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.silhouette.showFull}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </section>

        <section className="lg:col-span-6 retro-card rounded-md p-6 flex flex-col gap-5">
          <div>
            <PokemonSearchInput
              excludedIds={activeGuessIds}
              disabled={isRevealed}
              generationFilter={practiceMode ? practiceGen : null}
              retroSprite={retroSprite}
              placeholder={t.silhouette.searchPlaceholder}
              onSelect={handleSelectPokemon}
            />
            {!isRevealed && !practiceMode && (
              <p className="mt-2 text-xs text-[var(--ink-subtle)] font-mono tabular-nums font-semibold">
                {t.silhouette.nextIn} {countdown}
              </p>
            )}
          </div>

          {isRevealed && (
            <div
              className={`rounded-md border-2 border-[var(--border)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                activeStatus === 'won' ? 'bg-[var(--bg-won)]' : 'bg-[var(--bg-card-alt)]'
              }`}
            >
              <div>
                <div className="text-sm font-bold text-[var(--ink)]">
                  {activeStatus === 'won'
                    ? `${t.silhouette.wonBanner} ${activeGuessIds.length} ${
                        activeGuessIds.length === 1 ? t.common.attempt : t.common.attemptPlural
                      }!`
                    : `${t.silhouette.lostBanner} ${activeMeta.name}`}
                </div>
                <p className="text-xs mt-1 text-[var(--ink-muted)] leading-relaxed">{activeMeta.clue}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!practiceMode && (
                  <button
                    type="button"
                    onClick={handleShare}
                    className="retro-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#d62828] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.common.copy}</span>
                  </button>
                )}
                {practiceMode ? (
                  <button
                    type="button"
                    onClick={() => startPracticeRound()}
                    className="retro-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a7f5a] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.common.other}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToTrivia}
                    className="retro-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#2554b0] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                  >
                    <span>{`${t.common.next}: ${t.nav.wordle}`}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="space-y-2 flex-1">
            <h2 className="text-xs font-mono font-bold text-[var(--ink-subtle)]">
              {t.silhouette.cluesHeading}
            </h2>
            <div className="divide-y-2 divide-[var(--border-subtle)] border-2 border-[var(--border)] rounded-md overflow-hidden">
              {clueCards.map((clue) => {
                const unlocked = wrongAttempts >= clue.unlockAt || isRevealed;
                return (
                  <div
                    key={clue.label}
                    className={`px-4 py-2.5 flex items-start justify-between gap-4 text-xs ${
                      unlocked ? 'bg-[var(--bg-card)]' : 'bg-[var(--bg-card-alt)]'
                    }`}
                  >
                    <span className="text-[var(--ink-subtle)] font-semibold shrink-0">{clue.label}</span>
                    <div className="text-right">
                      {unlocked ? (
                        clue.content
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[var(--ink-subtle)] font-mono tabular-nums font-bold">
                          <Eye className="h-3 w-3" aria-hidden="true" />
                          <span>
                            {t.silhouette.unlockAttempt} {clue.unlockAt}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {activeGuessIds.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-[var(--ink-subtle)]">
                {t.silhouette.attemptsHeading}
              </h2>
              <div className="flex flex-wrap gap-2">
                {activeGuessIds.map((id) => {
                  const p = POKEMON_BY_ID[id];
                  if (!p) return null;
                  const hit = id === activeTarget.id;
                  return (
                    <span
                      key={id}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border-2 border-[var(--border)] text-xs font-bold ${
                        hit ? 'bg-[#1a7f5a] text-[#fbf8ee]' : 'bg-[var(--bg-card-alt)] text-[var(--ink)]'
                      }`}
                    >
                      {hit ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <X className="h-3.5 w-3.5 text-[var(--ink-red)]" aria-hidden="true" />
                      )}
                      <span>{getLocalizedPokemonMeta(p, locale).name}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>

      {isRevealed && <AdSlot variant="result" consent={adConsent} />}
    </div>
  );
}
