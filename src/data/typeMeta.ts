import { PokemonType } from '../types/quiz';

export interface TypeMeta {
  color: string;
  bgSoft: string;
  text: string;
  border: string;
  weakTo: PokemonType[];
  resists: PokemonType[];
  immuneTo: PokemonType[];
}

export const TYPE_META: Record<PokemonType, TypeMeta> = {
  Acero: {
    color: '#64748B',
    bgSoft: '#F1F5F9',
    text: '#334155',
    border: '#CBD5E1',
    weakTo: ['Fuego', 'Lucha', 'Tierra'],
    resists: ['Acero', 'Bicho', 'Dragón', 'Hada', 'Hielo', 'Normal', 'Planta', 'Psíquico', 'Roca', 'Volador'],
    immuneTo: ['Veneno'],
  },
  Agua: {
    color: '#0284C7',
    bgSoft: '#E0F2FE',
    text: '#0369A1',
    border: '#BAE6FD',
    weakTo: ['Eléctrico', 'Planta'],
    resists: ['Acero', 'Agua', 'Fuego', 'Hielo'],
    immuneTo: [],
  },
  Bicho: {
    color: '#65A30D',
    bgSoft: '#ECFCCB',
    text: '#4D7C0F',
    border: '#D9F99D',
    weakTo: ['Fuego', 'Roca', 'Volador'],
    resists: ['Lucha', 'Planta', 'Tierra'],
    immuneTo: [],
  },
  Dragón: {
    color: '#4F46E5',
    bgSoft: '#E0E7FF',
    text: '#3730A3',
    border: '#C7D2FE',
    weakTo: ['Dragón', 'Hada', 'Hielo'],
    resists: ['Agua', 'Eléctrico', 'Fuego', 'Planta'],
    immuneTo: [],
  },
  Eléctrico: {
    color: '#CA8A04',
    bgSoft: '#FEF9C3',
    text: '#A16207',
    border: '#FEF08A',
    weakTo: ['Tierra'],
    resists: ['Acero', 'Eléctrico', 'Volador'],
    immuneTo: [],
  },
  Fantasma: {
    color: '#6D28D9',
    bgSoft: '#EDE9FE',
    text: '#5B21B6',
    border: '#DDD6FE',
    weakTo: ['Fantasma', 'Siniestro'],
    resists: ['Bicho', 'Veneno'],
    immuneTo: ['Lucha', 'Normal'],
  },
  Fuego: {
    color: '#DC2626',
    bgSoft: '#FEE2E2',
    text: '#B91C1C',
    border: '#FECACA',
    weakTo: ['Agua', 'Roca', 'Tierra'],
    resists: ['Acero', 'Bicho', 'Fuego', 'Hada', 'Hielo', 'Planta'],
    immuneTo: [],
  },
  Hada: {
    color: '#DB2777',
    bgSoft: '#FCE7F3',
    text: '#BE185D',
    border: '#FBCFE8',
    weakTo: ['Acero', 'Veneno'],
    resists: ['Bicho', 'Lucha', 'Siniestro'],
    immuneTo: ['Dragón'],
  },
  Hielo: {
    color: '#0891B2',
    bgSoft: '#CFFAFE',
    text: '#0E7490',
    border: '#A5F3FC',
    weakTo: ['Acero', 'Fuego', 'Lucha', 'Roca'],
    resists: ['Hielo'],
    immuneTo: [],
  },
  Lucha: {
    color: '#C2410C',
    bgSoft: '#FFEDD5',
    text: '#9A3412',
    border: '#FED7AA',
    weakTo: ['Hada', 'Psíquico', 'Volador'],
    resists: ['Bicho', 'Roca', 'Siniestro'],
    immuneTo: [],
  },
  Normal: {
    color: '#737373',
    bgSoft: '#F5F5F5',
    text: '#404040',
    border: '#E5E5E5',
    weakTo: ['Lucha'],
    resists: [],
    immuneTo: ['Fantasma'],
  },
  Planta: {
    color: '#16A34A',
    bgSoft: '#DCFCE7',
    text: '#15803D',
    border: '#BBF7D0',
    weakTo: ['Bicho', 'Fuego', 'Hielo', 'Veneno', 'Volador'],
    resists: ['Agua', 'Eléctrico', 'Planta', 'Tierra'],
    immuneTo: [],
  },
  Psíquico: {
    color: '#E11D48',
    bgSoft: '#FFE4E6',
    text: '#BE123C',
    border: '#FECDD3',
    weakTo: ['Bicho', 'Fantasma', 'Siniestro'],
    resists: ['Lucha', 'Psíquico'],
    immuneTo: [],
  },
  Roca: {
    color: '#92400E',
    bgSoft: '#FEF3C7',
    text: '#78350F',
    border: '#FDE68A',
    weakTo: ['Acero', 'Agua', 'Lucha', 'Planta', 'Tierra'],
    resists: ['Fuego', 'Normal', 'Veneno', 'Volador'],
    immuneTo: [],
  },
  Siniestro: {
    color: '#334155',
    bgSoft: '#E2E8F0',
    text: '#0F172A',
    border: '#CBD5E1',
    weakTo: ['Bicho', 'Hada', 'Lucha'],
    resists: ['Fantasma', 'Siniestro'],
    immuneTo: ['Psíquico'],
  },
  Tierra: {
    color: '#B45309',
    bgSoft: '#FEF3C7',
    text: '#92400E',
    border: '#FCD34D',
    weakTo: ['Agua', 'Hielo', 'Planta'],
    resists: ['Roca', 'Veneno'],
    immuneTo: ['Eléctrico'],
  },
  Veneno: {
    color: '#7E22CE',
    bgSoft: '#F3E8FF',
    text: '#6B21A8',
    border: '#E9D5FF',
    weakTo: ['Psíquico', 'Tierra'],
    resists: ['Bicho', 'Hada', 'Lucha', 'Planta', 'Veneno'],
    immuneTo: [],
  },
  Volador: {
    color: '#475569',
    bgSoft: '#F1F5F9',
    text: '#334155',
    border: '#CBD5E1',
    weakTo: ['Eléctrico', 'Hielo', 'Roca'],
    resists: ['Bicho', 'Lucha', 'Planta'],
    immuneTo: ['Tierra'],
  },
};

export const COLOR_SWATCH: Record<string, string> = {
  Amarillo: '#EAB308',
  Azul: '#2563EB',
  Blanco: '#E2E8F0',
  Gris: '#64748B',
  Marrón: '#92400E',
  Morado: '#7C3AED',
  Negro: '#1E293B',
  Rojo: '#DC2626',
  Rosa: '#EC4899',
  Verde: '#16A34A',
};

export function getTypeMultiplier(
  attackType: PokemonType,
  def1: PokemonType,
  def2: PokemonType | null
): number {
  const calcSingle = (def: PokemonType): number => {
    const meta = TYPE_META[def];
    if (meta.immuneTo.includes(attackType)) return 0;
    if (meta.weakTo.includes(attackType)) return 2;
    if (meta.resists.includes(attackType)) return 0.5;
    return 1;
  };
  return calcSingle(def1) * (def2 ? calcSingle(def2) : 1);
}

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim();
}
