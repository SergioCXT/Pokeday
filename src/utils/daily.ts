import {
  Direction,
  GuessComparison,
  MatchStatus,
  PokemonEntry,
  PokemonType,
  TriviaQuestion,
  WordleLetterStatus,
} from '../types/quiz';
import { POKEMON_LIST, getEvolutionPhase } from '../data/pokemonData';
import { TYPE_META, getTypeMultiplier } from '../data/typeMeta';
import { Locale, getIntlLocale } from '../i18n/types';
import { TRANSLATIONS } from '../i18n/translations';
import { getLocalizedPokemonMeta, getRegionLabel, getTypeLabel } from '../i18n/pokemonLabels';

// Epoch date used to number daily challenges (#1, #2, ...)
const EPOCH_UTC_MS = Date.UTC(2026, 0, 1);

export function getTodayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDayNumber(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  const current = Date.UTC(y, m - 1, d);
  return Math.max(1, Math.floor((current - EPOCH_UTC_MS) / 86400000) + 1);
}

export function formatDateLocalized(dateKey: string, locale: Locale): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(getIntlLocale(locale), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getCountdownToMidnight(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
  const diff = Math.max(0, next.getTime() - now.getTime());
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDailyClassicTarget(dateKey: string): PokemonEntry {
  const rng = createRng(hashString(`pokedia-classic-${dateKey}`));
  const idx = Math.floor(rng() * POKEMON_LIST.length);
  return POKEMON_LIST[idx];
}

export function getDailySilhouetteTarget(dateKey: string): PokemonEntry {
  const classic = getDailyClassicTarget(dateKey);
  const rng = createRng(hashString(`pokedia-silhouette-${dateKey}`));
  let idx = Math.floor(rng() * POKEMON_LIST.length);
  if (POKEMON_LIST[idx].id === classic.id) {
    idx = (idx + 17) % POKEMON_LIST.length;
  }
  return POKEMON_LIST[idx];
}

export function normalizeWordleWord(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

export function isValidWordlePokemonName(rawName: string): boolean {
  const normalized = normalizeWordleWord(rawName);
  return /^[A-Z]{4,9}$/.test(normalized);
}

export function getWordlePool(locale: Locale, generationFilter?: number | null): PokemonEntry[] {
  return POKEMON_LIST.filter((p) => {
    if (generationFilter && p.generation !== generationFilter) return false;
    const localName = getLocalizedPokemonMeta(p, locale).name;
    return isValidWordlePokemonName(localName);
  });
}

export function getDailyWordleTarget(dateKey: string, locale: Locale): {
  pokemon: PokemonEntry;
  word: string;
} {
  const pool = getWordlePool(locale);
  const classic = getDailyClassicTarget(dateKey);
  const silhouette = getDailySilhouetteTarget(dateKey);
  const rng = createRng(hashString(`pokedia-wordle-${dateKey}`));
  let idx = Math.floor(rng() * pool.length);
  for (let step = 0; step < 5; step++) {
    const candidate = pool[idx];
    if (candidate.id !== classic.id && candidate.id !== silhouette.id) break;
    idx = (idx + 23) % pool.length;
  }
  const pokemon = pool[idx] ?? POKEMON_LIST[0];
  return {
    pokemon,
    word: normalizeWordleWord(getLocalizedPokemonMeta(pokemon, locale).name),
  };
}

export function getRandomWordleTarget(
  locale: Locale,
  excludeId?: number,
  generationFilter?: number | null
): { pokemon: PokemonEntry; word: string } {
  const filtered = getWordlePool(locale, generationFilter).filter((p) =>
    excludeId ? p.id !== excludeId : true
  );
  const pool = filtered.length > 0 ? filtered : getWordlePool(locale);
  const pokemon = pool[Math.floor(Math.random() * pool.length)];
  return {
    pokemon,
    word: normalizeWordleWord(getLocalizedPokemonMeta(pokemon, locale).name),
  };
}

export function evaluateWordleGuess(guessRaw: string, targetRaw: string): WordleLetterStatus[] {
  const guess = normalizeWordleWord(guessRaw);
  const target = normalizeWordleWord(targetRaw);
  const result: WordleLetterStatus[] = Array(target.length).fill('absent');
  const remaining: Record<string, number> = {};

  // Pass 1: exact matches
  for (let i = 0; i < target.length; i++) {
    if (guess[i] === target[i]) {
      result[i] = 'correct';
    } else {
      remaining[target[i]] = (remaining[target[i]] ?? 0) + 1;
    }
  }

  // Pass 2: present in another slot
  for (let i = 0; i < target.length; i++) {
    if (result[i] === 'correct') continue;
    const ch = guess[i];
    if ((remaining[ch] ?? 0) > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return result;
}

export function buildWordleShareText(
  dayNumber: number,
  guesses: string[],
  targetWord: string,
  won: boolean,
  maxAttempts: number,
  locale: Locale
): string {
  const modeName = TRANSLATIONS[locale].nav.wordle;
  const header = `POKEDLE #${dayNumber} · ${modeName} ${won ? guesses.length : 'X'}/${maxAttempts}`;
  const rows = guesses.map((g) =>
    evaluateWordleGuess(g, targetWord)
      .map((s) => (s === 'correct' ? '🟩' : s === 'present' ? '🟨' : '⬛'))
      .join('')
  );
  return [header, ...rows].join('\n');
}

export function getRandomPokemon(excludeId?: number, generationFilter?: number | null): PokemonEntry {
  const pool = POKEMON_LIST.filter((p) => {
    if (excludeId && p.id === excludeId) return false;
    if (generationFilter && p.generation !== generationFilter) return false;
    return true;
  });
  const finalPool = pool.length > 0 ? pool : POKEMON_LIST;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}

export function comparePokemon(guess: PokemonEntry, target: PokemonEntry): GuessComparison {
  const t1Guess = guess.type1;
  const t2Guess = guess.type2 ?? 'Ninguno';
  const t1Target = target.type1;
  const t2Target = target.type2 ?? 'Ninguno';

  let type1Status: MatchStatus = 'wrong';
  if (t1Guess === t1Target) type1Status = 'exact';
  else if (t1Guess === t2Target) type1Status = 'partial';

  let type2Status: MatchStatus = 'wrong';
  if (t2Guess === t2Target) type2Status = 'exact';
  else if (t2Guess === t1Target) type2Status = 'partial';

  const compareNumeric = (a: number, b: number): { status: MatchStatus; direction: Direction } => {
    if (a === b) return { status: 'exact', direction: 'equal' };
    return { status: 'wrong', direction: a < b ? 'up' : 'down' };
  };

  return {
    pokemon: guess,
    type1: type1Status,
    type2: type2Status,
    generation: compareNumeric(guess.generation, target.generation),
    color: guess.color === target.color ? 'exact' : 'wrong',
    stage: compareNumeric(getEvolutionPhase(guess), getEvolutionPhase(target)),
    height: compareNumeric(guess.height, target.height),
    weight: compareNumeric(guess.weight, target.weight),
    isCorrect: guess.id === target.id,
  };
}

export function generateDailyTrivia(dateKey: string, locale: Locale): TriviaQuestion[] {
  const t = TRANSLATIONS[locale].trivia;
  const rng = createRng(hashString(`pokedia-trivia-v2-${dateKey}`));
  const usedIds = new Set<number>();

  const pickUnique = (filter?: (p: PokemonEntry) => boolean): PokemonEntry => {
    const candidates = POKEMON_LIST.filter((p) => !usedIds.has(p.id) && (!filter || filter(p)));
    const pool = candidates.length > 0 ? candidates : POKEMON_LIST;
    const picked = pool[Math.floor(rng() * pool.length)];
    usedIds.add(picked.id);
    return picked;
  };

  const questions: TriviaQuestion[] = [];

  // Q1: Pokédex entry clue
  const q1Mon = pickUnique();
  const q1Meta = getLocalizedPokemonMeta(q1Mon, locale);
  const q1Distractors = shuffleWithRng(
    POKEMON_LIST.filter((p) => p.id !== q1Mon.id && p.type1 === q1Mon.type1),
    rng
  ).slice(0, 3);
  while (q1Distractors.length < 3) {
    const fallback = POKEMON_LIST[Math.floor(rng() * POKEMON_LIST.length)];
    if (fallback.id !== q1Mon.id && !q1Distractors.some((d) => d.id === fallback.id)) {
      q1Distractors.push(fallback);
    }
  }
  const q1Name = q1Meta.name;
  const q1Opts = shuffleWithRng(
    [q1Name, ...q1Distractors.map((d) => getLocalizedPokemonMeta(d, locale).name)],
    rng
  );
  questions.push({
    id: `${dateKey}-q1`,
    category: 'Pokédex',
    prompt: t.promptClue(q1Meta.clue),
    options: q1Opts,
    correctIndex: q1Opts.indexOf(q1Name),
    explanation: t.explClue(
      q1Name,
      String(q1Mon.id).padStart(4, '0'),
      q1Meta.category,
      q1Meta.region,
      q1Mon.generation
    ),
    relatedPokemonId: q1Mon.id,
  });

  // Q2: Type effectiveness / weakness
  const q2Mon = pickUnique();
  const q2Meta = getLocalizedPokemonMeta(q2Mon, locale);
  const allTypes = Object.keys(TYPE_META) as PokemonType[];
  const superEffective = allTypes.filter((ty) => getTypeMultiplier(ty, q2Mon.type1, q2Mon.type2) >= 2);
  const notEffective = allTypes.filter((ty) => getTypeMultiplier(ty, q2Mon.type1, q2Mon.type2) <= 1);
  if (superEffective.length > 0 && notEffective.length >= 3) {
    const answerTypeRaw = superEffective[Math.floor(rng() * superEffective.length)];
    const mult = getTypeMultiplier(answerTypeRaw, q2Mon.type1, q2Mon.type2);
    const distractorsRaw = shuffleWithRng(notEffective, rng).slice(0, 3);
    const answerLabel = getTypeLabel(answerTypeRaw, locale, '');
    const opts = shuffleWithRng(
      [answerLabel, ...distractorsRaw.map((d) => getTypeLabel(d, locale, ''))],
      rng
    );
    const typeLabel = q2Mon.type2
      ? `${getTypeLabel(q2Mon.type1, locale, '')} / ${getTypeLabel(q2Mon.type2, locale, '')}`
      : getTypeLabel(q2Mon.type1, locale, '');
    questions.push({
      id: `${dateKey}-q2`,
      category: 'Tipos',
      prompt: t.promptWeakness(q2Meta.name, typeLabel),
      options: opts,
      correctIndex: opts.indexOf(answerLabel),
      explanation: t.explWeakness(answerLabel, mult, q2Meta.name, typeLabel),
      relatedPokemonId: q2Mon.id,
    });
  }

  // Q3: Debut region & generation
  const q3Mon = pickUnique();
  const q3Meta = getLocalizedPokemonMeta(q3Mon, locale);
  const allGens = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const correctRegion = getRegionLabel(q3Mon.generation, locale);
  const wrongRegions = shuffleWithRng(
    allGens.filter((g) => g !== q3Mon.generation).map((g) => getRegionLabel(g, locale)),
    rng
  ).slice(0, 3);
  const q3Opts = shuffleWithRng([correctRegion, ...wrongRegions], rng);
  questions.push({
    id: `${dateKey}-q3`,
    category: 'Generación',
    prompt: t.promptRegion(q3Meta.name, String(q3Mon.id).padStart(4, '0')),
    options: q3Opts,
    correctIndex: q3Opts.indexOf(correctRegion),
    explanation: t.explRegion(q3Meta.name, correctRegion, q3Mon.generation),
    relatedPokemonId: q3Mon.id,
  });

  // Q4: Official Pokédex category
  const q4Mon = pickUnique((p) => p.category !== 'Desconocido' && p.category.length > 2);
  const q4Meta = getLocalizedPokemonMeta(q4Mon, locale);
  const distinctCategories = Array.from(
    new Set(
      POKEMON_LIST.map((p) => getLocalizedPokemonMeta(p, locale).category).filter(
        (cat) => cat && cat !== q4Meta.category && cat !== 'Unknown' && cat !== 'Desconocido'
      )
    )
  );
  const wrongCats = shuffleWithRng(distinctCategories, rng).slice(0, 3);
  const q4Opts = shuffleWithRng([q4Meta.category, ...wrongCats], rng);
  questions.push({
    id: `${dateKey}-q4`,
    category: 'Pokédex',
    prompt: t.promptCategory(q4Meta.name),
    options: q4Opts,
    correctIndex: q4Opts.indexOf(q4Meta.category),
    explanation: t.explCategory(q4Meta.name, q4Meta.category),
    relatedPokemonId: q4Mon.id,
  });

  // Q5: Height or weight comparison
  const askHeight = rng() > 0.5;
  const sortedCandidates = shuffleWithRng(
    POKEMON_LIST.filter((p) => !usedIds.has(p.id)),
    rng
  );
  const distinctGroup: PokemonEntry[] = [];
  for (const c of sortedCandidates) {
    const val = askHeight ? c.height : c.weight;
    if (!distinctGroup.some((g) => (askHeight ? g.height : g.weight) === val)) {
      distinctGroup.push(c);
    }
    if (distinctGroup.length === 4) break;
  }
  const winner = distinctGroup.reduce((best, curr) => {
    const bestVal = askHeight ? best.height : best.weight;
    const currVal = askHeight ? curr.height : curr.weight;
    return currVal > bestVal ? curr : best;
  });
  const winnerName = getLocalizedPokemonMeta(winner, locale).name;
  const q5Opts = shuffleWithRng(
    distinctGroup.map((p) => getLocalizedPokemonMeta(p, locale).name),
    rng
  );
  const summary = distinctGroup
    .map((p) => {
      const nm = getLocalizedPokemonMeta(p, locale).name;
      return askHeight ? `${nm}: ${p.height.toFixed(1)} m` : `${nm}: ${p.weight.toFixed(1)} kg`;
    })
    .join(' · ');

  questions.push({
    id: `${dateKey}-q5`,
    category: 'Medidas',
    prompt: askHeight ? t.promptTallest : t.promptHeaviest,
    options: q5Opts,
    correctIndex: q5Opts.indexOf(winnerName),
    explanation: askHeight
      ? t.explTallest(winnerName, `${winner.height.toFixed(1)} m`, summary)
      : t.explHeaviest(winnerName, `${winner.weight.toFixed(1)} kg`, summary),
    relatedPokemonId: winner.id,
  });

  return questions;
}

export function buildClassicShareText(
  dayNumber: number,
  comparisons: GuessComparison[],
  won: boolean,
  maxAttempts: number,
  locale: Locale
): string {
  const modeName = TRANSLATIONS[locale].nav.classic;
  const header = `POKEDLE #${dayNumber} · ${modeName} ${won ? comparisons.length : 'X'}/${maxAttempts}`;
  const cell = (status: MatchStatus, dir?: Direction): string => {
    if (status === 'exact') return '🟩';
    if (status === 'partial') return '🟨';
    if (dir === 'up') return '⬆️';
    if (dir === 'down') return '⬇️';
    return '🟥';
  };
  const rows = comparisons.map((c) =>
    [
      cell(c.type1),
      cell(c.type2),
      cell(c.generation.status, c.generation.direction),
      cell(c.color),
      cell(c.stage.status, c.stage.direction),
      cell(c.height.status, c.height.direction),
      cell(c.weight.status, c.weight.direction),
    ].join('')
  );
  return [header, ...rows].join('\n');
}

export function buildFullDailyShareText(
  dayNumber: number,
  locale: Locale,
  classicText?: { attempts: number; won: boolean; max: number },
  silhouetteText?: { attempts: number; won: boolean; max: number },
  triviaText?: { score: number; total: number },
  wordleText?: { attempts: number; won: boolean; max: number }
): string {
  const nav = TRANSLATIONS[locale].nav;
  const lines = [`POKEDLE #${dayNumber}`];
  if (classicText) {
    lines.push(`${nav.classic}: ${classicText.won ? classicText.attempts : 'X'}/${classicText.max}`);
  }
  if (silhouetteText) {
    lines.push(
      `${nav.silhouette}: ${silhouetteText.won ? silhouetteText.attempts : 'X'}/${silhouetteText.max}`
    );
  }
  if (wordleText) {
    lines.push(`${nav.wordle}: ${wordleText.won ? wordleText.attempts : 'X'}/${wordleText.max}`);
  }
  if (triviaText) {
    lines.push(`${nav.trivia}: ${triviaText.score}/${triviaText.total}`);
  }
  return lines.join('\n');
}
