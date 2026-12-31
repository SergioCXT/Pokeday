import pokedexEnRaw from '../data/pokedexEn.json';
import pokedexFrRaw from '../data/pokedexFr.json';
import { BodyShape, EvolutionStage, PokemonEntry, PokemonType } from '../types/quiz';
import { Locale } from './types';

const POKEDEX_EN = pokedexEnRaw as unknown as Record<string, [string, string]>;
const POKEDEX_FR = pokedexFrRaw as unknown as Record<string, [string, string, string]>;

export const TYPE_LABELS: Record<Locale, Record<PokemonType, string>> = {
  en: {
    Acero: 'Steel', Agua: 'Water', Bicho: 'Bug', Dragón: 'Dragon',
    Eléctrico: 'Electric', Fantasma: 'Ghost', Fuego: 'Fire', Hada: 'Fairy',
    Hielo: 'Ice', Lucha: 'Fighting', Normal: 'Normal', Planta: 'Grass',
    Psíquico: 'Psychic', Roca: 'Rock', Siniestro: 'Dark', Tierra: 'Ground',
    Veneno: 'Poison', Volador: 'Flying',
  },
  es: {
    Acero: 'Acero', Agua: 'Agua', Bicho: 'Bicho', Dragón: 'Dragón',
    Eléctrico: 'Eléctrico', Fantasma: 'Fantasma', Fuego: 'Fuego', Hada: 'Hada',
    Hielo: 'Hielo', Lucha: 'Lucha', Normal: 'Normal', Planta: 'Planta',
    Psíquico: 'Psíquico', Roca: 'Roca', Siniestro: 'Siniestro', Tierra: 'Tierra',
    Veneno: 'Veneno', Volador: 'Volador',
  },
  fr: {
    Acero: 'Acier', Agua: 'Eau', Bicho: 'Insecte', Dragón: 'Dragon',
    Eléctrico: 'Électrik', Fantasma: 'Spectre', Fuego: 'Feu', Hada: 'Fée',
    Hielo: 'Glace', Lucha: 'Combat', Normal: 'Normal', Planta: 'Plante',
    Psíquico: 'Psy', Roca: 'Roche', Siniestro: 'Ténèbres', Tierra: 'Sol',
    Veneno: 'Poison', Volador: 'Vol',
  },
  pt: {
    Acero: 'Aço', Agua: 'Água', Bicho: 'Inseto', Dragón: 'Dragão',
    Eléctrico: 'Elétrico', Fantasma: 'Fantasma', Fuego: 'Fogo', Hada: 'Fada',
    Hielo: 'Gelo', Lucha: 'Lutador', Normal: 'Normal', Planta: 'Planta',
    Psíquico: 'Psíquico', Roca: 'Pedra', Siniestro: 'Sombrio', Tierra: 'Terra',
    Veneno: 'Venenoso', Volador: 'Voador',
  },
};

export const COLOR_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    Amarillo: 'Yellow', Azul: 'Blue', Blanco: 'White', Gris: 'Gray',
    Marrón: 'Brown', Morado: 'Purple', Negro: 'Black', Rojo: 'Red',
    Rosa: 'Pink', Verde: 'Green',
  },
  es: {
    Amarillo: 'Amarillo', Azul: 'Azul', Blanco: 'Blanco', Gris: 'Gris',
    Marrón: 'Marrón', Morado: 'Morado', Negro: 'Negro', Rojo: 'Rojo',
    Rosa: 'Rosa', Verde: 'Verde',
  },
  fr: {
    Amarillo: 'Jaune', Azul: 'Bleu', Blanco: 'Blanc', Gris: 'Gris',
    Marrón: 'Brun', Morado: 'Violet', Negro: 'Noir', Rojo: 'Rouge',
    Rosa: 'Rose', Verde: 'Vert',
  },
  pt: {
    Amarillo: 'Amarelo', Azul: 'Azul', Blanco: 'Branco', Gris: 'Cinza',
    Marrón: 'Marrom', Morado: 'Roxo', Negro: 'Preto', Rojo: 'Vermelho',
    Rosa: 'Rosa', Verde: 'Verde',
  },
};

export const STAGE_LABELS: Record<Locale, Record<EvolutionStage, string>> = {
  en: {
    Básico: 'Basic',
    '1ª Evolución': 'Stage 1',
    '2ª Evolución': 'Stage 2',
    'Legendario / Singular': 'Legend.',
  },
  es: {
    Básico: 'Básico',
    '1ª Evolución': '1ª Evol.',
    '2ª Evolución': '2ª Evol.',
    'Legendario / Singular': 'Legend.',
  },
  fr: {
    Básico: 'Base',
    '1ª Evolución': 'Évol. 1',
    '2ª Evolución': 'Évol. 2',
    'Legendario / Singular': 'Légend.',
  },
  pt: {
    Básico: 'Básico',
    '1ª Evolución': '1ª Evol.',
    '2ª Evolución': '2ª Evol.',
    'Legendario / Singular': 'Lendár.',
  },
};

