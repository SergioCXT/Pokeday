export type PokemonType =
  | 'Acero'
  | 'Agua'
  | 'Bicho'
  | 'Dragón'
  | 'Eléctrico'
  | 'Fantasma'
  | 'Fuego'
  | 'Hada'
  | 'Hielo'
  | 'Lucha'
  | 'Normal'
  | 'Planta'
  | 'Psíquico'
  | 'Roca'
  | 'Siniestro'
  | 'Tierra'
  | 'Veneno'
  | 'Volador';

export type EvolutionStage = 'Básico' | '1ª Evolución' | '2ª Evolución' | 'Legendario / Singular';

export type BodyShape =
  | 'Bípedo'
  | 'Cuadrúpedo'
  | 'Alado'
  | 'Serpentino'
  | 'Esférico'
  | 'Acuático'
  | 'Colosal'
  | 'Compacto';

export interface PokemonEntry {
  id: number;
  name: string;
  type1: PokemonType;
  type2: PokemonType | null;
  generation: number;
  region: string;
  color: string;
  stage: EvolutionStage;
  stageOrder: number; // 1: Básico, 2: 1ª Evol, 3: 2ª Evol, 4: Legendario/Singular
  height: number; // metros
  weight: number; // kg
  habitat: string;
  category: string;
  signatureMove: string;
  clue: string;
  bodyShape: BodyShape;
  isStarter?: boolean;
}

export type MatchStatus = 'exact' | 'partial' | 'wrong';
export type Direction = 'up' | 'down' | 'equal';

export interface GuessComparison {
  pokemon: PokemonEntry;
  type1: MatchStatus;
  type2: MatchStatus;
  generation: { status: MatchStatus; direction: Direction };
  color: MatchStatus;
  stage: { status: MatchStatus; direction: Direction };
  height: { status: MatchStatus; direction: Direction };
  weight: { status: MatchStatus; direction: Direction };
  isCorrect: boolean;
}

export interface TriviaQuestion {
  id: string;
  category: 'Tipos' | 'Pokédex' | 'Generación' | 'Evolución' | 'Movimientos' | 'Medidas';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedPokemonId?: number;
}

export type ModeId = 'classic' | 'silhouette' | 'wordle' | 'trivia' | 'stats';

export interface ClassicRecord {
  dateKey: string;
  guessIds: number[];
  status: 'playing' | 'won' | 'lost';
  targetId: number;
}

export interface SilhouetteRecord {
  dateKey: string;
  guessIds: number[];
  status: 'playing' | 'won' | 'lost';
  targetId: number;
}

export interface TriviaRecord {
  dateKey: string;
  answers: number[]; // selected option index per question (-1 unanswered)
  status: 'playing' | 'finished';
  score: number;
}

export type WordleLetterStatus = 'correct' | 'present' | 'absent';

export interface WordleRecord {
  dateKey: string;
  targetId: number;
  targetWord: string;
  guesses: string[];
  status: 'playing' | 'won' | 'lost';
}

export interface DailyHistoryEntry {
  classic?: 'won' | 'lost';
  classicAttempts?: number;
  silhouette?: 'won' | 'lost';
  silhouetteAttempts?: number;
  wordle?: 'won' | 'lost';
  wordleAttempts?: number;
  triviaScore?: number;
  triviaTotal?: number;
}

export interface StoredProgress {
  classic: Record<string, ClassicRecord>;
  silhouette: Record<string, SilhouetteRecord>;
  wordle: Record<string, WordleRecord>;
  trivia: Record<string, TriviaRecord>;
  history: Record<string, DailyHistoryEntry>;
  soundEnabled: boolean;
}
