import fullPokedexRaw from './fullPokedex.json';
import { BodyShape, EvolutionStage, PokemonEntry, PokemonType } from '../types/quiz';

const REGION_BY_GEN: Record<number, string> = {
  1: 'Kanto',
  2: 'Johto',
  3: 'Hoenn',
  4: 'Sinnoh',
  5: 'Teselia',
  6: 'Kalos',
  7: 'Alola',
  8: 'Galar',
  9: 'Paldea',
};

const STAGE_BY_ORDER: Record<number, EvolutionStage> = {
  1: 'Básico',
  2: '1ª Evolución',
  3: '2ª Evolución',
  4: 'Legendario / Singular',
};

// Movimientos característicos verificados para enriquecer fichas y preguntas de trivia
export const CURATED_SIGNATURE_MOVES: Record<number, string> = {
  1: 'Látigo Cepa', 3: 'Rayo Solar', 4: 'Ascuas', 6: 'Lanzallamas', 7: 'Pistola Agua',
  9: 'Hidrobomba', 12: 'Somnífero', 18: 'Vendaval', 25: 'Placaje Eléctrico', 26: 'Rayo',
  38: 'Sofoco', 39: 'Canto', 52: 'Día de Pago', 54: 'Confusión', 59: 'Velocidad Extrema',
  65: 'Psíquico', 68: 'Puño Dinámico', 79: 'Bostezo', 94: 'Bola Sombra', 95: 'Lanzarrocas',
  104: 'Huesomerang', 113: 'Amortiguador', 123: 'Tijera X', 130: 'Cascada', 131: 'Rayo Hielo',
  132: 'Transformación', 133: 'Ataque Rápido', 143: 'Descanso', 144: 'Ventisca', 145: 'Trueno',
  146: 'Llamarada', 149: 'Enfado', 150: 'Onda Mental', 151: 'Psíquico', 152: 'Hoja Afilada',
  157: 'Estallido', 160: 'Triturar', 175: 'Metrónomo', 181: 'Chispazo', 196: 'Psicorrayo',
  197: 'Juego Sucio', 212: 'Puño Bala', 214: 'Megacuerno', 229: 'Pulso Umbrío', 245: 'Rayo Aurora',
  248: 'Roca Afilada', 249: 'Aerochorro', 250: 'Fuego Sagrado', 251: 'Cura Natural',
  254: 'Hoja Aguda', 257: 'Patada Ígnea', 260: 'Agua Lodosa', 282: 'Fuerza Lunar',
  302: 'Sombra Vil', 306: 'Cabeza de Hierro', 330: 'Cometa Draco', 350: 'Hidropulso',
  359: 'Tajo Umbrío', 376: 'Puño Meteoro', 382: 'Pulso Primigenio', 383: 'Filo del Abismo',
  384: 'Ascenso Draco', 385: 'Deseo Oculto', 389: 'Mazazo', 392: 'Envite Ígneo',
  395: 'Hidrocañón', 405: 'Voltio Cruel', 445: 'Terremoto', 448: 'Esfera Aural',
  461: 'Chuzos', 468: 'Tajo Aéreo', 470: 'Hoja Aguda', 471: 'Liofilización',
  479: 'Voltiocambio', 483: 'Distorsión', 484: 'Corte Vacío', 487: 'Golpe Umbrío',
  491: 'Brecha Negra', 497: 'Lluevehojas', 503: 'Concha Filo', 553: 'Triturar',
  571: 'Pulso Noche', 609: 'Poltergeist', 612: 'Enfado', 635: 'Pulso Umbrío',
  637: 'Danza Llama', 658: 'Shuriken de Agua', 663: 'Pájaro Osado', 681: 'Escudo Real',
  700: 'Vozarrón', 701: 'Plancha Voladora', 706: 'Pulso Dragón', 716: 'Geocontrol',
  717: 'Ala Mortífera', 722: 'Follaje', 724: 'Puntada Sombría', 727: 'Lariat Oscuro',
  730: 'Aria Burbuja', 745: 'Roca Veloz', 778: 'Carantoña', 785: 'Furia Natural',
  791: 'Meteoimpacto', 792: 'Rayo Umbrío', 815: 'Balón Ígneo', 823: 'Pájaro Osado',
  849: 'Amplificador', 858: 'Psíquico', 861: 'Choque Anímico', 887: 'Dracoflechas',
  888: 'Tajo Supremo', 892: 'Golpe Oscuro', 906: 'Follaje', 908: 'Truco Floral',
  911: 'Canto Ardiente', 914: 'Danza Acuática', 936: 'Cañón Armadura', 937: 'Espada Lamento',
  959: 'Martillo Colosal', 977: 'Oído Cocina', 979: 'Puño Furia', 1000: 'Fiebre Dorada',
  1007: 'Nitrochoque', 1008: 'Electroderrape', 1025: 'Cadena Tóxica',
};

type RawTuple = [
  number,
  string,
  string,
  string | null,
  number,
  string,
  number,
  number,
  number,
  string,
  string,
  string,
  string,
  string,
];

export const POKEMON_LIST: PokemonEntry[] = (fullPokedexRaw as unknown as RawTuple[]).map((row) => {
  const [
    id,
    name,
    type1,
    type2,
    generation,
    color,
    stageOrder,
    height,
    weight,
    habitat,
    category,
    fallbackMove,
    clue,
    bodyShape,
  ] = row;

  return {
    id,
    name,
    type1: type1 as PokemonType,
    type2: (type2 as PokemonType) ?? null,
    generation,
    region: REGION_BY_GEN[generation] ?? 'Paldea',
    color,
    stage: STAGE_BY_ORDER[stageOrder] ?? 'Básico',
    stageOrder,
    height,
    weight,
    habitat,
    category,
    signatureMove: CURATED_SIGNATURE_MOVES[id] ?? fallbackMove,
    clue,
    bodyShape: bodyShape as BodyShape,
  };
});

export const POKEMON_BY_ID: Record<number, PokemonEntry> = Object.fromEntries(
  POKEMON_LIST.map((p) => [p.id, p])
);

export const GENERATION_COUNTS: Record<number, number> = POKEMON_LIST.reduce<Record<number, number>>(
  (acc, p) => {
    acc[p.generation] = (acc[p.generation] ?? 0) + 1;
    return acc;
  },
  {}
);

export const ALL_TYPES = Array.from(
  new Set(POKEMON_LIST.flatMap((p) => (p.type2 ? [p.type1, p.type2] : [p.type1])))
).sort();

export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getRetroSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

// Explicit evolutionary phase overrides for legendaries/mythicals that evolve
const EVOLVING_LEGENDARY_PHASE: Record<number, number> = {
  773: 2, // Silvally
  790: 2, // Cosmoem
  791: 3, // Solgaleo
  792: 3, // Lunala
  809: 2, // Melmetal
  892: 2, // Urshifu
};

/**
 * Returns the Pokémon's evolutionary phase (1, 2, or 3).
 * Base Pokémon and single-stage legendaries/mythicals (e.g., Pichu, Latias) return 1.
 */
export function getEvolutionPhase(pokemon: PokemonEntry): number {
  if (pokemon.stageOrder === 4) {
    return EVOLVING_LEGENDARY_PHASE[pokemon.id] ?? 1;
  }
  return Math.min(3, Math.max(1, pokemon.stageOrder));
}
