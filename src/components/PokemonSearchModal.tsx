import React, { useState, useEffect, useMemo } from 'react'
import { Search, X, Loader2, Sparkles, Zap, Crown, Filter, Check } from 'lucide-react'
import type { PokemonListItem, Pokemon, PokemonType } from '../types/pokemon'
import { getPokemonSpeciesList, getPokemonDetail } from '../services/pokeapi'
import { MEGA_POKEMON_SPECIES_NAMES } from '../data/megaEvolutions'
import { POKEMON_TYPES } from '../data/types'
import { TypeBadge } from './TypeBadge'

interface PokemonSearchModalProps {
  isOpen: boolean
  slotIndex: number | null
  onClose: () => void
  onSelectPokemon: (pokemon: Pokemon) => void
}

export const PokemonSearchModal: React.FC<PokemonSearchModalProps> = ({
  isOpen,
  slotIndex,
  onClose,
  onSelectPokemon,
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [speciesList, setSpeciesList] = useState<PokemonListItem[]>([])
  const [loadingList, setLoadingList] = useState(false)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  
  // Filtros
  const [selectedType, setSelectedType] = useState<PokemonType | 'all'>('all')
  const [onlyFinalStage, setOnlyFinalStage] = useState(false)
  const [onlyMegas, setOnlyMegas] = useState(false)
  const [onlyRegulationMc, setOnlyRegulationMc] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setSearchTerm('')
      setSelectedId(null)
      if (speciesList.length === 0) {
        setLoadingList(true)
        getPokemonSpeciesList()
          .then(list => setSpeciesList(list))
          .finally(() => setLoadingList(false))
      }
    }
  }, [isOpen])

  // Filtrado reactivo rápido por nombre, ID, Tipo, Última Etapa, Megas y Regulación M-C
  const filteredList = useMemo(() => {
    const term = searchTerm.toLowerCase().trim()
    let base = speciesList

    // Filtro por Champions Regulación M-C
    if (onlyRegulationMc) {
      base = base.filter(p => p.inRegulationMc === true)
    }

    // Filtro por Mega Evolución
    if (onlyMegas || term === 'mega' || term.startsWith('mega ')) {
      base = base.filter(p => MEGA_POKEMON_SPECIES_NAMES.includes(p.name.toLowerCase()))
    }

    // Filtro por Última Etapa evolutiva
    if (onlyFinalStage) {
      base = base.filter(p => p.isFinal === true)
    }

    // Filtro por Tipo elemental (primario o secundario)
    if (selectedType !== 'all') {
      base = base.filter(p => p.types && p.types.includes(selectedType))
    }

    // Búsqueda por texto (nombre, ID o tipo en texto)
    if (term && term !== 'mega') {
      const cleanTerm = term.replace(/^mega\s*/, '')
      base = base.filter(p => 
        p.name.includes(cleanTerm) || 
        String(p.id).includes(cleanTerm) ||
        p.displayName.toLowerCase().includes(cleanTerm) ||
        (p.types && p.types.some(t => t.includes(cleanTerm)))
      )
    }

    return base.slice(0, 60)
  }, [searchTerm, speciesList, onlyMegas, onlyFinalStage, onlyRegulationMc, selectedType])

  const handleSelect = async (pokemonItem: PokemonListItem) => {
    setSelectedId(pokemonItem.id)
    setLoadingDetail(true)
    try {
      const detail = await getPokemonDetail(pokemonItem.name)
      if (detail) {
        onSelectPokemon(detail)
        onClose()
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingDetail(false)
      setSelectedId(null)
    }
  }

  const handleClearFilters = () => {
    setSelectedType('all')
    setOnlyFinalStage(false)
    setOnlyMegas(false)
    setOnlyRegulationMc(false)
    setSearchTerm('')
  }

  const hasActiveFilters = selectedType !== 'all' || onlyFinalStage || onlyMegas || onlyRegulationMc || searchTerm !== ''

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Encabezado */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-500" />
            <h2 className="text-base sm:text-lg font-bold text-white">
              Elegir Pokémon para el Slot {slotIndex !== null ? slotIndex + 1 : ''}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Buscador y Controles de Filtro */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800 space-y-2.5">
          {/* Barra de Búsqueda */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre, número o tipo (ej: Charizard, Dragon, 445)..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Selector de Tipos (Horizontal Scroll) */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
              <span className="flex items-center gap-1 font-semibold text-slate-300">
                <Filter className="w-3.5 h-3.5 text-rose-400" /> Filtrar por Tipo:
              </span>
              {hasActiveFilters && (
                <button
                  onClick={handleClearFilters}
                  className="text-rose-400 hover:text-rose-300 hover:underline cursor-pointer"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-700">
              <button
                onClick={() => setSelectedType('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedType === 'all'
                    ? 'bg-rose-600 text-white border-rose-500 shadow-xs'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-slate-200'
                }`}
              >
                Todos ({speciesList.length})
              </button>
              {POKEMON_TYPES.map((typeInfo) => {
                const isSelected = selectedType === typeInfo.key
                return (
                  <button
                    key={typeInfo.key}
                    onClick={() => setSelectedType(isSelected ? 'all' : typeInfo.key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border flex items-center gap-1 ${
                      isSelected
                        ? `${typeInfo.bgColor} ${typeInfo.borderColor} ${typeInfo.textColor} ring-2 ring-rose-500/50 shadow-xs font-bold`
                        : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span>{typeInfo.nameEs}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Botones de Filtro Rápido (Regulación M-C, Última Etapa y Megas) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {/* Botón: Champions Regulación M-C */}
              <button
                onClick={() => setOnlyRegulationMc(!onlyRegulationMc)}
                className={`flex items-center gap-1.5 px-3 py-1.2 rounded-lg border font-semibold transition-all cursor-pointer ${
                  onlyRegulationMc
                    ? 'bg-sky-500/25 border-sky-500 text-sky-300 shadow-xs ring-1 ring-sky-500/30'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
                title="Mostrar solo Pokémon permitidos en Pokémon Champions: Reglamento M-C (233 especies de WikiDex)"
              >
                <Filter className={`w-3.5 h-3.5 ${onlyRegulationMc ? 'text-sky-400' : 'text-slate-400'}`} />
                <span>🏆 Reg. M-C</span>
              </button>

              {/* Botón: Solo Última Etapa */}
              <button
                onClick={() => setOnlyFinalStage(!onlyFinalStage)}
                className={`flex items-center gap-1.5 px-3 py-1.2 rounded-lg border font-semibold transition-all cursor-pointer ${
                  onlyFinalStage
                    ? 'bg-amber-500/25 border-amber-500 text-amber-300 shadow-xs ring-1 ring-amber-500/30'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
                title="Mostrar solo Pokémon en su última fase evolutiva (excluye pre-evoluciones como Charmander o Ivysaur)"
              >
                <Crown className={`w-3.5 h-3.5 ${onlyFinalStage ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}`} />
                <span>Solo Última Etapa</span>
              </button>

              {/* Botón: Solo Megas */}
              <button
                onClick={() => setOnlyMegas(!onlyMegas)}
                className={`flex items-center gap-1.5 px-3 py-1.2 rounded-lg border font-semibold transition-all cursor-pointer ${
                  onlyMegas
                    ? 'bg-fuchsia-600/25 border-fuchsia-500 text-fuchsia-300 shadow-xs ring-1 ring-fuchsia-500/30'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
                title="Mostrar únicamente Pokémon con formas Megaevolucionadas"
              >
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                <span>Solo con Mega ({MEGA_POKEMON_SPECIES_NAMES.length})</span>
              </button>
            </div>

            <span className="text-slate-500 text-[11px]">
              Mostrando {filteredList.length} resultados
            </span>
          </div>
        </div>

        {/* Lista de resultados con tipos y etapa */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 divide-y divide-slate-800/40">
          {loadingList ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-rose-500 mb-2" />
              <span>Cargando Pokédex...</span>
            </div>
          ) : filteredList.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No se encontraron Pokémon con los filtros seleccionados.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filteredList.map((item) => {
                const hasMega = MEGA_POKEMON_SPECIES_NAMES.includes(item.name.toLowerCase())

                return (
                  <button
                    key={item.id}
                    disabled={loadingDetail}
                    onClick={() => handleSelect(item)}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 hover:border-rose-500/60 bg-slate-950/40 hover:bg-rose-950/20 text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${item.id}.png`}
                        alt={item.displayName}
                        className="w-12 h-12 object-contain pixelated group-hover:scale-110 transition-transform shrink-0"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-slate-500">#{String(item.id).padStart(3, '0')}</span>
                          {hasMega && (
                            <span className="text-[9px] font-black tracking-wider uppercase px-1 rounded bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/40">
                              ⚡ Mega
                            </span>
                          )}
                          {item.isFinal && (
                            <span className="text-[9px] font-semibold px-1 rounded bg-amber-500/15 text-amber-300/80 border border-amber-500/30" title="Etapa Final">
                              👑 Final
                            </span>
                          )}
                          {item.inRegulationMc && (
                            <span className="text-[9px] font-semibold px-1 rounded bg-sky-500/15 text-sky-300/80 border border-sky-500/30" title="Permitido en Reglamento M-C">
                              🏆 M-C
                            </span>
                          )}
                        </div>
                        <p className="font-semibold text-slate-200 group-hover:text-rose-400 text-xs sm:text-sm truncate">
                          {item.displayName}
                        </p>
                        {item.types && item.types.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {item.types.map((t) => (
                              <TypeBadge key={t} type={t} size="sm" />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    {loadingDetail && selectedId === item.id ? (
                      <Loader2 className="w-4 h-4 animate-spin text-rose-500 shrink-0" />
                    ) : null}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-950/80 border-t border-slate-800 text-xs text-slate-500 flex justify-between items-center">
          <span>{speciesList.length || '1025'} Pokémon en Pokédex</span>
          <span>Presiona ESC para salir</span>
        </div>
      </div>
    </div>
  )
}