export const HABITAT_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    Caverna: 'Cave', Bosque: 'Forest', Pradera: 'Grassland', Montaña: 'Mountain',
    'Zona aislada': 'Rare', 'Terreno escarpado': 'Rough terrain', Mar: 'Sea',
    Urbano: 'Urban', 'Agua dulce': "Water's edge", Cielo: 'Sky',
  },
  es: {
    Caverna: 'Caverna', Bosque: 'Bosque', Pradera: 'Pradera', Montaña: 'Montaña',
    'Zona aislada': 'Zona aislada', 'Terreno escarpado': 'Terreno escarpado', Mar: 'Mar',
    Urbano: 'Urbano', 'Agua dulce': 'Agua dulce', Cielo: 'Cielo',
  },
  fr: {
    Caverna: 'Grotte', Bosque: 'Forêt', Pradera: 'Prairie', Montaña: 'Montagne',
    'Zona aislada': 'Zone rare', 'Terreno escarpado': 'Terrain escarpé', Mar: 'Mer',
    Urbano: 'Urbain', 'Agua dulce': 'Eau douce', Cielo: 'Ciel',
  },
  pt: {
    Caverna: 'Caverna', Bosque: 'Floresta', Pradera: 'Campo', Montaña: 'Montanha',
    'Zona aislada': 'Área rara', 'Terreno escarpado': 'Terreno acidentado', Mar: 'Mar',
    Urbano: 'Urbano', 'Agua dulce': 'Água doce', Cielo: 'Céu',
  },
};

export const BODY_SHAPE_LABELS: Record<Locale, Record<BodyShape, string>> = {
  en: {
    Bípedo: 'Bipedal', Cuadrúpedo: 'Quadruped', Alado: 'Winged', Serpentino: 'Serpentine',
    Esférico: 'Round', Acuático: 'Aquatic', Colosal: 'Massive', Compacto: 'Compact',
  },
  es: {
    Bípedo: 'Bípedo', Cuadrúpedo: 'Cuadrúpedo', Alado: 'Alado', Serpentino: 'Serpentino',
    Esférico: 'Esférico', Acuático: 'Acuático', Colosal: 'Colosal', Compacto: 'Compacto',
  },
  fr: {
    Bípedo: 'Bipède', Cuadrúpedo: 'Quadrupède', Alado: 'Ailé', Serpentino: 'Serpentin',
    Esférico: 'Sphérique', Acuático: 'Aquatique', Colosal: 'Colossal', Compacto: 'Compact',
  },
  pt: {
    Bípedo: 'Bípede', Cuadrúpedo: 'Quadrúpede', Alado: 'Alado', Serpentino: 'Serpentino',
    Esférico: 'Esférico', Acuático: 'Aquático', Colosal: 'Colossal', Compacto: 'Compacto',
  },
};

export const REGION_LABELS: Record<Locale, Record<number, string>> = {
  en: {
    1: 'Kanto', 2: 'Johto', 3: 'Hoenn', 4: 'Sinnoh', 5: 'Unova',
    6: 'Kalos', 7: 'Alola', 8: 'Galar', 9: 'Paldea',
  },
  es: {
    1: 'Kanto', 2: 'Johto', 3: 'Hoenn', 4: 'Sinnoh', 5: 'Teselia',
    6: 'Kalos', 7: 'Alola', 8: 'Galar', 9: 'Paldea',
  },
  fr: {
    1: 'Kanto', 2: 'Johto', 3: 'Hoenn', 4: 'Sinnoh', 5: 'Unys',
    6: 'Kalos', 7: 'Alola', 8: 'Galar', 9: 'Paldea',
  },
  pt: {
    1: 'Kanto', 2: 'Johto', 3: 'Hoenn', 4: 'Sinnoh', 5: 'Unova',
    6: 'Kalos', 7: 'Alola', 8: 'Galar', 9: 'Paldea',
  },
};

export function getTypeLabel(type: PokemonType | null, locale: Locale, noneText: string): string {
  if (!type) return noneText;
  return TYPE_LABELS[locale][type] ?? type;
}

export function getColorLabel(color: string, locale: Locale): string {
  return COLOR_LABELS[locale][color] ?? color;
}

export function getStageLabel(stage: EvolutionStage, locale: Locale): string {
  return STAGE_LABELS[locale][stage] ?? stage;
}

export function getHabitatLabel(habitat: string, locale: Locale): string {
  return HABITAT_LABELS[locale][habitat] ?? habitat;
}

export function getBodyShapeLabel(shape: BodyShape, locale: Locale): string {
  return BODY_SHAPE_LABELS[locale][shape] ?? shape;
}

export function getRegionLabel(generation: number, locale: Locale): string {
  return REGION_LABELS[locale][generation] ?? 'Paldea';
}

export function getLocalizedPokemonMeta(
  pokemon: PokemonEntry,
  locale: Locale
): { name: string; category: string; clue: string; region: string } {
  const key = String(pokemon.id);
  const region = getRegionLabel(pokemon.generation, locale);

  if (locale === 'fr') {
    const entry = POKEDEX_FR[key];
    if (entry) {
      return { name: entry[0] || pokemon.name, category: entry[1], clue: entry[2], region };
    }
  }

  if (locale === 'en' || locale === 'pt') {
    const entry = POKEDEX_EN[key];
    if (entry) {
      return { name: pokemon.name, category: entry[0], clue: entry[1], region };
    }
  }

  return {
    name: pokemon.name,
    category: pokemon.category,
    clue: pokemon.clue,
    region,
  };
}
