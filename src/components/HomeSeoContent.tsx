import { BookOpen, ChevronDown, Compass, HelpCircle } from 'lucide-react';
import { GENERATION_COUNTS } from '../data/pokemonData';
import { GENERATION_EDITOR_DATA, getHomeSeoContent, isSpanish } from '../data/seoContent';
import { useI18n } from '../i18n/I18nContext';
import { ROUTE_PATHS, RouteId, withBase } from '../utils/seo';

interface HomeSeoContentProps {
  onNavigate: (path: string) => void;
}

export function HomeSeoContent({ onNavigate }: HomeSeoContentProps) {
  const { locale } = useI18n();
  const es = isSpanish(locale);
  const content = getHomeSeoContent(locale);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const mainLinks = es
    ? [
        { path: ROUTE_PATHS['quiz-pokemon'], label: 'Quiz Pokémon (Clásico y Silueta)' },
        { path: ROUTE_PATHS['trivia-pokemon'], label: 'Trivia Pokémon Diaria' },
        { path: ROUTE_PATHS['preguntas-pokemon'], label: 'Preguntas de Pokémon con respuestas' },
        { path: ROUTE_PATHS['guias-pokemon'], label: 'Guías y estrategias de juego' },
      ]
    : [
        { path: ROUTE_PATHS['quiz-pokemon'], label: 'Pokémon Quiz (Classic & Silhouette)' },
        { path: ROUTE_PATHS['trivia-pokemon'], label: 'Daily Pokémon Trivia' },
        { path: ROUTE_PATHS['preguntas-pokemon'], label: 'Verified Pokémon Q&A' },
        { path: ROUTE_PATHS['guias-pokemon'], label: 'Strategy & Generation Guides' },
      ];

  return (
    <section
      aria-labelledby="home-seo-heading"
      className="mt-10 space-y-6 text-[var(--ink)]"
    >
      {/* Editorial overview block */}
      <article className="retro-card rounded-md p-6 sm:p-7 space-y-6">
        <div className="max-w-3xl">
          <p className="text-xs font-mono font-bold text-[var(--ink-red)] uppercase tracking-wide">
            {content.eyebrow}
          </p>
          <h2
            id="home-seo-heading"
            className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] leading-snug"
          >
            {content.heading}
          </h2>
          <p className="mt-3 text-[15px] text-[var(--ink-muted)] leading-relaxed">
            {content.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {content.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-md border-2 border-[var(--border)] bg-[var(--bg-card-soft)] p-4 sm:p-5"
            >
              <h3 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Crawlable internal links */}
        <div className="pt-4 border-t-2 border-dashed border-[var(--border-dashed)] grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <h3 className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--ink)]">
              <BookOpen className="h-3.5 w-3.5 text-[var(--ink-red)]" aria-hidden="true" />
              <span>{content.linksHeading}</span>
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {mainLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={withBase(item.path)}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="inline-flex items-center text-[var(--ink)] hover:text-[var(--ink-red)] underline decoration-[var(--border-dashed)] hover:decoration-[var(--ink-red)] underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[var(--ink)]">
              <Compass className="h-3.5 w-3.5 text-[var(--ink-red)]" aria-hidden="true" />
              <span>{content.genLinksHeading}</span>
            </h3>
            <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {GENERATION_EDITOR_DATA.map((ed) => {
                const routeKey = `gen-${ed.gen}` as Exclude<RouteId, 'not-found'>;
                const path = ROUTE_PATHS[routeKey];
                const region = es ? ed.regionEs : ed.regionEn;
                const count = GENERATION_COUNTS[ed.gen] ?? 0;
                return (
                  <li key={ed.gen}>
                    <a
                      href={withBase(path)}
                      onClick={(e) => handleLinkClick(e, path)}
                      className="flex flex-col rounded-sm border-2 border-[var(--border)] bg-[var(--bg-card-alt)] hover:bg-[#f4a216]/25 px-3 py-2 transition-colors"
                    >
                      <span className="text-xs font-mono font-bold text-[var(--ink)]">
                        G{ed.gen} · {region}
                      </span>
                      <span className="text-[11px] text-[var(--ink-subtle)] font-mono tabular-nums">
                        {count} Pokémon ({ed.year})
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </article>

      {/* Accessible FAQ Accordion */}
      <div className="retro-card rounded-md p-6 sm:p-7">
        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[var(--ink)]">
          <HelpCircle className="h-5 w-5 text-[var(--ink-red)] shrink-0" aria-hidden="true" />
          <span>{content.faqHeading}</span>
        </h2>
        <div className="mt-4 divide-y-2 divide-[var(--border-subtle)]">
          {content.faqs.map((faq) => (
            <details key={faq.question} className="group py-3">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-sm sm:text-[15px] text-[var(--ink)] hover:text-[var(--ink-red)] transition-colors">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed pr-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
