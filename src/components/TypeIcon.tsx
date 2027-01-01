import {
  Bug,
  CircleDot,
  Cog,
  Crown,
  Droplet,
  Eye,
  Feather,
  Flame,
  Ghost,
  Hammer,
  Layers,
  Leaf,
  Moon,
  Mountain,
  Skull,
  Snowflake,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PokemonType } from '../types/quiz';

const TYPE_ICON_MAP: Record<PokemonType, typeof Flame> = {
  Acero: Cog,
  Agua: Droplet,
  Bicho: Bug,
  Dragón: Crown,
  Eléctrico: Zap,
  Fantasma: Ghost,
  Fuego: Flame,
  Hada: Sparkles,
  Hielo: Snowflake,
  Lucha: Hammer,
  Normal: CircleDot,
  Planta: Leaf,
  Psíquico: Eye,
  Roca: Mountain,
  Siniestro: Moon,
  Tierra: Layers,
  Veneno: Skull,
  Volador: Feather,
};

interface TypeIconProps {
  type: PokemonType | null;
  className?: string;
  color?: string;
}

export function TypeIcon({ type, className = 'h-3.5 w-3.5 shrink-0', color }: TypeIconProps) {
  if (!type) return null;
  const Icon = TYPE_ICON_MAP[type];
  return <Icon className={className} style={color ? { color } : undefined} aria-hidden="true" />;
}
