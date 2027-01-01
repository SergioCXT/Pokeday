import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Copy, Delete, Lock, MapPin, RotateCcw, Tag } from 'lucide-react';
import { PokemonEntry, WordleLetterStatus } from '../types/quiz';
import {
  buildWordleShareText,
  evaluateWordleGuess,
  getRandomWordleTarget,
  getWordlePool,
  normalizeWordleWord,
} from '../utils/daily';
import { useI18n } from '../i18n/I18nContext';
import { getLocalizedPokemonMeta, getTypeLabel } from '../i18n/pokemonLabels';
import { PokemonVisual } from './PokemonVisual';
import { playGuessSound, playVictorySound, playWrongSound } from '../utils/sound';
import { AdSlot } from './AdSlot';
import { AdConsentState } from '../utils/ads';

const MAX_ATTEMPTS = 6;
const GENS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

const STATUS_PRIORITY: Record<WordleLetterStatus, number> = {
  correct: 3,
  present: 2,
  absent: 1,
};

interface WordleModeProps {
  dayNumber: number;
  dateFormatted: string;
  countdown: string;
  dailyTarget: PokemonEntry;
  dailyWord: string;
  guesses: string[];
  status: 'playing' | 'won' | 'lost';
  onGuessDaily: (guessWord: string, won: boolean, lost: boolean) => void;
  onNotify: (msg: string) => void;
  onGoToTrivia: () => void;
  adConsent: AdConsentState;
}

function getTileClasses(status?: WordleLetterStatus, hasChar = false): string {
  if (status === 'correct') {
    return 'bg-[#1a7f5a] border-[var(--border)] text-[#fbf8ee]';
  }
  if (status === 'present') {
    return 'bg-[#f4a216] border-[var(--border)] text-[#1c1b18]';
  }
  if (status === 'absent') {
    return 'bg-[var(--bg-header-strip)] border-[var(--border)] text-[var(--ink-subtle)]';
  }
  if (hasChar) {
    return 'bg-[var(--bg-card)] border-[var(--ink)] text-[var(--ink)] shadow-[inset_0_-2px_0_var(--border)]';
  }
  return 'bg-[var(--bg-card-alt)] border-[var(--border-subtle)] text-[var(--ink)]';
}

function getKeyClasses(status?: WordleLetterStatus): string {
  if (status === 'correct') {
    return 'bg-[#1a7f5a] text-[#fbf8ee] border-[var(--border)]';
  }
  if (status === 'present') {
    return 'bg-[#f4a216] text-[#1c1b18] border-[var(--border)]';
  }
  if (status === 'absent') {
    return 'bg-[var(--bg-header-strip)] text-[var(--ink-subtle)] border-[var(--border-subtle)] opacity-70';
  }
  return 'bg-[var(--bg-card-alt)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--bg-hover-row)]';
}

