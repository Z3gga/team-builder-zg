import { useState, useEffect } from 'react'
import { Shield, Sparkles, RotateCcw, Layers, Zap } from 'lucide-react'
import type { Pokemon } from './types/pokemon'
import { PokemonSlot } from './components/PokemonCard'
import { PokemonSearchModal } from './components/PokemonSearchModal'
import { CoverageTable } from './components/CoverageTable'
import { TeamSummaryBanner } from './components/TeamSummaryBanner'
import { getPokemonDetail } from './services/pokeapi'

const TEAM_STORAGE_KEY = 'zg_pokemon_team'

export default function App() {
  const [team, setTeam] = useState<(Pokemon | null)[]>([null, null, null, null, null, null])
  const [searchSlot, setSearchSlot] = useState<number | null>(null)
  const [loadingPreset, setLoadingPreset] = useState(false)

  // Cargar equipo de localStorage al iniciar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(TEAM_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length === 6) {
          setTeam(parsed)
        }
      }
    } catch (e) {
      console.error('Error loading team from storage', e)
    }
  }, [])

  // Guardar cambios en el equipo
  const updateTeam = (newTeam: (Pokemon | null)[]) => {
    setTeam(newTeam)
    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(newTeam))
  }

  const handleSelectPokemon = (pokemon: Pokemon) => {
    if (searchSlot === null) return
    const updated = [...team]
    updated[searchSlot] = pokemon
    updateTeam(updated)
  }

  const handleRemovePokemon = (index: number) => {
    const updated = [...team]
    updated[index] = null
    updateTeam(updated)
  }

  const handleAbilityChange = (index: number, abilityName: string) => {
    const updated = [...team]
    const current = updated[index]
    if (current) {
      updated[index] = { ...current, selectedAbility: abilityName }
      updateTeam(updated)
    }
  }

  const handleToggleMega = (index: number, megaFormId?: string) => {
    const updated = [...team]
    const current = updated[index]
    if (!current) return

    if (megaFormId && current.megaForms) {
      const targetMega = current.megaForms.find(m => m.id === megaFormId)
      if (targetMega) {
        updated[index] = {
          ...current,
          isMega: true,
          name: targetMega.name,
          displayName: targetMega.displayName,
          types: targetMega.types,
          sprite: targetMega.sprite,
          abilities: targetMega.abilities,
          selectedAbility: targetMega.abilities[0]?.name
        }
        updateTeam(updated)
      }
    } else if (current.baseForm) {
      // Revertir a forma base
      updated[index] = {
        ...current,
        isMega: false,
        name: current.baseForm.name,
        displayName: current.baseForm.displayName,
        types: current.baseForm.types,
        sprite: current.baseForm.sprite,
        abilities: current.baseForm.abilities,
        selectedAbility: current.baseForm.abilities[0]?.name
      }
      updateTeam(updated)
    }
  }

  const handleResetTeam = () => {
    if (window.confirm('¿Deseas reiniciar los 6 slots del equipo?')) {
      const emptyTeam = [null, null, null, null, null, null]
      updateTeam(emptyTeam)
    }
  }

  // Cargar equipo balanceado de ejemplo (Garchomp, Corviknight, Rotom-Wash, Charizard, Skeledirge, Ting-Lu)
  const handleLoadPreset = async () => {
    setLoadingPreset(true)
    try {
      const presetNames = ['garchomp', 'corviknight', 'rotom-wash', 'charizard', 'skeledirge', 'ting-lu']
      const results = await Promise.all(presetNames.map(name => getPokemonDetail(name)))
      const newTeam: (Pokemon | null)[] = results.map(r => r ?? null)
      while (newTeam.length < 6) newTeam.push(null)
      updateTeam(newTeam)
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingPreset(false)
    }
  }

  // Cargar equipo temático con Megas de Leyendas Z-A
  const handleLoadZaPreset = async () => {
    setLoadingPreset(true)
    try {
      const zaPresetNames = ['clefable', 'feraligatr', 'meganium', 'skarmory', 'excadrill', 'dragonite']
      const results = await Promise.all(zaPresetNames.map(name => getPokemonDetail(name)))
      const newTeam: (Pokemon | null)[] = results.map(r => r ?? null)
      while (newTeam.length < 6) newTeam.push(null)
      updateTeam(newTeam)
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingPreset(false)
    }
  }

  const activeCount = team.filter(Boolean).length

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-950/40">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                PokéBuilder <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">ZG</span>
              </h1>
              <p className="text-xs text-slate-400">Team Builder & Cobertura Defensiva Dinámica</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLoadZaPreset}
              disabled={loadingPreset}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-fuchsia-950/40 hover:bg-fuchsia-900/60 text-fuchsia-300 border border-fuchsia-700/50 transition-colors cursor-pointer"
              title="Cargar equipo temático con Megas de Leyendas Z-A (Clefable, Feraligatr, Meganium, Skarmory, Excadrill, Dragonite)"
            >
              <Zap className="w-3.5 h-3.5 text-fuchsia-400" />
              Demo Leyendas Z-A
            </button>

            <button
              onClick={handleLoadPreset}
              disabled={loadingPreset}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
              title="Cargar equipo competitivo con opciones de Mega Evolución"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              {loadingPreset ? 'Cargando...' : 'Equipo Demo'}
            </button>

            <button
              onClick={handleResetTeam}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-rose-950/40 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-800/50 transition-colors cursor-pointer"
              title="Vaciar slots"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:px-6 space-y-6">
        {/* Sección de Slots de Pokémon */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-rose-500" />
              <h2 className="font-bold text-base text-slate-200">
                Tu Equipo ({activeCount}/6)
              </h2>
            </div>
            <span className="text-xs text-slate-400">
              Conectado a <span className="text-rose-400 font-mono">PokéAPI v2</span> con soporte para <span className="text-fuchsia-400 font-semibold">Mega Evoluciones</span>
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {team.map((pokemon, index) => (
              <PokemonSlot
                key={index}
                index={index}
                pokemon={pokemon}
                onOpenSearch={(idx) => setSearchSlot(idx)}
                onRemove={handleRemovePokemon}
                onAbilityChange={handleAbilityChange}
                onToggleMega={handleToggleMega}
              />
            ))}
          </div>
        </section>

        {/* Resumen y alertas inteligentes */}
        <section>
          <TeamSummaryBanner team={team} />
        </section>

        {/* Tabla Dinámica de Cobertura Defensiva */}
        <section>
          <CoverageTable team={team} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <p>Datos provistos por PokéAPI. Soporte completo de tipados, habilidades e inmunidades por Mega Evolución.</p>
      </footer>

      {/* Modal de búsqueda */}
      <PokemonSearchModal
        isOpen={searchSlot !== null}
        slotIndex={searchSlot}
        onClose={() => setSearchSlot(null)}
        onSelectPokemon={handleSelectPokemon}
      />
    </div>
  )
}
