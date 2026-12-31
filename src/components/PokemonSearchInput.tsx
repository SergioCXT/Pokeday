import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import { PokemonEntry } from '../types/quiz';
import { POKEMON_LIST } from '../data/pokemonData';
import { normalizeText } from '../data/typeMeta';
import { useI18n } from '../i18n/I18nContext';
import { getLocalizedPokemonMeta, getTypeLabel } from '../i18n/pokemonLabels';
import { PokemonVisual } from './PokemonVisual';

interface PokemonSearchInputProps {
  excludedIds: number[];
  disabled?: boolean;
  generationFilter?: number | null;
  retroSprite?: boolean;
  placeholder?: string;
  onSelect: (pokemon: PokemonEntry) => void;
}

export function PokemonSearchInput({
  excludedIds,
  disabled = false,
  generationFilter = null,
  retroSprite = true,
  placeholder,
  onSelect,
}: PokemonSearchInputProps) {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return [];
    const startsWith: PokemonEntry[] = [];
    const includes: PokemonEntry[] = [];
    for (const p of POKEMON_LIST) {
      if (excludedIds.includes(p.id)) continue;
      if (generationFilter && p.generation !== generationFilter) continue;
      const localName = getLocalizedPokemonMeta(p, locale).name;
      const localNorm = normalizeText(localName);
      const baseNorm = normalizeText(p.name);
      const idStr = String(p.id);
      if (
        localNorm.startsWith(q) ||
        baseNorm.startsWith(q) ||
        idStr === q ||
        idStr.padStart(4, '0') === q
      ) {
        startsWith.push(p);
      } else if (localNorm.includes(q) || baseNorm.includes(q)) {
        includes.push(p);
      }
      if (startsWith.length >= 8 && includes.length >= 4) break;
    }
    return [...startsWith, ...includes].slice(0, 8);
  }, [query, excludedIds, generationFilter, locale]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const commitSelection = (pokemon: PokemonEntry) => {
    onSelect(pokemon);
    setQuery('');
    setOpen(false);
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (disabled || suggestions.length === 0) return;
    const picked = suggestions[activeIndex] ?? suggestions[0];
    if (picked) commitSelection(picked);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!open || suggestions.length === 0) {
      if (e.key === 'ArrowDown' && query.trim()) setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const activePlaceholder = placeholder ?? t.classic.searchPlaceholder;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="flex items-stretch gap-2.5">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1c1b18]/60"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            disabled={disabled}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? t.common.finishedPlaceholder : activePlaceholder}
            autoComplete="off"
            aria-label={t.common.pokemon}
            className="retro-input w-full h-12 pl-10 pr-4 text-[15px] rounded-md text-[#1c1b18] placeholder:text-[#666153] disabled:bg-[#dcd5c0] disabled:text-[#7d7768]"
          />
        </div>
        <button
          type="submit"
          disabled={disabled || suggestions.length === 0}
          className="retro-btn h-12 px-5 rounded-md bg-[#d62828] hover:bg-[#e33232] disabled:bg-[#cbc4ae] disabled:text-[#787262] disabled:border-[#787262] text-[#fbf8ee] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span>{t.common.tryBtn}</span>
          <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>

      {open && !disabled && query.trim().length > 0 && (
        <div
          role="listbox"
          aria-label="Pokémon suggestions"
          className="retro-card absolute z-30 mt-2 w-full rounded-md overflow-hidden"
        >
          {suggestions.length === 0 ? (
            <div className="px-4 py-3 text-sm text-[#575246]">
              {t.common.noMatches} «{query}».
            </div>
          ) : (
            <ul className="divide-y-2 divide-[#1c1b18]/10 max-h-72 overflow-y-auto">
              {suggestions.map((pokemon, idx) => {
                const active = idx === activeIndex;
                const meta = getLocalizedPokemonMeta(pokemon, locale);
                return (
                  <li key={pokemon.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => commitSelection(pokemon)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#f4a216]/35' : 'bg-[#fbf8ee] hover:bg-[#f1ebd7]'
                      }`}
                    >
                      <PokemonVisual
                        pokemon={pokemon}
                        size="sm"
                        retroSprite={retroSprite}
                        className="shrink-0 bg-[#e8e2d0] border border-[#1c1b18]/30 rounded"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-bold text-sm text-[#1c1b18] truncate">
                            {meta.name}
                          </span>
                          <span className="text-xs font-mono tabular-nums font-semibold text-[#666153]">
                            No.{String(pokemon.id).padStart(4, '0')}
                          </span>
                        </div>
                        <div className="text-xs text-[#575246] truncate font-medium">
                          {getTypeLabel(pokemon.type1, locale, t.common.none)}
                          {pokemon.type2
                            ? ` / ${getTypeLabel(pokemon.type2, locale, t.common.none)}`
                            : ''}{' '}
                          · {meta.region} · G{pokemon.generation}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
