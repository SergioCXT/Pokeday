import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ModeId, StoredProgress } from './types/quiz';
import {
  formatDateLocalized,
  generateDailyTrivia,
  getCountdownToMidnight,
  getDailyClassicTarget,
  getDailySilhouetteTarget,
  getDailyWordleTarget,
  getDayNumber,
  getTodayDateKey,
} from './utils/daily';
import { loadProgress, saveProgress } from './utils/storage';
import { ThemeMode, applyTheme, loadTheme, saveTheme } from './utils/theme';
import { useI18n } from './i18n/I18nContext';
import { SUPPORTED_LOCALES } from './i18n/types';
import { Header } from './components/Header';
import { ClassicMode } from './components/ClassicMode';
import { SilhouetteMode } from './components/SilhouetteMode';
import { WordleMode } from './components/WordleMode';
import { TriviaMode } from './components/TriviaMode';
import { StatsView } from './components/StatsView';
import { HowToPlayModal } from './components/HowToPlayModal';
import { AdSlot } from './components/AdSlot';
import { AdConsentBar } from './components/AdConsentBar';
import { HomeSeoContent } from './components/HomeSeoContent';
import { SeoPageView } from './components/SeoPageView';
import { NotFoundView } from './components/NotFoundView';
import { AdConsentState, loadAdConsent, saveAdConsent } from './utils/ads';
import { initAnalytics, trackEvent, trackPageView } from './utils/analytics';
import {
  ROUTE_PATHS,
  RouteId,
  applyDocumentSeo,
  normalizePathname,
  resolveRouteFromPath,
  withBase,
} from './utils/seo';
import { getRouteSeoMeta, isSpanish } from './data/seoContent';