export function WordleMode({
  dayNumber,
  dateFormatted,
  countdown,
  dailyTarget,
  dailyWord,
  guesses,
  status,
  onGuessDaily,
  onNotify,
  onGoToTrivia,
  adConsent,
}: WordleModeProps) {
  const { locale, t, intlLocale } = useI18n();
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceGen, setPracticeGen] = useState<number | null>(null);
  const [retroSprite, setRetroSprite] = useState(true);
  const [practiceState, setPracticeState] = useState<{ pokemon: PokemonEntry; word: string }>(() =>
    getRandomWordleTarget(locale, dailyTarget.id)
  );
  const [practiceGuesses, setPracticeGuesses] = useState<string[]>([]);
  const [practiceStatus, setPracticeStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [currentInput, setCurrentInput] = useState('');
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const [lastWasRealPokemon, setLastWasRealPokemon] = useState(false);

  const activeTarget = practiceMode ? practiceState.pokemon : dailyTarget;
  const activeWord = practiceMode ? practiceState.word : dailyWord;
  const activeGuesses = practiceMode ? practiceGuesses : guesses;
  const activeStatus = practiceMode ? practiceStatus : status;
  const activeMeta = getLocalizedPokemonMeta(activeTarget, locale);
  const wordLength = activeWord.length;

  // Reset typed draft when switching target/mode/locale
  useEffect(() => {
    setCurrentInput('');
    setLastWasRealPokemon(false);
  }, [activeWord, practiceMode]);

  const validPokemonNameSet = useMemo(() => {
    const pool = getWordlePool(locale);
    return new Set(pool.map((p) => normalizeWordleWord(getLocalizedPokemonMeta(p, locale).name)));
  }, [locale]);

  const practicePoolSize = useMemo(
    () => getWordlePool(locale, practiceGen).length,
    [locale, practiceGen]
  );

  const evaluatedRows = useMemo(
    () =>
      activeGuesses.map((g) => ({
        word: g,
        statuses: evaluateWordleGuess(g, activeWord),
      })),
    [activeGuesses, activeWord]
  );

  const keyboardStatuses = useMemo(() => {
    const map: Record<string, WordleLetterStatus> = {};
    for (const row of evaluatedRows) {
      for (let i = 0; i < row.word.length; i++) {
        const ch = row.word[i];
        const st = row.statuses[i];
        const prev = map[ch];
        if (!prev || STATUS_PRIORITY[st] > STATUS_PRIORITY[prev]) {
          map[ch] = st;
        }
      }
    }
    return map;
  }, [evaluatedRows]);

  const startPracticeRound = useCallback(
    (genOverride?: number | null) => {
      const chosenGen = genOverride !== undefined ? genOverride : practiceGen;
      setPracticeGen(chosenGen);
      setPracticeState(getRandomWordleTarget(locale, activeTarget.id, chosenGen));
      setPracticeGuesses([]);
      setPracticeStatus('playing');
      setCurrentInput('');
      setOpenHints({});
      setLastWasRealPokemon(false);
      setPracticeMode(true);
    },
    [practiceGen, locale, activeTarget.id]
  );

  const handleKeyPress = useCallback(
    (key: string) => {
      if (activeStatus !== 'playing') return;

      if (key === 'BACK' || key === 'BACKSPACE') {
        setCurrentInput((prev) => prev.slice(0, -1));
        return;
      }

      if (key === 'ENTER') {
        if (currentInput.length < wordLength) {
          onNotify(t.wordle.incompleteWord);
          return;
        }
        const guess = normalizeWordleWord(currentInput.slice(0, wordLength));
        const isWin = guess === activeWord;
        const nextCount = activeGuesses.length + 1;
        const isLoss = !isWin && nextCount >= MAX_ATTEMPTS;

        setLastWasRealPokemon(validPokemonNameSet.has(guess) && !isWin);

        // Audio is always active
        if (isWin) playVictorySound(true);
        else if (isLoss) playWrongSound(true);
        else playGuessSound(true);

        if (practiceMode) {
          setPracticeGuesses((prev) => [...prev, guess]);
          if (isWin) setPracticeStatus('won');
          else if (isLoss) setPracticeStatus('lost');
        } else {
          onGuessDaily(guess, isWin, isLoss);
        }
        setCurrentInput('');
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setCurrentInput((prev) => (prev.length < wordLength ? prev + key : prev));
      }
    },
    [
      activeStatus,
      currentInput,
      wordLength,
      activeWord,
      activeGuesses.length,
      practiceMode,
      onGuessDaily,
      onNotify,
      t.wordle.incompleteWord,
      validPokemonNameSet,
    ]
  );

  // Physical keyboard support (ignored inside inputs, modifiers, or modal dialogs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        handleKeyPress('ENTER');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKeyPress('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyPress]);

  const handleShare = async () => {
    const text = buildWordleShareText(
      dayNumber,
      activeGuesses,
      activeWord,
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

  const attemptsUsed = activeGuesses.length;
  const hints = [
    {
      key: 'region',
      icon: MapPin,
      unlockAt: 2,
      label: t.wordle.hintRegion,
      value: `${activeMeta.region} (G${activeTarget.generation})`,
    },
    {
      key: 'types',
      icon: Tag,
      unlockAt: 3,
      label: t.wordle.hintTypes,
      value: `${getTypeLabel(activeTarget.type1, locale, t.common.none)}${
        activeTarget.type2 ? ` / ${getTypeLabel(activeTarget.type2, locale, t.common.none)}` : ''
      }`,
    },
    {
      key: 'clue',
      icon: BookOpen,
      unlockAt: 4,
      label: t.wordle.hintClue,
      value: activeMeta.clue,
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

  // Keep long 8–9 letter rows crisp on narrow phones
  const tileSizeClass =
    wordLength >= 9
      ? 'w-8 h-9 text-base sm:w-11 sm:h-11 sm:text-xl'
      : wordLength >= 8
        ? 'w-9 h-10 text-base sm:w-12 sm:h-12 sm:text-xl'
        : 'w-10 h-11 text-lg sm:w-12 sm:h-12 sm:text-2xl';

  return (
    <div className="space-y-6">
      {/* Compact Header matching Classic, Silhouette & Trivia */}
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
            {t.wordle.title}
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

      {/* Practice Generation Filter Bar */}
      {practiceMode && (
        <div className="retro-card-sm rounded-md px-4 py-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold text-[var(--ink-subtle)] mr-1">
            {t.common.filterLabel} ({practicePoolSize.toLocaleString(intlLocale)}):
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

      {/* Main Wordle Board Card */}
      <section className="retro-card rounded-md p-4 sm:p-6 space-y-5">
        {/* Top bar: Letter count, 3 optional icon hints, countdown */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 text-[11px] font-mono font-bold rounded border-2 border-[var(--border)] bg-[var(--bg-card-alt)] text-[var(--ink)]">
              {t.wordle.lettersCount(wordLength)}
            </span>
            <span className="text-[11px] font-mono font-bold uppercase text-[var(--ink-subtle)] ml-1">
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
                  className={`retro-btn h-9 inline-flex items-center justify-center gap-1 rounded-md transition-colors ${
                    !unlocked
                      ? 'px-2 bg-[var(--bg-card-alt)] text-[var(--ink-subtle)] opacity-70 cursor-not-allowed'
                      : isOpen
                        ? 'w-9 bg-[#f4a216] text-[#1c1b18] cursor-pointer'
                        : 'w-9 bg-[var(--bg-card-alt)] text-[var(--ink)] hover:bg-[var(--bg-hover-row)] cursor-pointer'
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
            {lastWasRealPokemon && activeStatus === 'playing' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono font-bold text-[var(--ink-green)]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {t.wordle.realPokemonTag}
              </span>
            )}
          </div>

          {!practiceMode && (
            <span className="text-xs text-[var(--ink-subtle)] font-mono tabular-nums font-semibold whitespace-nowrap">
              {t.common.resetIn} {countdown}
            </span>
          )}
        </div>

        {activeHints.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 animate-fade-in-up">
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

        {/* Letter Grid (6 attempts x target word length) */}
        <div
          className="flex flex-col items-center gap-1.5 sm:gap-2 py-2"
          role="grid"
          aria-label={t.wordle.title}
        >
          {Array.from({ length: MAX_ATTEMPTS }, (_, rowIdx) => {
            const evaluated = evaluatedRows[rowIdx];
            const isCurrentRow = !evaluated && activeStatus === 'playing' && rowIdx === activeGuesses.length;
            return (
              <div key={rowIdx} className="flex items-center gap-1 sm:gap-1.5" role="row">
                {Array.from({ length: wordLength }, (_, colIdx) => {
                  const char = evaluated
                    ? evaluated.word[colIdx] ?? ''
                    : isCurrentRow
                      ? currentInput[colIdx] ?? ''
                      : '';
                  const cellStatus = evaluated?.statuses[colIdx];
                  return (
                    <div
                      key={colIdx}
                      role="gridcell"
                      aria-label={char || undefined}
                      className={`${tileSizeClass} flex items-center justify-center rounded-sm border-2 font-mono font-extrabold uppercase select-none transition-colors duration-150 ${getTileClasses(
                        cellStatus,
                        Boolean(char)
                      )}`}
                    >
                      {char}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Result Banner */}
        {activeStatus !== 'playing' && (
          <div className="rounded-md p-5 border-2 border-[var(--border)] bg-[var(--bg-result)] animate-fade-in-up">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="lcd-screen rounded-md p-2.5 shrink-0">
                <PokemonVisual pokemon={activeTarget} size="lg" retroSprite={retroSprite} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono font-bold text-[var(--ink-red)]">
                  {activeStatus === 'won'
                    ? `${t.wordle.wonBanner} ${attemptsUsed} ${
                        attemptsUsed === 1
                          ? t.common.attempt.toUpperCase()
                          : t.common.attemptPlural.toUpperCase()
                      }`
                    : t.wordle.lostBanner}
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
                <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                  {activeMeta.clue}
                </p>
                <div className="mt-2 text-xs font-mono font-semibold text-[var(--ink-subtle)]">
                  {getTypeLabel(activeTarget.type1, locale, t.common.none)}
                  {activeTarget.type2
                    ? ` / ${getTypeLabel(activeTarget.type2, locale, t.common.none)}`
                    : ''}{' '}
                  · {activeMeta.region} (G{activeTarget.generation})
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleShare}
                  className="retro-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#2554b0] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.common.share}</span>
                </button>
                {practiceMode ? (
                  <button
                    type="button"
                    onClick={() => startPracticeRound()}
                    className="retro-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#1a7f5a] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.wordle.playAnother}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToTrivia}
                    className="retro-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#f4a216] text-[#1c1b18] text-xs font-bold cursor-pointer"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span>{t.wordle.goToTrivia}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* On-Screen Retro QWERTY Keyboard */}
        <div className="flex flex-col items-center gap-1.5 pt-1 select-none">
          {KEYBOARD_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex w-full max-w-lg justify-center gap-1 sm:gap-1.5">
              {row.map((key) => {
                const isEnter = key === 'ENTER';
                const isBack = key === 'BACK';
                const keyStatus = isEnter || isBack ? undefined : keyboardStatuses[key];
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={activeStatus !== 'playing'}
                    aria-label={isBack ? t.wordle.deleteKey : isEnter ? t.wordle.enterKey : key}
                    onClick={() => handleKeyPress(key)}
                    className={`${
                      isEnter
                        ? 'px-2 sm:px-3.5 min-w-[3.1rem] sm:min-w-[4.5rem] text-[10px] sm:text-xs'
                        : isBack
                          ? 'px-2 sm:px-3 min-w-[2.6rem] sm:min-w-[3.6rem]'
                          : 'flex-1 max-w-[2.85rem] text-xs sm:text-sm'
                    } h-11 sm:h-12 inline-flex items-center justify-center rounded-sm border-2 font-mono font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${getKeyClasses(
                      keyStatus
                    )}`}
                  >
                    {isBack ? (
                      <Delete className="h-4 w-4" aria-hidden="true" />
                    ) : isEnter ? (
                      t.wordle.enterKey
                    ) : (
                      key
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Post-round Adsterra slot when round finishes */}
        {activeStatus !== 'playing' && (
          <AdSlot variant="result" consent={adConsent} className="pt-2" />
        )}
      </section>
    </div>
  );
}
