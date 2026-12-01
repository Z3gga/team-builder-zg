export type PokemonType =
  | 'normal'
  | 'fire'
  | 'water'
  | 'grass'
  | 'electric'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'steel'
  | 'dark'
  | 'fairy'

export interface PokemonStat {
  name: string
  baseStat: number
}

export interface PokemonAbility {
  name: string
  displayName: string
  isHidden: boolean
}

export interface MegaForm {
  id: string // e.g. 'charizard-mega-x'
  name: string
  displayName: string
  types: PokemonType[]
  sprite: string
  abilities: PokemonAbility[]
}

export interface BaseForm {
  name: string
  displayName: string
  types: PokemonType[]
  sprite: string
  abilities: PokemonAbility[]
}

export interface Pokemon {
  id: number
  speciesName: string
  name: string
  displayName: string
  types: PokemonType[]
  sprite: string
  artWork: string
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  selectedAbility?: string
  isMega?: boolean
  megaForms?: MegaForm[]
  baseForm?: BaseForm
}

export interface PokemonListItem {
  id: number
  name: string
  displayName: string
  types?: PokemonType[]
  isFinal?: boolean
  inRegulationMc?: boolean
}

export type MultiplierValue = 0 | 0.25 | 0.5 | 0.75 | 1 | 1.5 | 2 | 3 | 4

export interface TypeDefensiveStats {
  type: PokemonType
  weak4x: number
  weak2x: number
  neutral1x: number
  resist05x: number
  resist025x: number
  immune0x: number
  netScore: number
}
