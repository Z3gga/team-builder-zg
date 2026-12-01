import React from 'react'
import { Plus, Trash2, ShieldAlert, Zap, Undo2 } from 'lucide-react'
import type { Pokemon } from '../types/pokemon'
import { TypeBadge } from './TypeBadge'

interface PokemonSlotProps {
  index: number
  pokemon: Pokemon | null
  onOpenSearch: (index: number) => void
  onRemove: (index: number) => void
  onAbilityChange: (index: number, abilityName: string) => void
  onToggleMega: (index: number, megaFormId?: string) => void
}

export const PokemonSlot: React.FC<PokemonSlotProps> = ({
  index,
  pokemon,
  onOpenSearch,
  onRemove,
  onAbilityChange,
  onToggleMega,
}) => {
  if (!pokemon) {
    return (
      <button
        onClick={() => onOpenSearch(index)}
        className="group relative flex flex-col items-center justify-center min-h-[220px] rounded-2xl border-2 border-dashed border-slate-700/80 hover:border-rose-500/80 bg-slate-900/40 hover:bg-slate-900/80 transition-all duration-200 p-4 cursor-pointer text-slate-400 hover:text-rose-400"
      >
        <div className="w-12 h-12 rounded-full bg-slate-800/80 group-hover:bg-rose-500/20 group-hover:scale-110 flex items-center justify-center transition-all mb-2">
          <Plus className="w-6 h-6 group-hover:text-rose-400" />
        </div>
        <span className="font-semibold text-sm">Slot {index + 1}</span>
        <span className="text-xs text-slate-500">Haz clic para agregar</span>
      </button>
    )
  }

  const hasMegaOptions = pokemon.megaForms && pokemon.megaForms.length > 0

  return (
    <div className={`relative group flex flex-col justify-between min-h-[220px] rounded-2xl bg-slate-900/90 border transition-all shadow-lg p-3.5 ${
      pokemon.isMega 
        ? 'border-fuchsia-500/80 shadow-fuchsia-950/30 ring-1 ring-fuchsia-500/40' 
        : 'border-slate-700/70 hover:border-slate-600'
    }`}>
      {/* Botón eliminar */}
      <button
        onClick={() => onRemove(index)}
        className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-600/80 text-slate-400 hover:text-white transition-all cursor-pointer z-10"
        title="Quitar Pokémon"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {/* Cabecera / Imagen */}
      <div>
        <div className="flex items-center gap-2.5">
          <div
            onClick={() => onOpenSearch(index)}
            className={`relative w-16 h-16 sm:w-18 sm:h-18 shrink-0 rounded-xl border flex items-center justify-center overflow-hidden cursor-pointer group/img transition-all ${
              pokemon.isMega 
                ? 'bg-gradient-to-br from-fuchsia-950/60 via-purple-900/30 to-slate-950 border-fuchsia-500/70 shadow-lg shadow-fuchsia-950/50 ring-1 ring-fuchsia-500/30' 
                : 'bg-slate-950/60 border-slate-800 hover:border-rose-500/50'
            }`}
            title="Cambiar Pokémon"
          >
            {pokemon.isMega && (
              <div className="absolute top-1 right-1 z-10 w-2 h-2 rounded-full bg-fuchsia-400 animate-ping opacity-75" />
            )}
            <img
              src={pokemon.sprite}
              alt={pokemon.displayName}
              className={`w-16 h-16 sm:w-18 sm:h-18 object-contain pixelated group-hover/img:scale-110 transition-transform ${
                pokemon.isMega ? 'drop-shadow-[0_0_8px_rgba(217,70,239,0.5)]' : ''
              }`}
              loading="lazy"
            />
          </div>

          <div className="flex-1 min-w-0 pr-6">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-slate-400">#{String(pokemon.id).padStart(3, '0')}</span>
              {pokemon.isMega && (
                <span className="text-[10px] font-black tracking-wider uppercase px-1.5 py-0.2 rounded bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white shadow-xs">
                  MEGA
                </span>
              )}
            </div>
            <h3
              onClick={() => onOpenSearch(index)}
              className="font-bold text-slate-100 text-xs sm:text-sm truncate cursor-pointer hover:text-rose-400 transition-colors mt-0.5"
            >
              {pokemon.displayName}
            </h3>
            <div className="flex flex-wrap gap-1 mt-1.5">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} size="sm" />
              ))}
            </div>
          </div>
        </div>

        {/* Botón de Mega Evolución */}
        {hasMegaOptions && (
          <div className="mt-2.5">
            {pokemon.isMega ? (
              <button
                onClick={() => onToggleMega(index)}
                className="w-full flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-fuchsia-300 border border-fuchsia-500/40 text-xs font-bold transition-all cursor-pointer shadow-xs"
                title="Volver a la forma original"
              >
                <Undo2 className="w-3.5 h-3.5 text-fuchsia-400" />
                <span>Revertir Mega</span>
              </button>
            ) : pokemon.megaForms!.length === 1 ? (
              <button
                onClick={() => onToggleMega(index, pokemon.megaForms![0].id)}
                className="w-full flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg bg-gradient-to-r from-fuchsia-700/80 via-purple-600/80 to-pink-600/80 hover:from-fuchsia-600 hover:to-pink-500 text-white text-xs font-bold transition-all cursor-pointer shadow-sm hover:shadow-fuchsia-900/50"
                title="Activar Mega Evolución (puede cambiar tipos y habilidad)"
              >
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                <span>Mega Evolucionar</span>
              </button>
            ) : (
              <div className={`grid gap-1 ${pokemon.megaForms!.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {pokemon.megaForms!.map((mForm) => {
                  const label = mForm.displayName
                    .replace('Mega-', '')
                    .replace('Mega ', '')
                    .replace(pokemon.displayName, '')
                    .replace('Forma ', '')
                    .trim() || mForm.displayName

                  return (
                    <button
                      key={mForm.id}
                      onClick={() => onToggleMega(index, mForm.id)}
                      className="flex items-center justify-center gap-1 py-1 px-1 rounded-lg bg-gradient-to-r from-fuchsia-700/70 to-pink-600/70 hover:from-fuchsia-600 hover:to-pink-500 text-white text-[10px] font-bold transition-all cursor-pointer truncate"
                      title={`Activar ${mForm.displayName}`}
                    >
                      <Zap className="w-2.5 h-2.5 text-amber-300 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selector de habilidad (clave para coberturas) */}
      <div className="mt-2.5 pt-2 border-t border-slate-800/80">
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
          <ShieldAlert className="w-3 h-3 text-rose-400" />
          <span className="font-medium">Habilidad:</span>
        </div>
        <select
          value={pokemon.selectedAbility || pokemon.abilities[0]?.name || ''}
          onChange={(e) => onAbilityChange(index, e.target.value)}
          className="w-full bg-slate-950/90 border border-slate-700/80 hover:border-slate-600 rounded-lg text-xs py-1 px-2 text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-500 cursor-pointer truncate"
        >
          {pokemon.abilities.map((ability) => (
            <option key={ability.name} value={ability.name}>
              {ability.displayName} {ability.isHidden ? '(Oculta)' : ''}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
