import { Home } from 'lucide-react';
import { isSpanish } from '../data/seoContent';
import { useI18n } from '../i18n/I18nContext';
import { ROUTE_PATHS } from '../utils/seo';

interface NotFoundViewProps {
  onNavigate: (path: string) => void;
}

export function NotFoundView({ onNavigate }: NotFoundViewProps) {
  const { locale } = useI18n();
  const es = isSpanish(locale);

  return (
    <section className="retro-card rounded-md p-8 sm:p-10 text-center max-w-xl mx-auto space-y-4">
      <p className="text-xs font-mono font-bold text-[var(--ink-red)] uppercase">
        ERROR 404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">
        {es ? 'Página no encontrada' : 'Page not found'}
      </h1>
      <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
        {es
          ? 'La entrada de la Pokédex que buscas no existe o cambió de dirección. Vuelve al reto diario para seguir jugando.'
          : 'The Pokédex page you requested does not exist or has moved. Head back to the daily quiz to keep playing.'}
      </p>
      <div className="pt-2">
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigate(ROUTE_PATHS.home);
          }}
          className="retro-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#c82323] text-[#fbf8ee] text-xs font-bold"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{es ? 'Volver al inicio' : 'Back to Home'}</span>
        </a>
      </div>
    </section>
  );
}
