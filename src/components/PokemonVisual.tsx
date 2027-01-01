import { useEffect, useRef, useState } from 'react';
import { PokemonEntry } from '../types/quiz';
import { getOfficialArtworkUrl, getRetroSpriteUrl } from '../data/pokemonData';
import { COLOR_SWATCH, TYPE_META } from '../data/typeMeta';
import { useI18n } from '../i18n/I18nContext';
import { getBodyShapeLabel, getLocalizedPokemonMeta } from '../i18n/pokemonLabels';

interface PokemonVisualProps {
  pokemon: PokemonEntry;
  silhouette?: boolean;
  revealColor?: boolean;
  zoomLevel?: number;
  retroSprite?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showFallbackHint?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PokemonVisualProps['size']>, string> = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-28 h-28',
  xl: 'w-56 h-56 sm:w-64 sm:h-64',
};

function BodyShapeSvg({
  shape,
  fill,
  stroke,
}: {
  shape: PokemonEntry['bodyShape'];
  fill: string;
  stroke: string;
}) {
  switch (shape) {
    case 'Alado':
      return (
        <path
          d="M50 28 L64 42 L90 26 L78 58 L62 66 L50 82 L38 66 L22 58 L10 26 L36 42 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
    case 'Cuadrúpedo':
      return (
        <path
          d="M20 44 C20 34 30 28 38 32 L58 34 C72 34 80 42 82 54 L86 78 L72 78 L69 62 L38 62 L34 78 L20 78 L24 54 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
    case 'Serpentino':
      return (
        <path
          d="M24 78 C16 62 34 52 50 56 C66 60 76 42 62 28 C52 18 38 22 40 34 C42 44 60 40 68 26 L78 34 C68 58 46 66 36 62 C28 58 30 70 40 78 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
    case 'Esférico':
      return (
        <g>
          <circle cx="50" cy="52" r="28" fill={fill} stroke={stroke} strokeWidth="3" />
          <path d="M22 52 H78" stroke={stroke} strokeWidth="2.5" strokeOpacity="0.45" />
        </g>
      );
    case 'Acuático':
      return (
        <path
          d="M16 54 C28 32 56 26 76 42 L90 30 L84 52 L90 74 L76 62 C56 78 28 72 16 54 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
    case 'Colosal':
      return (
        <path
          d="M28 80 L22 54 L34 30 L50 18 L66 30 L78 54 L72 80 L58 80 L54 64 L46 64 L42 80 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
    case 'Compacto':
      return (
        <path
          d="M32 76 C24 62 26 38 42 28 C48 24 52 24 58 28 C74 38 76 62 68 76 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
    case 'Bípedo':
    default:
      return (
        <path
          d="M50 18 C58 18 64 24 64 32 C64 36 62 40 60 42 L74 52 L68 62 L58 56 L62 82 L50 82 L48 64 L42 82 L30 82 L36 56 L26 62 L20 52 L38 42 C36 40 36 36 36 32 C36 24 42 18 50 18 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="miter"
        />
      );
  }
}

function PokemonVisualInner({
  pokemon,
  silhouette = false,
  revealColor = false,
  zoomLevel = 1,
  retroSprite = true,
  size = 'md',
  showFallbackHint = false,
  className = '',
}: PokemonVisualProps) {
  const { locale, t } = useI18n();
  const [sourceTier, setSourceTier] = useState<'sprite' | 'artwork' | 'svg'>(
    retroSprite ? 'sprite' : 'artwork'
  );
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const src =
    sourceTier === 'sprite' ? getRetroSpriteUrl(pokemon.id) : getOfficialArtworkUrl(pokemon.id);

  const fallbackNextTier = () => {
    setLoaded(false);
    setSourceTier((prev) => {
      if (prev === 'sprite') return 'artwork';
      if (prev === 'artwork') return 'svg';
      return 'svg';
    });
  };

  // Handle cached images where onLoad may already have completed before listeners attached
  useEffect(() => {
    if (sourceTier === 'svg') return;
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        fallbackNextTier();
      }
    }
  }, [src, sourceTier]);

  const meta = getLocalizedPokemonMeta(pokemon, locale);
  const typeColor = TYPE_META[pokemon.type1].color;
  const swatch = COLOR_SWATCH[pokemon.color] ?? '#1C1B18';
  const showFallback = sourceTier === 'svg';

  const fillTone = silhouette && !revealColor ? '#1F2A14' : typeColor;
  const strokeTone = silhouette && !revealColor ? '#1F2A14' : '#1C1B18';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${SIZE_CLASSES[size]} ${className}`}
      aria-label={silhouette ? t.nav.silhouette : meta.name}
    >
      {!showFallback && (
        <img
          ref={imgRef}
          key={src}
          src={src}
          alt={silhouette ? t.nav.silhouette : meta.name}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setLoaded(true);
            } else {
              fallbackNextTier();
            }
          }}
          onError={fallbackNextTier}
          className={`w-full h-full object-contain transition-opacity duration-150 ease-out ${
            sourceTier === 'sprite' ? 'pixelated' : ''
          } ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{
            filter: silhouette
              ? revealColor
                ? 'brightness(0.18) saturate(1.15) contrast(1.25)'
                : 'brightness(0) contrast(1.15)'
              : 'none',
            transform: `scale(${zoomLevel})`,
          }}
        />
      )}

      {(showFallback || !loaded) && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-150 ${
            showFallback ? 'opacity-100' : 'opacity-50'
          }`}
          style={{
            backgroundColor: silhouette ? 'rgba(180, 195, 139, 0.45)' : 'transparent',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className={size === 'xl' ? 'w-32 h-32' : size === 'lg' ? 'w-16 h-16' : 'w-7 h-7'}
            aria-hidden="true"
            style={{
              transform: silhouette ? `scale(${Math.min(zoomLevel, 1.3)})` : 'none',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <BodyShapeSvg
              shape={pokemon.bodyShape}
              fill={fillTone}
              stroke={silhouette && !revealColor ? strokeTone : swatch === '#E2E8F0' ? '#1C1B18' : strokeTone}
            />
          </svg>
          {showFallbackHint && showFallback && size === 'xl' && (
            <span className="mt-2 text-[11px] font-bold text-[#1f2a14] font-mono tabular-nums">
              {t.common.profile} · {getBodyShapeLabel(pokemon.bodyShape, locale)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function PokemonVisual(props: PokemonVisualProps) {
  return (
    <PokemonVisualInner
      key={`${props.pokemon.id}-${props.retroSprite ?? true ? 'retro' : 'hd'}`}
      {...props}
    />
  );
}
