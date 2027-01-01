import { StoredProgress } from '../types/quiz';

const STORAGE_KEY = 'pokedia_progress_v1';

export function getDefaultProgress(): StoredProgress {
  return {
    classic: {},
    silhouette: {},
    wordle: {},
    trivia: {},
    history: {},
    soundEnabled: true,
  };
}

export function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      classic: parsed.classic ?? {},
      silhouette: parsed.silhouette ?? {},
      wordle: parsed.wordle ?? {},
      trivia: parsed.trivia ?? {},
      history: parsed.history ?? {},
      soundEnabled: true,
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: StoredProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignorar errores de cuota de almacenamiento local
  }
}

export function calculateStreak(history: StoredProgress['history'], todayKey: string): {
  current: number;
  best: number;
  totalDays: number;
} {
  const completedKeys = Object.keys(history)
    .filter((k) => {
      const h = history[k];
      return Boolean(h.classic || h.silhouette || h.wordle || h.triviaScore !== undefined);
    })
    .sort();

  if (completedKeys.length === 0) {
    return { current: 0, best: 0, totalDays: 0 };
  }

  const toDayIndex = (key: string): number => {
    const [y, m, d] = key.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  };

  let best = 1;
  let running = 1;
  for (let i = 1; i < completedKeys.length; i++) {
    const prev = toDayIndex(completedKeys[i - 1]);
    const curr = toDayIndex(completedKeys[i]);
    if (curr === prev + 1) {
      running += 1;
      if (running > best) best = running;
    } else if (curr > prev + 1) {
      running = 1;
    }
  }

  const todayIdx = toDayIndex(todayKey);
  const completedSet = new Set(completedKeys.map(toDayIndex));
  let current = 0;
  let cursor = completedSet.has(todayIdx) ? todayIdx : todayIdx - 1;
  while (completedSet.has(cursor)) {
    current += 1;
    cursor -= 1;
  }

  return { current, best, totalDays: completedKeys.length };
}
