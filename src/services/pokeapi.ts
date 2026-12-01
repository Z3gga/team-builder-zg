import type { Pokemon, PokemonListItem, PokemonType } from '../types/pokemon'
import { MEGA_EVOLUTIONS } from '../data/megaEvolutions'
import { POKEMON_METADATA_LIST } from '../data/pokemonMetadata'

const POKEAPI_BASE = 'https://pokeapi.co/api/v2'
const DETAILS_CACHE_PREFIX = 'zg_pokeapi_pokemon_'

// Formateador de nombres legibles (e.g., tapu-koko -> Tapu Koko, urshifu-rapid-strike -> Urshifu Rapid-Strike)
export function formatPokemonName(name: string): string {
  if (!name) return ''
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * Obtiene la lista completa de Pokémon (~1025) con tipos y etapa evolutiva
 * para alimentar el autocompletado y filtros instantáneos del buscador.
 */
export async function getPokemonSpeciesList(): Promise<PokemonListItem[]> {
  return POKEMON_METADATA_LIST
}

/**
 * Obtiene la información completa de un Pokémon por nombre o ID.
 */
export async function getPokemonDetail(nameOrId: string | number): Promise<Pokemon | null> {
  const cleanKey = String(nameOrId).toLowerCase().trim()
  const key = `${DETAILS_CACHE_PREFIX}${cleanKey}`

  try {
    const cached = localStorage.getItem(key)
    if (cached) {
      const parsed = JSON.parse(cached)
      // Asegurarse de adjuntar megaForms si existen
      const species = (parsed.speciesName || parsed.name || '').toLowerCase()
      if (MEGA_EVOLUTIONS[species] && !parsed.megaForms) {
        parsed.megaForms = MEGA_EVOLUTIONS[species]
      }
      return parsed
    }

    const res = await fetch(`${POKEAPI_BASE}/pokemon/${cleanKey}`)
    if (!res.ok) throw new Error(`Pokémon no encontrado: ${nameOrId}`)
    const data = await res.json()

    const types: PokemonType[] = data.types.map((t: { type: { name: string } }) => t.type.name as PokemonType)
    const speciesName = data.species?.name || data.name
    const sprite =
      data.sprites?.other?.showdown?.front_default ||
      data.sprites?.front_default ||
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`

    const abilities = data.abilities.map((a: { ability: { name: string }; is_hidden: boolean }) => ({
      name: a.ability.name,
      displayName: formatPokemonName(a.ability.name),
      isHidden: a.is_hidden
    }))

    const megaForms = MEGA_EVOLUTIONS[speciesName.toLowerCase()] || []

    const pokemon: Pokemon = {
      id: data.id,
      speciesName: speciesName.toLowerCase(),
      name: data.name,
      displayName: formatPokemonName(data.name),
      types,
      sprite,
      artWork:
        data.sprites?.other?.['official-artwork']?.front_default ||
        data.sprites?.front_default ||
        '',
      stats: data.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
        name: s.stat.name,
        baseStat: s.base_stat
      })),
      abilities,
      selectedAbility: abilities[0]?.name,
      isMega: data.name.includes('-mega'),
      megaForms,
      baseForm: {
        name: data.name,
        displayName: formatPokemonName(data.name),
        types,
        sprite,
        abilities
      }
    }

    localStorage.setItem(key, JSON.stringify(pokemon))
    return pokemon
  } catch (error) {
    console.error('Error fetching pokemon detail:', error)
    return null
  }
}