export default function App() {
  const { locale, setLocale, t } = useI18n();
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [route, setRoute] = useState<RouteId>(() =>
    typeof window !== 'undefined' ? resolveRouteFromPath(window.location.pathname) : 'home'
  );
  const [todayKey, setTodayKey] = useState<string>(() => getTodayDateKey());
  const [countdown, setCountdown] = useState<string>(() => getCountdownToMidnight());
  const [activeMode, setActiveMode] = useState<ModeId>('classic');
  const [practiceRequest, setPracticeRequest] = useState<{ gen: number | null; token: number }>({
    gen: null,
    token: 0,
  });
  const [helpOpen, setHelpOpen] = useState(false);
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [adConsent, setAdConsent] = useState<AdConsentState>(() => loadAdConsent());
  const [consentBarOpen, setConsentBarOpen] = useState<boolean>(() => loadAdConsent() === null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigate = useCallback((rawPath: string) => {
    const normalized = normalizePathname(rawPath);
    if (typeof window !== 'undefined' && normalizePathname(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', withBase(normalized));
    }
    setRoute(resolveRouteFromPath(normalized));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Consent-gated analytics initialization
  useEffect(() => {
    initAnalytics(adConsent === 'accepted');
  }, [adConsent]);

  // Dynamic SEO metadata + structured data + pageview tracking
  useEffect(() => {
    if (route === 'not-found') {
      const es = isSpanish(locale);
      const title = es ? '404 — Página no encontrada | POKEDLE' : '404 — Page Not Found | POKEDLE';
      const description = es
        ? 'La página solicitada no existe. Vuelve al quiz diario de Pokémon.'
        : 'The requested page could not be found. Return to the daily Pokémon quiz.';
      const currentPath =
        typeof window !== 'undefined' ? window.location.pathname : '/404.html';
      applyDocumentSeo({
        title,
        description,
        path: currentPath,
        lang: locale,
        noindex: true,
      });
      trackPageView(currentPath, title);
      return;
    }

    const meta = getRouteSeoMeta(route, locale);
    const path = ROUTE_PATHS[route];
    applyDocumentSeo({
      title: meta.title,
      description: meta.description,
      path,
      lang: locale,
      breadcrumbs: meta.breadcrumbs,
      articleHeadline: meta.articleHeadline,
    });
    trackPageView(path, meta.title);
  }, [route, locale]);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const handleAcceptAds = () => {
    saveAdConsent('accepted');
    setAdConsent('accepted');
    setConsentBarOpen(false);
    notify(t.ads.prefsSaved);
  };

  const handleDeclineAds = () => {
    saveAdConsent('declined');
    setAdConsent('declined');
    setConsentBarOpen(false);
    notify(t.ads.adsDisabled);
  };

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const currentKey = getTodayDateKey();
      if (currentKey !== todayKey) {
        setTodayKey(currentKey);
      }
      setCountdown(getCountdownToMidnight());
    }, 1000);
    return () => window.clearInterval(id);
  }, [todayKey]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const dayNumber = useMemo(() => getDayNumber(todayKey), [todayKey]);
  const dateFormatted = useMemo(
    () => formatDateLocalized(todayKey, locale),
    [todayKey, locale]
  );
  const dailyClassicTarget = useMemo(() => getDailyClassicTarget(todayKey), [todayKey]);
  const dailySilhouetteTarget = useMemo(() => getDailySilhouetteTarget(todayKey), [todayKey]);
  const dailyWordleTarget = useMemo(
    () => getDailyWordleTarget(todayKey, locale),
    [todayKey, locale]
  );
  const dailyTrivia = useMemo(() => generateDailyTrivia(todayKey, locale), [todayKey, locale]);

  const classicRecord = progress.classic[todayKey] ?? {
    dateKey: todayKey,
    guessIds: [],
    status: 'playing' as const,
    targetId: dailyClassicTarget.id,
  };

  const silhouetteRecord = progress.silhouette[todayKey] ?? {
    dateKey: todayKey,
    guessIds: [],
    status: 'playing' as const,
    targetId: dailySilhouetteTarget.id,
  };

  const savedWordle = progress.wordle[todayKey];
  const wordleRecord =
    savedWordle && savedWordle.targetWord === dailyWordleTarget.word
      ? savedWordle
      : {
          dateKey: todayKey,
          targetId: dailyWordleTarget.pokemon.id,
          targetWord: dailyWordleTarget.word,
          guesses: [],
          status: 'playing' as const,
        };

  const triviaRecord = progress.trivia[todayKey] ?? {
    dateKey: todayKey,
    answers: Array(dailyTrivia.length).fill(-1),
    status: 'playing' as const,
    score: 0,
  };

  const handleGuessClassic = (pokemonId: number, won: boolean, lost: boolean) => {
    trackEvent('quiz_guess', { mode: 'classic', won, lost });
    if (won || lost) {
      trackEvent('quiz_complete', { mode: 'classic', result: won ? 'win' : 'loss' });
    }
    setProgress((prev) => {
      const existing = prev.classic[todayKey] ?? {
        dateKey: todayKey,
        guessIds: [],
        status: 'playing' as const,
        targetId: dailyClassicTarget.id,
      };
      if (existing.status !== 'playing' || existing.guessIds.includes(pokemonId)) return prev;
      const nextGuessIds = [...existing.guessIds, pokemonId];
      const nextStatus: 'playing' | 'won' | 'lost' = won ? 'won' : lost ? 'lost' : 'playing';
      const nextHistory = { ...prev.history };
      if (nextStatus !== 'playing') {
        nextHistory[todayKey] = {
          ...nextHistory[todayKey],
          classic: nextStatus,
          classicAttempts: nextGuessIds.length,
        };
      }
      return {
        ...prev,
        classic: {
          ...prev.classic,
          [todayKey]: {
            dateKey: todayKey,
            guessIds: nextGuessIds,
            status: nextStatus,
            targetId: dailyClassicTarget.id,
          },
        },
        history: nextHistory,
      };
    });
  };

  const handleGuessSilhouette = (pokemonId: number, won: boolean, lost: boolean) => {
    trackEvent('quiz_guess', { mode: 'silhouette', won, lost });
    if (won || lost) {
      trackEvent('quiz_complete', { mode: 'silhouette', result: won ? 'win' : 'loss' });
    }
    setProgress((prev) => {
      const existing = prev.silhouette[todayKey] ?? {
        dateKey: todayKey,
        guessIds: [],
        status: 'playing' as const,
        targetId: dailySilhouetteTarget.id,
      };
      if (existing.status !== 'playing' || existing.guessIds.includes(pokemonId)) return prev;
      const nextGuessIds = [...existing.guessIds, pokemonId];
      const nextStatus: 'playing' | 'won' | 'lost' = won ? 'won' : lost ? 'lost' : 'playing';
      const nextHistory = { ...prev.history };
      if (nextStatus !== 'playing') {
        nextHistory[todayKey] = {
          ...nextHistory[todayKey],
          silhouette: nextStatus,
          silhouetteAttempts: nextGuessIds.length,
        };
      }
      return {
        ...prev,
        silhouette: {
          ...prev.silhouette,
          [todayKey]: {
            dateKey: todayKey,
            guessIds: nextGuessIds,
            status: nextStatus,
            targetId: dailySilhouetteTarget.id,
          },
        },
        history: nextHistory,
      };
    });
  };

  const handleGuessWordle = (guessWord: string, won: boolean, lost: boolean) => {
    trackEvent('quiz_guess', { mode: 'wordle', won, lost });
    if (won || lost) {
      trackEvent('quiz_complete', { mode: 'wordle', result: won ? 'win' : 'loss' });
    }
    setProgress((prev) => {
      const prevRec = prev.wordle[todayKey];
      const existing =
        prevRec && prevRec.targetWord === dailyWordleTarget.word
          ? prevRec
          : {
              dateKey: todayKey,
              targetId: dailyWordleTarget.pokemon.id,
              targetWord: dailyWordleTarget.word,
              guesses: [],
              status: 'playing' as const,
            };
      if (existing.status !== 'playing') return prev;
      const nextGuesses = [...existing.guesses, guessWord];
      const nextStatus: 'playing' | 'won' | 'lost' = won ? 'won' : lost ? 'lost' : 'playing';
      const nextHistory = { ...prev.history };
      if (nextStatus !== 'playing') {
        nextHistory[todayKey] = {
          ...nextHistory[todayKey],
          wordle: nextStatus,
          wordleAttempts: nextGuesses.length,
        };
      }
      return {
        ...prev,
        wordle: {
          ...prev.wordle,
          [todayKey]: {
            dateKey: todayKey,
            targetId: dailyWordleTarget.pokemon.id,
            targetWord: dailyWordleTarget.word,
            guesses: nextGuesses,
            status: nextStatus,
          },
        },
        history: nextHistory,
      };
    });
  };

  const handleTriviaAnswer = (questionIndex: number, optionIndex: number) => {
    setProgress((prev) => {
      const existing = prev.trivia[todayKey] ?? {
        dateKey: todayKey,
        answers: Array(dailyTrivia.length).fill(-1),
        status: 'playing' as const,
        score: 0,
      };
      if (existing.answers[questionIndex] !== -1) return prev;
      const nextAnswers = [...existing.answers];
      nextAnswers[questionIndex] = optionIndex;
      const nextScore = nextAnswers.reduce((acc, ans, idx) => {
        return acc + (ans === dailyTrivia[idx]?.correctIndex ? 1 : 0);
      }, 0);
      const finished = nextAnswers.every((a) => a !== -1);
      if (finished) {
        trackEvent('trivia_complete', { score: nextScore, total: dailyTrivia.length });
      }
      const nextHistory = { ...prev.history };
      if (finished) {
        nextHistory[todayKey] = {
          ...nextHistory[todayKey],
          triviaScore: nextScore,
          triviaTotal: dailyTrivia.length,
        };
      }
      return {
        ...prev,
        trivia: {
          ...prev.trivia,
          [todayKey]: {
            dateKey: todayKey,
            answers: nextAnswers,
            status: finished ? 'finished' : 'playing',
            score: nextScore,
          },
        },
        history: nextHistory,
      };
    });
  };

  const handleSelectMode = (mode: ModeId, practiceGen?: number) => {
    setActiveMode(mode);
    if (practiceGen !== undefined) {
      setPracticeRequest((prev) => ({ gen: practiceGen, token: prev.token + 1 }));
    }
    if (route !== 'home') {
      navigate(ROUTE_PATHS.home);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFooterLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  const es = isSpanish(locale);
  const footerLinks = es
    ? [
        { path: ROUTE_PATHS['guias-pokemon'], label: 'Guías' },
        { path: ROUTE_PATHS['preguntas-pokemon'], label: 'Preguntas' },
        { path: ROUTE_PATHS.sobre, label: 'Sobre' },
        { path: ROUTE_PATHS.contacto, label: 'Contacto' },
        { path: ROUTE_PATHS.privacidad, label: 'Privacidad' },
      ]
    : [
        { path: ROUTE_PATHS['guias-pokemon'], label: 'Guides' },
        { path: ROUTE_PATHS['preguntas-pokemon'], label: 'Q&A' },
        { path: ROUTE_PATHS.sobre, label: 'About' },
        { path: ROUTE_PATHS.contacto, label: 'Contact' },
        { path: ROUTE_PATHS.privacidad, label: 'Privacy' },
      ];

  return (
    <div className="min-h-dvh flex flex-col text-[var(--ink)]">
      <Header
        activeMode={activeMode}
        onSelectMode={(m) => handleSelectMode(m)}
        onOpenHelp={() => setHelpOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="flex-1 w-full max-w-[1560px] mx-auto px-4 sm:px-6 flex justify-center items-start gap-5">
        <aside className="hidden min-[1500px]:block w-[160px] shrink-0 sticky top-24 pt-7">
          <AdSlot
            key={`sidebar-left-${route === 'home' ? `home-${activeMode}` : route}`}
            variant="sidebar"
            side="left"
            consent={adConsent}
          />
        </aside>

        <main className="flex-1 min-w-0 max-w-6xl w-full py-7 sm:py-9">
        {route === 'home' && (
          <>
            {activeMode === 'classic' && (
              <ClassicMode
                dayNumber={dayNumber}
                dateFormatted={dateFormatted}
                countdown={countdown}
                dailyTarget={dailyClassicTarget}
                guessIds={classicRecord.guessIds}
                status={classicRecord.status}
                onGuessDaily={handleGuessClassic}
                onNotify={notify}
                onGoToMode={(m) => handleSelectMode(m)}
                adConsent={adConsent}
                initialPracticeGen={practiceRequest.gen}
                practiceRequestToken={practiceRequest.token}
              />
            )}

            {activeMode === 'silhouette' && (
              <SilhouetteMode
                dayNumber={dayNumber}
                dateFormatted={dateFormatted}
                countdown={countdown}
                dailyTarget={dailySilhouetteTarget}
                guessIds={silhouetteRecord.guessIds}
                status={silhouetteRecord.status}
                soundEnabled={true}
                onGuessDaily={handleGuessSilhouette}
                onNotify={notify}
                onGoToTrivia={() => handleSelectMode('wordle')}
                adConsent={adConsent}
              />
            )}

            {activeMode === 'wordle' && (
              <WordleMode
                dayNumber={dayNumber}
                dateFormatted={dateFormatted}
                countdown={countdown}
                dailyTarget={dailyWordleTarget.pokemon}
                dailyWord={dailyWordleTarget.word}
                guesses={wordleRecord.guesses}
                status={wordleRecord.status}
                onGuessDaily={handleGuessWordle}
                onNotify={notify}
                onGoToTrivia={() => handleSelectMode('trivia')}
                adConsent={adConsent}
              />
            )}

            {activeMode === 'trivia' && (
              <TriviaMode
                dayNumber={dayNumber}
                dateFormatted={dateFormatted}
                countdown={countdown}
                questions={dailyTrivia}
                answers={triviaRecord.answers}
                status={triviaRecord.status}
                score={triviaRecord.score}
                soundEnabled={true}
                onAnswer={handleTriviaAnswer}
                onNotify={notify}
                onGoToStats={() => handleSelectMode('stats')}
                adConsent={adConsent}
              />
            )}

            {activeMode === 'stats' && (
              <StatsView
                dayNumber={dayNumber}
                todayKey={todayKey}
                progress={progress}
                onNotify={notify}
              />
            )}

            <AdSlot
              key={`footer-home-${activeMode}`}
              variant="footer"
              consent={adConsent}
              className="mt-8"
            />

            <HomeSeoContent onNavigate={navigate} />
          </>
        )}

        {route !== 'home' && route !== 'not-found' && (
          <>
            <SeoPageView
              route={route}
              onNavigate={navigate}
              onPlayMode={handleSelectMode}
            />
            <AdSlot
              key={`footer-page-${route}`}
              variant="footer"
              consent={adConsent}
              className="mt-8"
            />
          </>
        )}

        {route === 'not-found' && <NotFoundView onNavigate={navigate} />}
        </main>

        <aside className="hidden min-[1500px]:block w-[160px] shrink-0 sticky top-24 pt-7">
          <AdSlot
            key={`sidebar-right-${route === 'home' ? `home-${activeMode}` : route}`}
            variant="sidebar"
            side="right"
            consent={adConsent}
          />
        </aside>
      </div>

      <footer className="border-t-[3px] border-[var(--border)] bg-[var(--bg-footer)] mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4 text-xs text-[var(--ink-muted)] font-medium">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 font-mono font-bold">
              {footerLinks.map((item) => (
                <a
                  key={item.path}
                  href={withBase(item.path)}
                  onClick={(e) => handleFooterLink(e, item.path)}
                  className="text-[var(--ink)] hover:text-[var(--ink-red)] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0 font-mono font-bold">
              <div
                role="group"
                aria-label={t.common.language}
                className="flex items-center p-0.5 bg-[var(--bg-card-alt)] border-2 border-[var(--border)] rounded-sm"
              >
                {SUPPORTED_LOCALES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLocale(item.code)}
                    title={item.nativeName}
                    className={`px-2 py-1 text-[11px] rounded-xs transition-colors cursor-pointer ${
                      locale === item.code
                        ? 'bg-[#f4a216] text-[#1c1b18]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setConsentBarOpen(true)}
                className="text-[var(--ink)] hover:text-[var(--ink-red)] transition-colors cursor-pointer"
              >
                {t.common.privacy}
              </button>
            </div>
          </div>

          <p className="text-center md:text-left border-t border-[var(--border-subtle)] pt-3">
            {t.footer.disclaimer}
          </p>
        </div>
      </footer>

      <HowToPlayModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      <AdConsentBar
        visible={consentBarOpen}
        onAccept={handleAcceptAds}
        onDecline={handleDeclineAds}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`retro-card-sm fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-md bg-[#0e1013] text-[#f4a216] text-xs font-mono font-bold animate-fade-in-up ${
            consentBarOpen ? 'bottom-20' : 'bottom-5'
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
