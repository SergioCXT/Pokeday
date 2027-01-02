export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://pok-diario.ai.studio'
).replace(/\/+$/, '');

export type RouteId =
  | 'home'
  | 'quiz-pokemon'
  | 'trivia-pokemon'
  | 'preguntas-pokemon'
  | 'guias-pokemon'
  | 'gen-1'
  | 'gen-2'
  | 'gen-3'
  | 'gen-4'
  | 'gen-5'
  | 'gen-6'
  | 'gen-7'
  | 'gen-8'
  | 'gen-9'
  | 'sobre'
  | 'contacto'
  | 'privacidad'
  | 'not-found';

export const ROUTE_PATHS: Record<Exclude<RouteId, 'not-found'>, string> = {
  home: '/',
  'quiz-pokemon': '/quiz-pokemon/',
  'trivia-pokemon': '/trivia-pokemon/',
  'preguntas-pokemon': '/preguntas-pokemon/',
  'guias-pokemon': '/guias-pokemon/',
  'gen-1': '/generacion-1/',
  'gen-2': '/generacion-2/',
  'gen-3': '/generacion-3/',
  'gen-4': '/generacion-4/',
  'gen-5': '/generacion-5/',
  'gen-6': '/generacion-6/',
  'gen-7': '/generacion-7/',
  'gen-8': '/generacion-8/',
  'gen-9': '/generacion-9/',
  sobre: '/sobre/',
  contacto: '/contacto/',
  privacidad: '/privacidad/',
};

// Subpath the site is served from ('' at the domain root, '/Pokeday' on GitHub Pages).
const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function normalizePathname(pathname: string): string {
  let clean = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  const base = BASE_PATH.toLowerCase();
  if (base && (clean === base || clean.startsWith(`${base}/`))) {
    clean = clean.slice(base.length);
  }
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function resolveRouteFromPath(pathname: string): RouteId {
  const normalized = normalizePathname(pathname);
  for (const [id, path] of Object.entries(ROUTE_PATHS)) {
    if (path === normalized) {
      return id as RouteId;
    }
  }
  return 'not-found';
}

export function getGenerationFromRoute(route: RouteId): number | null {
  if (route.startsWith('gen-')) {
    const n = Number(route.replace('gen-', ''));
    if (n >= 1 && n <= 9) return n;
  }
  return null;
}

export function getCanonicalUrl(path: string): string {
  if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
    const isPreviewHost =
      window.location.hostname.includes('localhost') ||
      window.location.hostname.includes('127.0.0.1');
    const base = isPreviewHost ? SITE_URL : `${window.location.origin}${BASE_PATH}`;
    return `${base}${normalizePathname(path)}`;
  }
  return `${SITE_URL}${normalizePathname(path)}`;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyDocumentSeo(params: {
  title: string;
  description: string;
  path: string;
  lang: string;
  noindex?: boolean;
  breadcrumbs?: { name: string; path: string }[];
  articleHeadline?: string;
}): void {
  if (typeof document === 'undefined') return;
  const canonical = getCanonicalUrl(params.path);
  const ogImage = `${SITE_URL}/src/assets/images/retro_pokedex_hero_1798616583053.jpg`;

  document.documentElement.lang = params.lang;
  document.title = params.title;

  upsertMeta('meta[name="description"]', 'name', 'description', params.description);
  upsertMeta(
    'meta[name="robots"]',
    'name',
    'robots',
    params.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
  );
  upsertCanonical(canonical);

  upsertMeta('meta[property="og:title"]', 'property', 'og:title', params.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', params.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'POKEDLE');
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', params.articleHeadline ? 'article' : 'website');

  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', params.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', params.description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  // Inject dynamic structured data (WebPage + BreadcrumbList + optional Article)
  const existingLd = document.getElementById('dynamic-jsonld');
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: params.title,
      description: params.description,
      inLanguage: params.lang,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
    },
  ];

  if (params.breadcrumbs && params.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: params.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: getCanonicalUrl(crumb.path),
      })),
    });
  }

  if (params.articleHeadline) {
    graph.push({
      '@type': 'Article',
      headline: params.articleHeadline,
      description: params.description,
      mainEntityOfPage: canonical,
      inLanguage: params.lang,
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      image: ogImage,
    });
  }

  const ldText = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });

  if (existingLd) {
    existingLd.textContent = ldText;
  } else {
    const script = document.createElement('script');
    script.id = 'dynamic-jsonld';
    script.type = 'application/ld+json';
    script.textContent = ldText;
    document.head.appendChild(script);
  }
}
