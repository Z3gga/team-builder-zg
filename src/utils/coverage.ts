import { TYPE_CHART } from '../data/types'
import type { MultiplierValue, Pokemon, PokemonType, TypeDefensiveStats } from '../types/pokemon'

/**
 * Calcula el multiplicador de daño que recibe un Pokémon con tipos dados
 * ante un ataque de tipo `attackingType`, tomando en cuenta habilidades defensivas clave.
 */
export function getDefensiveMultiplier(
  defendingTypes: PokemonType[],
  attackingType: PokemonType,
  abilityName?: string
): MultiplierValue {
  if (!defendingTypes || defendingTypes.length === 0) {
    return 1
  }

  const ability = abilityName?.toLowerCase().trim()

  // Inmunidades otorgadas por habilidades
  if (attackingType === 'ground' && (ability === 'levitate' || ability === 'earth-eater')) {
    return 0
  }
  if (
    attackingType === 'water' &&
    (ability === 'water-absorb' || ability === 'storm-drain' || ability === 'dry-skin' || ability === 'desolate-land')
  ) {
    // Desolate Land (Groudon Primigenio): El sol abrasador evapora los ataques de Agua por completo
    return 0
  }
  if (
    attackingType === 'electric' &&
    (ability === 'volt-absorb' || ability === 'lightning-rod' || ability === 'motor-drive')
  ) {
    return 0
  }
  if (
    attackingType === 'fire' &&
    (ability === 'flash-fire' || ability === 'well-baked-body' || ability === 'primordial-sea')
  ) {
    // Primordial Sea (Kyogre Primigenio): El diluvio anula los ataques de Fuego
    return 0
  }
  if (attackingType === 'grass' && ability === 'sap-sipper') {
    return 0
  }

  // Multiplicación de efectividad por cada tipo defensor
  let multiplier = 1
  for (const defType of defendingTypes) {
    let effectiveness = TYPE_CHART[attackingType]?.[defType] ?? 1

    // Delta Stream (Mega Rayquaza): Los ataques súper eficaces contra Volador (Eléctrico, Hielo, Roca) se reducen a neutrales
    if (ability === 'delta-stream' && defType === 'flying' && effectiveness > 1) {
      effectiveness = 1
    }

    multiplier *= effectiveness
  }

  // Modificadores de reducción de daño por habilidad
  if (ability === 'thick-fat' && (attackingType === 'fire' || attackingType === 'ice')) {
    multiplier *= 0.5
  }
  if (ability === 'purifying-salt' && attackingType === 'ghost') {
    multiplier *= 0.5
  }

  // Filter (Mega Aggron) / Solid Rock / Prism Armor: Reduce el daño supereficaz en un 25% (x0.75)
  if ((ability === 'filter' || ability === 'solid-rock' || ability === 'prism-armor') && multiplier > 1) {
    multiplier *= 0.75
  }

  // Wonder Guard (Shedinja): Solo recibe daño si es supereficaz (> 1)
  if (ability === 'wonder-guard' && multiplier <= 1) {
    return 0
  }

  // Normalizar a los valores estándar de Pokémon
  if (multiplier === 0) return 0
  if (multiplier <= 0.25) return 0.25
  if (multiplier <= 0.5) return 0.5
  if (multiplier === 0.75) return 0.75
  if (multiplier === 1.5) return 1.5
  if (multiplier === 3) return 3
  if (multiplier >= 4) return 4
  if (multiplier >= 2) return 2
  return 1
}

/**
 * Calcula el resumen de cobertura defensiva para todos los miembros del equipo
 */
export function calculateTeamCoverage(team: (Pokemon | null)[]): Record<PokemonType, TypeDefensiveStats> {
  const allTypes: PokemonType[] = [
    'normal', 'fire', 'water', 'grass', 'electric', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'steel', 'dark', 'fairy'
  ]

  const activeMembers = team.filter((p): p is Pokemon => p !== null)

  const stats: Record<PokemonType, TypeDefensiveStats> = {} as Record<PokemonType, TypeDefensiveStats>

  for (const atkType of allTypes) {
    let weak4x = 0
    let weak2x = 0
    let neutral1x = 0
    let resist05x = 0
    let resist025x = 0
    let immune0x = 0

    for (const member of activeMembers) {
      const mult = getDefensiveMultiplier(member.types, atkType, member.selectedAbility)
      if (mult >= 3) weak4x++
      else if (mult >= 1.5) weak2x++
      else if (mult === 1 || mult === 0.75) neutral1x++
      else if (mult === 0.5) resist05x++
      else if (mult === 0.25) resist025x++
      else if (mult === 0) immune0x++
    }

    const netScore =
      (resist05x + resist025x * 1.5 + immune0x * 2) - (weak2x + weak4x * 2)

    stats[atkType] = {
      type: atkType,
      weak4x,
      weak2x,
      neutral1x,
      resist05x,
      resist025x,
      immune0x,
      netScore
    }
  }

  return stats
}

/**
 * Retorna las clases visuales de Tailwind según el multiplicador defensivo
 */
export function getMultiplierBadgeStyles(multiplier: MultiplierValue): {
  badgeBg: string
  badgeText: string
  label: string
} {
  switch (multiplier) {
    case 4:
      return {
        badgeBg: 'bg-red-600/30 border-red-500 text-red-300 font-extrabold',
        badgeText: 'text-red-400',
        label: '4×'
      }
    case 3:
      return {
        badgeBg: 'bg-red-500/25 border-red-400 text-red-200 font-bold',
        badgeText: 'text-red-300',
        label: '3× (Filtro)'
      }
    case 2:
      return {
        badgeBg: 'bg-amber-600/25 border-amber-500 text-amber-300 font-bold',
        badgeText: 'text-amber-400',
        label: '2×'
      }
    case 1.5:
      return {
        badgeBg: 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold',
        badgeText: 'text-amber-300',
        label: '1.5× (Filtro)'
      }
    case 0.75:
      return {
        badgeBg: 'bg-slate-700/40 border-slate-600 text-slate-300 font-medium',
        badgeText: 'text-slate-300',
        label: '¾×'
      }
    case 0.5:
      return {
        badgeBg: 'bg-emerald-600/25 border-emerald-500 text-emerald-300 font-semibold',
        badgeText: 'text-emerald-400',
        label: '½×'
      }
    case 0.25:
      return {
        badgeBg: 'bg-emerald-500/35 border-emerald-400 text-emerald-200 font-extrabold',
        badgeText: 'text-emerald-300',
        label: '¼×'
      }
    case 0:
      return {
        badgeBg: 'bg-indigo-600/30 border-indigo-400 text-indigo-300 font-black',
        badgeText: 'text-indigo-300',
        label: '0×'
      }
    case 1:
    default:
      return {
        badgeBg: 'bg-slate-800/40 border-slate-700/50 text-slate-500',
        badgeText: 'text-slate-500',
        label: '-'
      }
  }
}
