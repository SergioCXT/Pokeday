import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface StaticPageMeta {
  routePath: string;
  title: string;
  description: string;
  h1: string;
  body: string;
  breadcrumbs: {name: string; path: string}[];
  noindex?: boolean;
  outputFile?: string;
}

const REGION_BY_GEN: Record<number, {name: string; year: number}> = {
  1: {name: 'Kanto', year: 1996},
  2: {name: 'Johto', year: 1999},
  3: {name: 'Hoenn', year: 2002},
  4: {name: 'Sinnoh', year: 2006},
  5: {name: 'Unova / Teselia', year: 2010},
  6: {name: 'Kalos', year: 2013},
  7: {name: 'Alola', year: 2016},
  8: {name: 'Galar', year: 2019},
  9: {name: 'Paldea', year: 2022},
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStaticPages(rootDir: string, siteUrl: string): StaticPageMeta[] {
  const genCounts: Record<number, number> = {};
  try {
    const rawPath = path.resolve(rootDir, 'src/data/fullPokedex.json');
    if (fs.existsSync(rawPath)) {
      const data = JSON.parse(fs.readFileSync(rawPath, 'utf-8')) as unknown[][];
      for (const row of data) {
        const gen = Number(row[4]);
        genCounts[gen] = (genCounts[gen] ?? 0) + 1;
      }
    }
  } catch {
    // Fallback counts ignored if file unreadable
  }

  const homeCrumb = {name: 'Home', path: '/'};
  const pages: StaticPageMeta[] = [
    {
      routePath: '/quiz-pokemon/',
      title: 'Pokémon Quiz Online | Classic & Silhouette Modes — POKEDAY',
      description:
        'Explore how the daily and practice Pokémon quiz works: deduce any of the 1,025 species using types, color, stage, height, and weight.',
      h1: 'Daily & Practice Pokémon Quiz (Gen 1–9)',
      body: 'Guess any of the 1,025 National Pokédex species using color-coded Type, Generation, Color, Evolution Stage, Height, and Weight clues, or play Silhouette mode with retro pixel and HD artwork toggles.',
      breadcrumbs: [homeCrumb, {name: 'Pokémon Quiz', path: '/quiz-pokemon/'}],
    },
    {
      routePath: '/trivia-pokemon/',
      title: 'Daily Pokémon Trivia | Questions from Gen 1–9 — POKEDAY',
      description:
        'Test your Pokémon knowledge with 5 fresh daily trivia questions covering types, regions, categories, signature moves, and Pokédex stats.',
      h1: 'Daily Pokémon Trivia',
      body: 'Every day at midnight, 5 fresh trivia questions are generated directly from verified Pokédex data across Generations 1 through 9.',
      breadcrumbs: [homeCrumb, {name: 'Pokémon Trivia', path: '/trivia-pokemon/'}],
    },
    {
      routePath: '/preguntas-pokemon/',
      title: 'Pokémon Questions & Answers | Verified Gen 1–9 Facts — POKEDAY',
      description:
        'Review 12 verified Pokémon questions and answers covering regions, types, Pokédex records, and Generations 1 through 9.',
      h1: 'Pokémon Questions & Verified Answers',
      body: 'Study 12 verified questions spanning Kanto through Paldea, including generation sizes, type debuts, Pokédex records, and daily quiz strategy.',
      breadcrumbs: [homeCrumb, {name: 'Pokémon Questions', path: '/preguntas-pokemon/'}],
    },
    {
      routePath: '/guias-pokemon/',
      title: 'Pokémon Quiz Guides | Silhouettes, Gens & Strategy — POKEDAY',
      description:
        'Read practical guides on silhouette recognition, all 9 generations from Kanto to Paldea, and faster Classic deduction strategies.',
      h1: 'Pokémon Quiz Guides & Strategies',
      body: 'Original guides covering how to read silhouettes accurately, an overview of all 9 generations (1996–2022), and tips for solving Classic mode in fewer guesses.',
      breadcrumbs: [homeCrumb, {name: 'Guides', path: '/guias-pokemon/'}],
    },
    {
      routePath: '/sobre/',
      title: 'About POKEDAY | Independent Fan Project',
      description:
        'Learn how POKEDAY organizes all 9 Pokémon generations, keeps gameplay free with no sign-up, and operates as an independent fan project.',
      h1: 'About POKEDAY (PokéDiario)',
      body: 'POKEDAY is an unofficial, fan-made daily Pokémon quiz covering all 1,025 species across Generations 1–9 in English, Spanish, French, and Portuguese. Not affiliated with Nintendo, Game Freak, or The Pokémon Company.',
      breadcrumbs: [homeCrumb, {name: 'About', path: '/sobre/'}],
    },
    {
      routePath: '/contacto/',
      title: 'Contact | POKEDAY',
      description:
        'Official contact information for feedback, suggestions, or data corrections on POKEDAY.',
      h1: 'Contact POKEDAY',
      body: 'Reach out to report Pokédex data corrections, suggest trivia questions, or share feedback about the daily quiz.',
      breadcrumbs: [homeCrumb, {name: 'Contact', path: '/contacto/'}],
    },
    {
      routePath: '/privacidad/',
      title: 'Privacy Policy & Cookies | POKEDAY',
      description:
        'Transparent details on localStorage progress, language preferences, advertising (Adsterra), and optional consent-gated analytics.',
      h1: 'Privacy Policy & Cookies',
      body: 'Progress, streaks, audio, and language preferences stay in your browser localStorage. Adsterra advertising and optional Google Analytics 4 run only with user consent.',
      breadcrumbs: [homeCrumb, {name: 'Privacy', path: '/privacidad/'}],
    },
    {
      routePath: '/404.html',
      title: '404 — Page Not Found | POKEDAY',
      description: 'The requested page could not be found. Return to the daily Pokémon quiz.',
      h1: '404 — Page Not Found',
      body: 'The requested Pokédex page does not exist. Return to the home page to play the daily Pokémon quiz.',
      breadcrumbs: [homeCrumb],
      noindex: true,
      outputFile: '404.html',
    },
  ];

  for (let gen = 1; gen <= 9; gen++) {
    const info = REGION_BY_GEN[gen];
    const count = genCounts[gen] ?? 0;
    const routePath = `/generacion-${gen}/`;
    pages.push({
      routePath,
      title: `Pokémon Generation ${gen} (${info.name}) | Quiz & Stats — POKEDAY`,
      description: `Explore all ${count} Pokémon in Generation ${gen} (${info.name}, ${info.year}): top types, size records, and one-click Practice mode.`,
      h1: `${info.name} Pokémon (Generation ${gen})`,
      body: `Generation ${gen} (${info.name}, released in ${info.year}) introduced ${count} Pokémon to the National Pokédex. Review regional highlights, records, and jump directly into focused Practice mode.`,
      breadcrumbs: [homeCrumb, {name: `Gen ${gen} (${info.name})`, path: routePath}],
    });
  }

  return pages.map((p) => ({
    ...p,
    breadcrumbs: p.breadcrumbs.map((b) => ({name: b.name, path: `${siteUrl}${b.path}`})),
  }));
}

export default defineConfig(() => {
  const siteUrl = (process.env.VITE_SITE_URL || 'https://pok-diario.ai.studio').replace(/\/+$/, '');
  const gscVerification = (process.env.VITE_GSC_VERIFICATION || '').trim();

  const base = process.env.BASE_PATH || '/';

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Injects optional Google Search Console meta tag and generates
      // route-specific static HTML files + dist/404.html for crawlers.
      {
        name: 'generate-seo-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }

          let baseHtml = fs.readFileSync(indexPath, 'utf-8');
          if (siteUrl !== 'https://pok-diario.ai.studio') {
            baseHtml = baseHtml.replaceAll('https://pok-diario.ai.studio', siteUrl);
          }
          if (gscVerification && !baseHtml.includes('google-site-verification')) {
            baseHtml = baseHtml.replace(
              '</head>',
              `    <meta name="google-site-verification" content="${escapeHtml(gscVerification)}" />\n  </head>`
            );
          }
          baseHtml = baseHtml.replaceAll('<a href="/', `<a href="${base}`);
          fs.writeFileSync(indexPath, baseHtml, 'utf-8');

          for (const file of ['sitemap.xml', 'robots.txt']) {
            const filePath = path.resolve(distDir, file);
            if (fs.existsSync(filePath)) {
              const text = fs.readFileSync(filePath, 'utf-8');
              fs.writeFileSync(filePath, text.replaceAll('https://pok-diario.ai.studio', siteUrl), 'utf-8');
            }
          }

          const pages = buildStaticPages(__dirname, siteUrl);
          for (const page of pages) {
            const canonical = `${siteUrl}${page.routePath}`;
            let html = baseHtml;

            html = html.replace(
              /<title>[\s\S]*?<\/title>/,
              `<title>${escapeHtml(page.title)}</title>`
            );
            html = html.replace(
              /<meta name="description" content="[^"]*" \/>/,
              `<meta name="description" content="${escapeHtml(page.description)}" />`
            );
            html = html.replace(
              /<meta name="robots" content="[^"]*" \/>/,
              `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`
            );
            html = html.replace(
              /<link rel="canonical" href="[^"]*" \/>/,
              `<link rel="canonical" href="${escapeHtml(canonical)}" />`
            );
            html = html.replace(
              /<meta property="og:url" content="[^"]*" \/>/,
              `<meta property="og:url" content="${escapeHtml(canonical)}" />`
            );
            html = html.replace(
              /<meta property="og:title" content="[^"]*" \/>/,
              `<meta property="og:title" content="${escapeHtml(page.title)}" />`
            );
            html = html.replace(
              /<meta property="og:description" content="[^"]*" \/>/,
              `<meta property="og:description" content="${escapeHtml(page.description)}" />`
            );
            html = html.replace(
              /<meta name="twitter:title" content="[^"]*" \/>/,
              `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
            );
            html = html.replace(
              /<meta name="twitter:description" content="[^"]*" \/>/,
              `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
            );

            const ldGraph = {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebPage',
                  '@id': `${canonical}#webpage`,
                  url: canonical,
                  name: page.title,
                  description: page.description,
                  isPartOf: {'@id': `${siteUrl}/#website`},
                },
                {
                  '@type': 'BreadcrumbList',
                  itemListElement: page.breadcrumbs.map((crumb, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    name: crumb.name,
                    item: crumb.path,
                  })),
                },
              ],
            };
            html = html.replace(
              '</head>',
              `    <script id="dynamic-jsonld" type="application/ld+json">${JSON.stringify(ldGraph)}</script>\n  </head>`
            );

            const noscriptBlock = `<noscript>
      <div style="max-width:760px;margin:24px auto;padding:20px;font-family:system-ui,sans-serif;line-height:1.6;color:#1c1b18;">
        <h1>${escapeHtml(page.h1)}</h1>
        <p>${escapeHtml(page.body)}</p>
        <p><a href="/">Back to POKEDAY Daily Pokémon Quiz</a> · <a href="/guias-pokemon/">Guides</a> · <a href="/preguntas-pokemon/">Q&amp;A</a></p>
      </div>
    </noscript>`.replaceAll('<a href="/', `<a href="${base}`);
            html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, noscriptBlock);

            if (page.outputFile) {
              fs.writeFileSync(path.resolve(distDir, page.outputFile), html, 'utf-8');
            } else {
              const targetDir = path.resolve(distDir, page.routePath.replace(/^\/+|\/+$/g, ''));
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8');
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('fullPokedex.json') ||
              id.includes('pokedexEn.json') ||
              id.includes('pokedexFr.json')
            ) {
              return 'pokedex-data';
            }
          },
        },
      },
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
