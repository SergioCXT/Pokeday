import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Mail, Play, ShieldCheck } from 'lucide-react';
import {
  GENERATION_EDITOR_DATA,
  computeGenerationStats,
  getGuidesContent,
  getQuestionsContent,
  getRouteSeoMeta,
  isSpanish,
} from '../data/seoContent';
import { POKEMON_LIST } from '../data/pokemonData';
import { getLocalizedPokemonMeta, getTypeLabel } from '../i18n/pokemonLabels';
import { useI18n } from '../i18n/I18nContext';
import { ModeId } from '../types/quiz';
import { ROUTE_PATHS, RouteId, getGenerationFromRoute, withBase } from '../utils/seo';
import { PokemonVisual } from './PokemonVisual';

interface SeoPageViewProps {
  route: Exclude<RouteId, 'home' | 'not-found'>;
  onNavigate: (path: string) => void;
  onPlayMode: (mode: ModeId, practiceGen?: number) => void;
}

export function SeoPageView({ route, onNavigate, onPlayMode }: SeoPageViewProps) {
  const { locale, t, intlLocale } = useI18n();
  const es = isSpanish(locale);
  const meta = getRouteSeoMeta(route, locale);
  const genNumber = getGenerationFromRoute(route);
  const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="space-y-6">
      {/* Visible Breadcrumbs */}
      <nav aria-label={es ? 'Ruta de navegación' : 'Breadcrumb'} className="text-xs font-mono font-semibold text-[var(--ink-subtle)]">
        <ol className="flex flex-wrap items-center gap-2">
          {meta.breadcrumbs.map((crumb, idx) => {
            const isLast = idx === meta.breadcrumbs.length - 1;
            return (
              <li key={crumb.path} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {isLast ? (
                  <span className="text-[var(--ink)] font-bold">{crumb.name}</span>
                ) : (
                  <a
                    href={withBase(crumb.path)}
                    onClick={(e) => handleLink(e, crumb.path)}
                    className="hover:text-[var(--ink-red)] underline decoration-[var(--border-dashed)] underline-offset-2"
                  >
                    {crumb.name}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Quiz Pokemon Hub */}
      {route === 'quiz-pokemon' && (
        <div className="retro-card rounded-md p-6 sm:p-8 space-y-6">
          <header className="max-w-3xl space-y-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
              {es ? 'Quiz Pokémon Diario y Práctica (Gen 1–9)' : 'Daily & Practice Pokémon Quiz (Gen 1–9)'}
            </h1>
            <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
              {es
                ? `Pon a prueba tu memoria con las ${POKEMON_LIST.length.toLocaleString(intlLocale)} especies de la Pokédex Nacional. Cada jornada tienes un objetivo secreto compartido en el modo Clásico y otro en el modo Silueta, además de práctica ilimitada filtrable por generación.`
                : `Put your memory to the test across all ${POKEMON_LIST.length.toLocaleString(intlLocale)} National Pokédex species. Play a fresh shared target daily in both Classic and Silhouette modes, or drill unlimited rounds filtered by generation.`}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onPlayMode('classic')}
                className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#c82323] hover:bg-[#dc2c2c] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{es ? 'Jugar modo Clásico' : 'Play Classic Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => onPlayMode('silhouette')}
                className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#2554b0] hover:bg-[#2f63c7] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span>{es ? 'Jugar Silueta' : 'Play Silhouette'}</span>
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-soft)] p-5">
              <h2 className="text-base font-bold text-[var(--ink)]">
                {es ? 'Deducción por atributos (Clásico)' : 'Attribute Deduction (Classic)'}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">
                {es
                  ? 'Cada intento compara siete datos objetivos: Tipo 1, Tipo 2, Generación, Color, Etapa evolutiva, Altura y Peso. Además dispones de tres iconos opcionales de pista si decides usarlos.'
                  : 'Every guess compares seven objective fields: Type 1, Type 2, Generation, Color, Evolution Stage, Height, and Weight, plus three optional hint icons whenever you want them.'}
              </p>
            </section>
            <section className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-soft)] p-5">
              <h2 className="text-base font-bold text-[var(--ink)]">
                {es ? 'Adivina el Pokémon (Silueta)' : 'Who’s That Pokémon (Silhouette)'}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">
                {es
                  ? 'Identifica el contorno de la criatura antes de agotar tus intentos. Puedes alternar entre sprites clásicos de píxel y arte oficial en HD en cualquier momento sin penalización.'
                  : 'Identify the creature strictly from its outline before running out of guesses. Toggle between retro pixel sprites and official HD artwork anytime.'}
              </p>
            </section>
          </div>
        </div>
      )}

      {/* Trivia Pokemon Hub */}
      {route === 'trivia-pokemon' && (
        <div className="retro-card rounded-md p-6 sm:p-8 space-y-6">
          <header className="max-w-3xl space-y-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
              {es ? 'Trivia Pokémon Diaria' : 'Daily Pokémon Trivia'}
            </h1>
            <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
              {es
                ? 'Cinco preguntas nuevas cada día basadas directamente en la base de datos de las 9 generaciones. A diferencia de los cuestionarios estáticos, las opciones cambian cada jornada a medianoche.'
                : 'Five fresh questions every day generated straight from verified data across all 9 generations, resetting automatically at midnight.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onPlayMode('trivia')}
                className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#c82323] hover:bg-[#dc2c2c] text-[#fbf8ee] text-xs font-bold cursor-pointer"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{es ? 'Jugar Trivia de hoy' : 'Play Today’s Trivia'}</span>
              </button>
              <a
                href={withBase(ROUTE_PATHS['preguntas-pokemon'])}
                onClick={(e) => handleLink(e, ROUTE_PATHS['preguntas-pokemon'])}
                className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--bg-card-alt)] text-[var(--ink)] text-xs font-bold"
              >
                <span>{es ? 'Ver 12 preguntas con respuesta' : 'Browse 12 Q&As'}</span>
              </a>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(es
              ? [
                  { t: 'Tipos y debilidades', d: 'Adivina tipos elementales y combinaciones poco comunes de cada región.' },
                  { t: 'Categorías y movimientos', d: 'Relaciona ataques característicos y títulos de la Pokédex con su especie.' },
                  { t: 'Medidas y generaciones', d: 'Pon a prueba tu memoria sobre pesos, alturas y el año de cada región.' },
                ]
              : [
                  { t: 'Types & pairings', d: 'Test elemental types and rare dual-type combinations across regions.' },
                  { t: 'Categories & moves', d: 'Match signature moves and official Pokédex classifications to the right species.' },
                  { t: 'Sizes & generations', d: 'Recall heights, weights, and which generation introduced each species.' },
                ]
            ).map((card) => (
              <div key={card.t} className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-soft)] p-4">
                <h2 className="text-sm font-bold text-[var(--ink)]">{card.t}</h2>
                <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed">{card.d}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* Preguntas Pokemon Page */}
      {route === 'preguntas-pokemon' && (
        <div className="retro-card rounded-md p-6 sm:p-8 space-y-6">
          <header className="max-w-3xl space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
              {es ? 'Preguntas de Pokémon con respuestas verificadas' : 'Pokémon Questions & Verified Answers'}
            </h1>
            <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
              {es
                ? 'Colección de 12 preguntas útiles para repasar datos clave de las generaciones 1 a 9 antes de afrontar la Trivia diaria.'
                : 'A curated set of 12 verified questions covering core facts from Generations 1 through 9 to sharpen your daily Trivia score.'}
            </p>
          </header>

          <div className="divide-y-2 divide-[var(--border-subtle)]">
            {getQuestionsContent(locale).map((item) => (
              <details key={item.id} className="group py-3.5" open>
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-[var(--ink-red)]">
                      {item.category}
                    </span>
                    <h2 className="mt-0.5 text-sm sm:text-base font-bold text-[var(--ink)] group-hover:text-[var(--ink-red)] transition-colors">
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 mt-1 text-[var(--ink-subtle)] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="mt-2 pl-0 sm:pl-1 text-sm text-[var(--ink-muted)] space-y-1">
                  <p className="font-bold text-[var(--ink-green)]">{item.answer}</p>
                  <p className="leading-relaxed">{item.explanation}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onPlayMode('trivia')}
              className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#c82323] text-[#fbf8ee] text-xs font-bold cursor-pointer"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{es ? 'Ir a la Trivia diaria' : 'Play Daily Trivia'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Guias Pokemon Page */}
      {route === 'guias-pokemon' && (() => {
        const guides = getGuidesContent(locale);
        return (
          <div className="space-y-6">
            <header className="retro-card rounded-md p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                {es ? 'Guías Pokémon y Estrategias del Quiz' : 'Pokémon Quiz Guides & Strategies'}
              </h1>
              <p className="mt-2 text-[15px] text-[var(--ink-muted)] max-w-3xl leading-relaxed">
                {es
                  ? 'Artículos originales pensados para aficionados que quieren reconocer siluetas con más rapidez, entender las 9 generaciones y mejorar sus rachas.'
                  : 'Original articles designed to help fans read silhouettes faster, understand all 9 generations, and build longer daily streaks.'}
              </p>
            </header>

            {guides.articles.map((article) => (
              <section key={article.id} className="retro-card rounded-md p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-[var(--ink-subtle)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--ink-red)]" aria-hidden="true" />
                  <span>
                    {article.readMinutes} {es ? 'min de lectura' : 'min read'}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[var(--ink)]">{article.title}</h2>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{article.summary}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {article.sections.map((sec) => (
                    <div key={sec.heading} className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-soft)] p-4 space-y-2">
                      <h3 className="text-sm font-bold text-[var(--ink)]">{sec.heading}</h3>
                      {sec.paragraphs.map((p, i) => (
                        <p key={i} className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="retro-card rounded-md p-6 bg-[var(--bg-card-alt)]">
              <h2 className="text-base font-bold text-[var(--ink)]">{guides.upcomingTitle}</h2>
              <ul className="mt-3 list-disc list-inside space-y-1.5 text-sm text-[var(--ink-muted)]">
                {guides.upcomingItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>
        );
      })()}

      {/* Dedicated Generation Pages (1-9) with real computed stats */}
      {genNumber !== null && (() => {
        const ed = GENERATION_EDITOR_DATA.find((e) => e.gen === genNumber)!;
        const stats = computeGenerationStats(genNumber);
        const region = es ? ed.regionEs : ed.regionEn;
        const tallestMeta = getLocalizedPokemonMeta(stats.tallest, locale);
        const heaviestMeta = getLocalizedPokemonMeta(stats.heaviest, locale);
        const prevGen = genNumber > 1 ? genNumber - 1 : null;
        const nextGen = genNumber < 9 ? genNumber + 1 : null;

        return (
          <div className="space-y-6">
            <section className="retro-card rounded-md p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-mono font-bold text-[var(--ink-red)] uppercase">
                    {es ? `Generación ${genNumber} · Año ${ed.year}` : `Generation ${genNumber} · ${ed.year}`}
                  </p>
                  <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                    {es ? `Pokémon de ${region} (G${genNumber})` : `${region} Pokémon (Gen ${genNumber})`}
                  </h1>
                  <p className="mt-1 text-xs font-mono font-semibold text-[var(--ink-subtle)]">
                    #{String(stats.minId).padStart(4, '0')} – #{String(stats.maxId).padStart(4, '0')} · {es ? ed.gamesEs : ed.gamesEn}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onPlayMode('classic', genNumber)}
                  className="retro-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#c82323] hover:bg-[#dc2c2c] text-[#fbf8ee] text-xs font-bold cursor-pointer shrink-0"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{es ? `Practicar G${genNumber}` : `Practice Gen ${genNumber}`}</span>
                </button>
              </div>

              <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed max-w-3xl">
                {es ? ed.summaryEs : ed.summaryEn}
              </p>

              {/* Verified Data Metrics Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-4">
                  <div className="text-[11px] font-mono font-bold text-[var(--ink-subtle)] uppercase">
                    {es ? 'Total especies' : 'Total species'}
                  </div>
                  <div className="mt-1 text-2xl font-mono font-bold tabular-nums text-[var(--ink)]">
                    {stats.count}
                  </div>
                </div>
                <div className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-4">
                  <div className="text-[11px] font-mono font-bold text-[var(--ink-subtle)] uppercase">
                    {es ? 'Doble tipo' : 'Dual-type'}
                  </div>
                  <div className="mt-1 text-2xl font-mono font-bold tabular-nums text-[var(--ink)]">
                    {stats.dualTypeCount}
                  </div>
                </div>
                <div className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-4">
                  <div className="text-[11px] font-mono font-bold text-[var(--ink-subtle)] uppercase">
                    {es ? 'Más alto' : 'Tallest'}
                  </div>
                  <div className="mt-1 text-base font-bold text-[var(--ink)] truncate">
                    {tallestMeta.name}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-[var(--ink-subtle)]">
                    {stats.tallest.height.toFixed(1)} m
                  </div>
                </div>
                <div className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-4">
                  <div className="text-[11px] font-mono font-bold text-[var(--ink-subtle)] uppercase">
                    {es ? 'Más pesado' : 'Heaviest'}
                  </div>
                  <div className="mt-1 text-base font-bold text-[var(--ink)] truncate">
                    {heaviestMeta.name}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-[var(--ink-subtle)]">
                    {stats.heaviest.weight.toFixed(1)} kg
                  </div>
                </div>
              </div>

              {/* Editorial analysis & top types */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
                <div className="lg:col-span-7 space-y-3">
                  <h2 className="text-base font-bold text-[var(--ink)]">
                    {es ? `Claves para acertar G${genNumber} en el quiz` : `Tips for Gen ${genNumber} in the quiz`}
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {es ? ed.focusEs : ed.focusEn}
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {es ? ed.curiosityEs : ed.curiosityEn}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-soft)] p-4 space-y-2.5">
                  <h2 className="text-xs font-mono font-bold uppercase text-[var(--ink)]">
                    {es ? 'Tipos más frecuentes en la región' : 'Most common regional types'}
                  </h2>
                  <ul className="space-y-2">
                    {stats.topTypes.map((entry) => {
                      const pct = Math.round((entry.count / stats.count) * 100);
                      return (
                        <li key={entry.type} className="space-y-1">
                          <div className="flex justify-between text-xs font-bold text-[var(--ink)]">
                            <span>{getTypeLabel(entry.type, locale, t.common.none)}</span>
                            <span className="font-mono tabular-nums">{entry.count}</span>
                          </div>
                          <div className="h-2 rounded-xs bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden">
                            <div
                              className="h-full bg-[#c82323]"
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="pt-1 text-xs font-mono text-[var(--ink-subtle)]">
                    {es ? 'Legendarios / singulares registrados:' : 'Legendary / mythical entries:'}{' '}
                    <strong className="text-[var(--ink)]">{stats.legendaryCount}</strong>
                  </p>
                </div>
              </div>
            </section>

            {/* Sample Species Grid */}
            <section className="retro-card rounded-md p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[var(--ink)]">
                {es ? `Especies representativas de ${region}` : `Representative ${region} Pokémon`}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {stats.samples.map((p) => {
                  const pMeta = getLocalizedPokemonMeta(p, locale);
                  return (
                    <div
                      key={p.id}
                      className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-3 flex flex-col items-center text-center"
                    >
                      <PokemonVisual pokemon={p} size="md" retroSprite={false} />
                      <div className="mt-2 text-xs font-bold text-[var(--ink)] truncate w-full">
                        {pMeta.name}
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-[var(--ink-subtle)]">
                        #{String(p.id).padStart(4, '0')}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Prev / Next Generation navigation */}
              <div className="pt-4 border-t-2 border-dashed border-[var(--border-dashed)] flex items-center justify-between gap-4 text-xs font-mono font-bold">
                {prevGen ? (
                  <a
                    href={withBase(ROUTE_PATHS[`gen-${prevGen}` as Exclude<RouteId, 'not-found'>])}
                    onClick={(e) =>
                      handleLink(e, ROUTE_PATHS[`gen-${prevGen}` as Exclude<RouteId, 'not-found'>])
                    }
                    className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--ink-red)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{es ? `Generación ${prevGen}` : `Generation ${prevGen}`}</span>
                  </a>
                ) : (
                  <span />
                )}
                {nextGen && (
                  <a
                    href={withBase(ROUTE_PATHS[`gen-${nextGen}` as Exclude<RouteId, 'not-found'>])}
                    onClick={(e) =>
                      handleLink(e, ROUTE_PATHS[`gen-${nextGen}` as Exclude<RouteId, 'not-found'>])
                    }
                    className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--ink-red)]"
                  >
                    <span>{es ? `Generación ${nextGen}` : `Generation ${nextGen}`}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </section>
          </div>
        );
      })()}

      {/* Trust: About */}
      {route === 'sobre' && (
        <section className="retro-card rounded-md p-6 sm:p-8 space-y-4 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            {es ? 'Sobre POKEDAY (PokéDiario)' : 'About POKEDAY'}
          </h1>
          <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
            {es
              ? 'POKEDAY (conocido también en español como PokéDiario) nació para ofrecer un reto diario rápido, limpio y nostálgico inspirado en las enciclopedias portátiles de finales de los años noventa.'
              : 'POKEDAY was built to offer a fast, uncluttered daily challenge inspired by late-1990s handheld encyclopedias.'}
          </p>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {es
              ? 'El juego reúne datos estructurados de las 1.025 especies oficiales de las generaciones 1 a 9 (tipos, altura, peso, color, hábitat, etapa evolutiva y pista descriptiva) disponibles en inglés, español, francés y portugués.'
              : 'It brings together structured data for all 1,025 species across Generations 1 through 9—types, height, weight, color, habitat, evolution stage, and descriptive clues—available in English, Spanish, French, and Portuguese.'}
          </p>
          <div className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-4 flex gap-3 items-start">
            <ShieldCheck className="h-5 w-5 text-[var(--ink-green)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[var(--ink)] leading-relaxed">
              {es
                ? 'Aviso de independencia: este es un proyecto de fans no oficial. Pokémon y los nombres de sus personajes son marcas registradas de Nintendo, Game Freak y The Pokémon Company.'
                : 'Independence notice: This is an unofficial fan-made project. Pokémon and character names are trademarks of Nintendo, Game Freak, and The Pokémon Company.'}
            </p>
          </div>
        </section>
      )}

      {/* Trust: Contact */}
      {route === 'contacto' && (
        <section className="retro-card rounded-md p-6 sm:p-8 space-y-4 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            {es ? 'Contacto' : 'Contact'}
          </h1>
          <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
            {es
              ? 'Si detectas algún dato incorrecto en la Pokédex, quieres sugerir nuevas preguntas o tienes dudas sobre el funcionamiento del quiz diario, puedes escribir al equipo del proyecto.'
              : 'If you spot an inaccurate Pokédex entry, want to suggest new trivia questions, or have feedback about the daily quiz, reach out to the maintainer.'}
          </p>
          {contactEmail ? (
            <div className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-alt)] p-4 flex items-center gap-3">
              <Mail className="h-5 w-5 text-[var(--ink-red)] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${contactEmail}`}
                className="font-mono font-bold text-sm text-[var(--ink)] hover:text-[var(--ink-red)] underline underline-offset-4"
              >
                {contactEmail}
              </a>
            </div>
          ) : (
            <div className="rounded-md border-2 border-dashed border-[var(--border-dashed)] bg-[var(--bg-card-soft)] p-4 text-sm text-[var(--ink-muted)]">
              {es
                ? 'El correo público de contacto aún no está configurado en las variables de entorno del despliegue (VITE_CONTACT_EMAIL). Añádelo antes de enviar el sitio a revisión.'
                : 'No public contact email is configured yet. Set the VITE_CONTACT_EMAIL environment variable before publishing or submitting for review.'}
            </div>
          )}
        </section>
      )}

      {/* Trust: Privacy */}
      {route === 'privacidad' && (
        <section className="retro-card rounded-md p-6 sm:p-8 space-y-4 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            {es ? 'Política de Privacidad y Cookies' : 'Privacy Policy & Cookies'}
          </h1>
          <div className="space-y-4 text-sm text-[var(--ink-muted)] leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">
                {es ? '1. Almacenamiento local (localStorage)' : '1. Local storage (localStorage)'}
              </h2>
              <p className="mt-1">
                {es
                  ? 'POKEDAY guarda tus intentos diarios, rachas, idioma, tema visual y elección de consentimiento exclusivamente en el almacenamiento local de tu navegador. No creamos cuentas de usuario.'
                  : 'POKEDAY stores your daily guesses, streaks, language, theme preference, and consent choice solely in your browser’s localStorage. No user accounts are created.'}
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">
                {es ? '2. Publicidad (Google AdSense)' : '2. Advertising (Google AdSense)'}
              </h2>
              <p className="mt-1">
                {es
                  ? 'Cuando el usuario acepta el aviso de cookies y publicidad, este sitio puede mostrar anuncios mediante Google AdSense. Puedes cambiar tu preferencia en cualquier momento desde el enlace de privacidad en el pie de página.'
                  : 'When advertising consent is granted, this site may serve ads via Google AdSense. You can update your preference anytime from the privacy link in the footer.'}
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">
                {es ? '3. Analítica opcional (GA4)' : '3. Optional analytics (GA4)'}
              </h2>
              <p className="mt-1">
                {es
                  ? 'La medición de tráfico mediante Google Analytics 4 solo se activa si el propietario configura un ID válido (VITE_GA4_MEASUREMENT_ID) y únicamente después de que aceptes el consentimiento.'
                  : 'Traffic measurement with Google Analytics 4 activates only when a valid measurement ID (VITE_GA4_MEASUREMENT_ID) is configured and only after you accept consent.'}
              </p>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
