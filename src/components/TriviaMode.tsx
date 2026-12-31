import { useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { TriviaQuestion } from '../types/quiz';
import { POKEMON_BY_ID } from '../data/pokemonData';
import { useI18n } from '../i18n/I18nContext';
import { PokemonVisual } from './PokemonVisual';
import { playCorrectSound, playVictorySound, playWrongSound } from '../utils/sound';
import { AdSlot } from './AdSlot';
import { AdConsentState } from '../utils/ads';

interface TriviaModeProps {
  dayNumber: number;
  dateFormatted: string;
  countdown: string;
  questions: TriviaQuestion[];
  answers: number[];
  status: 'playing' | 'finished';
  score: number;
  soundEnabled: boolean;
  onAnswer: (questionIndex: number, optionIndex: number) => void;
  onNotify: (msg: string) => void;
  onGoToStats: () => void;
  adConsent: AdConsentState;
}

export function TriviaMode({
  dayNumber,
  dateFormatted,
  countdown,
  questions,
  answers,
  status,
  score,
  soundEnabled,
  onAnswer,
  onNotify,
  onGoToStats,
  adConsent,
}: TriviaModeProps) {
  const { t } = useI18n();
  const firstUnanswered = answers.findIndex((a) => a === -1);
  const [currentIdx, setCurrentIdx] = useState<number>(
    status === 'finished' ? 0 : firstUnanswered >= 0 ? firstUnanswered : 0
  );
  const [reviewing, setReviewing] = useState(false);

  const showSummary = status === 'finished' && !reviewing;
  const activeQ = questions[currentIdx] ?? questions[0];
  const selectedOption = answers[currentIdx] ?? -1;
  const isAnswered = selectedOption !== -1;

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered) return;
    const isCorrect = optionIdx === activeQ.correctIndex;
    const willFinish =
      answers.filter((a, i) => (i === currentIdx ? optionIdx : a) === -1).length === 0;
    if (willFinish && isCorrect) playVictorySound(soundEnabled);
    else if (isCorrect) playCorrectSound(soundEnabled);
    else playWrongSound(soundEnabled);
    onAnswer(currentIdx, optionIdx);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setReviewing(false);
    }
  };

  const handleShare = async () => {
    const marks = questions.map((q, i) => (answers[i] === q.correctIndex ? '🟩' : '🟥')).join('');
    const text = `POKEDAY #${dayNumber} · ${t.nav.trivia} ${score}/${questions.length}\n${marks}`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify(t.common.copied);
    } catch {
      onNotify(t.common.copyFailed);
    }
  };

  const relatedPokemon =
    activeQ.relatedPokemonId ? POKEMON_BY_ID[activeQ.relatedPokemonId] : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums font-semibold text-[var(--ink-subtle)]">
            <span>
              {t.classic.challengeTag} #{dayNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span>{dateFormatted}</span>
            <span aria-hidden="true">·</span>
            <span>
              {answers.filter((a) => a !== -1).length}/{questions.length} {t.trivia.answeredCount}
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
            {t.trivia.title}
          </h1>
        </div>
        <span className="text-xs text-[var(--ink-subtle)] font-mono tabular-nums font-semibold whitespace-nowrap">
          {t.common.resetIn} {countdown}
        </span>
      </div>

      {/* Question Step Bar */}
      <div className="flex items-center gap-2.5">
        {questions.map((q, idx) => {
          const ans = answers[idx];
          const answered = ans !== -1;
          const correct = answered && ans === q.correctIndex;
          const isCurrent = !showSummary && idx === currentIdx;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setCurrentIdx(idx);
                if (status === 'finished') setReviewing(true);
              }}
              aria-label={`${t.trivia.questionOf} ${idx + 1}`}
              className={`retro-btn flex-1 h-11 rounded-md text-sm font-mono tabular-nums font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                isCurrent
                  ? 'bg-[var(--chip-active-bg)] text-[var(--chip-active-ink)]'
                  : answered
                  ? correct
                    ? 'bg-[#1a7f5a] text-[#fbf8ee]'
                    : 'bg-[#d62828] text-[#fbf8ee]'
                  : 'bg-[var(--bg-card)] text-[var(--ink)]'
              }`}
            >
              <span>{idx + 1}</span>
              {answered &&
                (correct ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ))}
            </button>
          );
        })}
      </div>

      {showSummary ? (
        <section className="retro-card rounded-md p-6 sm:p-8 space-y-6 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono font-bold text-[var(--ink-red)]">{t.trivia.finalScore}</p>
              <h2 className="mt-1 text-4xl font-bold text-[var(--ink)] font-mono tabular-nums">
                {score} / {questions.length}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)] max-w-md leading-relaxed">
                {score === 5
                  ? t.trivia.perfectMsg
                  : score >= 3
                  ? t.trivia.goodMsg
                  : t.trivia.keepGoingMsg}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#d62828] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.common.share}</span>
              </button>
              <button
                type="button"
                onClick={onGoToStats}
                className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#2554b0] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span>{t.trivia.viewStats}</span>
              </button>
            </div>
          </div>

          <div className="divide-y-2 divide-[var(--border-subtle)] border-t-2 border-[var(--border-subtle)] pt-2">
            {questions.map((q, idx) => {
              const ok = answers[idx] === q.correctIndex;
              return (
                <div key={q.id} className="py-4 flex items-start gap-4">
                  <div
                    className={`mt-0.5 w-7 h-7 rounded-sm border-2 border-[var(--border)] flex items-center justify-center shrink-0 ${
                      ok ? 'bg-[#1a7f5a] text-[#fbf8ee]' : 'bg-[#d62828] text-[#fbf8ee]'
                    }`}
                  >
                    {ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono font-semibold text-[var(--ink-subtle)]">
                      Q{idx + 1} · {t.trivia.categories[q.category]}
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-[var(--ink)]">{q.prompt}</p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <AdSlot
            variant="result"
            consent={adConsent}
            className="pt-4 border-t-2 border-dashed border-[var(--border-dashed)]"
          />
        </section>
      ) : (
        <section className="retro-card rounded-md p-6 sm:p-8 space-y-6 animate-fade-in-up">
          <div className="lcd-screen rounded-sm p-5">
            <div className="text-xs font-mono font-bold text-[var(--lcd-ink)]/80">
              {t.trivia.questionOf} {currentIdx + 1}/{questions.length} ·{' '}
              {t.trivia.categories[activeQ.category].toUpperCase()}
            </div>
            <h2
              className="mt-2 text-lg sm:text-xl font-bold text-[var(--lcd-ink)] leading-snug max-w-3xl"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {activeQ.prompt}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {activeQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === activeQ.correctIndex;

              let btnClass = 'bg-[var(--bg-card-alt)] text-[var(--ink)] hover:bg-[#f4a216]/30';
              if (isAnswered) {
                if (isCorrectOption) {
                  btnClass = 'bg-[#1a7f5a] text-[#fbf8ee]';
                } else if (isSelected) {
                  btnClass = 'bg-[#d62828] text-[#fbf8ee]';
                } else {
                  btnClass = 'bg-[var(--bg-card-soft)] text-[var(--ink-subtle)]';
                }
              }

              return (
                <button
                  key={`${activeQ.id}-${idx}`}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`retro-btn min-h-[60px] px-4 py-3.5 rounded-md text-left text-[15px] font-bold flex items-center justify-between gap-3 ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${btnClass}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs opacity-75 shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="truncate">{opt}</span>
                  </span>
                  {isAnswered && isCorrectOption && (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="pt-5 border-t-2 border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-5 animate-fade-in-up">
              <div className="flex items-center gap-4">
                {relatedPokemon && (
                  <div className="lcd-screen rounded-sm p-1.5 shrink-0">
                    <PokemonVisual pokemon={relatedPokemon} size="md" retroSprite />
                  </div>
                )}
                <div>
                  <div
                    className={`text-xs font-mono font-bold ${
                      selectedOption === activeQ.correctIndex
                        ? 'text-[var(--ink-green)]'
                        : 'text-[var(--ink-red)]'
                    }`}
                  >
                    {selectedOption === activeQ.correctIndex
                      ? t.trivia.correct
                      : t.trivia.incorrect}
                  </div>
                  <p className="mt-1 text-sm text-[var(--ink)] leading-relaxed max-w-xl">
                    {activeQ.explanation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="retro-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#2554b0] text-[#fbf8ee] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span>
                  {currentIdx < questions.length - 1 ? t.common.next : t.trivia.viewSummary}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
