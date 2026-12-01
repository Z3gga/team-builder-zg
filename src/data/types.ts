import type { PokemonType } from '../types/pokemon'

export interface TypeInfo {
  key: PokemonType
  nameEs: string
  nameEn: string
  color: string
  bgColor: string
  borderColor: string
  textColor: string
}

export const POKEMON_TYPES: TypeInfo[] = [
  { key: 'normal', nameEs: 'Normal', nameEn: 'Normal', color: '#9FA19F', bgColor: 'bg-stone-500/20', borderColor: 'border-stone-500', textColor: 'text-stone-300' },
  { key: 'fire', nameEs: 'Fuego', nameEn: 'Fire', color: '#E62829', bgColor: 'bg-red-500/20', borderColor: 'border-red-500', textColor: 'text-red-400' },
  { key: 'water', nameEs: 'Agua', nameEn: 'Water', color: '#2980EF', bgColor: 'bg-blue-500/20', borderColor: 'border-blue-500', textColor: 'text-blue-400' },
  { key: 'grass', nameEs: 'Planta', nameEn: 'Grass', color: '#3FA129', bgColor: 'bg-emerald-500/20', borderColor: 'border-emerald-500', textColor: 'text-emerald-400' },
  { key: 'electric', nameEs: 'Eléctrico', nameEn: 'Electric', color: '#FAC000', bgColor: 'bg-yellow-500/20', borderColor: 'border-yellow-500', textColor: 'text-yellow-400' },
  { key: 'ice', nameEs: 'Hielo', nameEn: 'Ice', color: '#3DCEF3', bgColor: 'bg-cyan-500/20', borderColor: 'border-cyan-500', textColor: 'text-cyan-300' },
  { key: 'fighting', nameEs: 'Lucha', nameEn: 'Fighting', color: '#FF8000', bgColor: 'bg-orange-600/20', borderColor: 'border-orange-600', textColor: 'text-orange-400' },
  { key: 'poison', nameEs: 'Veneno', nameEn: 'Poison', color: '#9141CB', bgColor: 'bg-purple-500/20', borderColor: 'border-purple-500', textColor: 'text-purple-400' },
  { key: 'ground', nameEs: 'Tierra', nameEn: 'Ground', color: '#915121', bgColor: 'bg-amber-600/20', borderColor: 'border-amber-600', textColor: 'text-amber-400' },
  { key: 'flying', nameEs: 'Volador', nameEn: 'Flying', color: '#81B9EF', bgColor: 'bg-sky-400/20', borderColor: 'border-sky-400', textColor: 'text-sky-300' },
  { key: 'psychic', nameEs: 'Psíquico', nameEn: 'Psychic', color: '#EF4179', bgColor: 'bg-pink-500/20', borderColor: 'border-pink-500', textColor: 'text-pink-400' },
  { key: 'bug', nameEs: 'Bicho', nameEn: 'Bug', color: '#91A119', bgColor: 'bg-lime-500/20', borderColor: 'border-lime-500', textColor: 'text-lime-400' },
  { key: 'rock', nameEs: 'Roca', nameEn: 'Rock', color: '#AFA981', bgColor: 'bg-yellow-700/20', borderColor: 'border-yellow-700', textColor: 'text-yellow-600' },
  { key: 'ghost', nameEs: 'Fantasma', nameEn: 'Ghost', color: '#704170', bgColor: 'bg-indigo-700/20', borderColor: 'border-indigo-600', textColor: 'text-indigo-400' },
  { key: 'dragon', nameEs: 'Dragón', nameEn: 'Dragon', color: '#5060E1', bgColor: 'bg-violet-600/20', borderColor: 'border-violet-600', textColor: 'text-violet-400' },
  { key: 'steel', nameEs: 'Acero', nameEn: 'Steel', color: '#60A1B8', bgColor: 'bg-slate-400/20', borderColor: 'border-slate-400', textColor: 'text-slate-300' },
  { key: 'dark', nameEs: 'Siniestro', nameEn: 'Dark', color: '#624D4E', bgColor: 'bg-stone-800/40', borderColor: 'border-stone-600', textColor: 'text-stone-300' },
  { key: 'fairy', nameEs: 'Hada', nameEn: 'Fairy', color: '#EF70EF', bgColor: 'bg-rose-400/20', borderColor: 'border-rose-400', textColor: 'text-rose-300' },
]

/**
 * Matriz de efectividad ofensiva:
 * TYPE_CHART[tipoAtacante][tipoDefensor] = multiplicador de daño (0, 0.5, 1, 2)
 */
export const TYPE_CHART: Record<PokemonType, Record<PokemonType, number>> = {
  normal: {
    normal: 1, fire: 1, water: 1, grass: 1, electric: 1, ice: 1, fighting: 1, poison: 1,
    ground: 1, flying: 1, psychic: 1, bug: 1, rock: 0.5, ghost: 0, dragon: 1, steel: 0.5, dark: 1, fairy: 1
  },
  fire: {
    normal: 1, fire: 0.5, water: 0.5, grass: 2, electric: 1, ice: 2, fighting: 1, poison: 1,
    ground: 1, flying: 1, psychic: 1, bug: 2, rock: 0.5, ghost: 1, dragon: 0.5, steel: 2, dark: 1, fairy: 1
  },
  water: {
    normal: 1, fire: 2, water: 0.5, grass: 0.5, electric: 1, ice: 1, fighting: 1, poison: 1,
    ground: 2, flying: 1, psychic: 1, bug: 1, rock: 2, ghost: 1, dragon: 0.5, steel: 1, dark: 1, fairy: 1
  },
  grass: {
    normal: 1, fire: 0.5, water: 2, grass: 0.5, electric: 1, ice: 1, fighting: 1, poison: 0.5,
    ground: 2, flying: 0.5, psychic: 1, bug: 0.5, rock: 2, ghost: 1, dragon: 0.5, steel: 0.5, dark: 1, fairy: 1
  },
  electric: {
    normal: 1, fire: 1, water: 2, grass: 0.5, electric: 0.5, ice: 1, fighting: 1, poison: 1,
    ground: 0, flying: 2, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 0.5, steel: 1, dark: 1, fairy: 1
  },
  ice: {
    normal: 1, fire: 0.5, water: 0.5, grass: 2, electric: 1, ice: 0.5, fighting: 1, poison: 1,
    ground: 2, flying: 2, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 2, steel: 0.5, dark: 1, fairy: 1
  },
  fighting: {
    normal: 2, fire: 1, water: 1, grass: 1, electric: 1, ice: 2, fighting: 1, poison: 0.5,
    ground: 1, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dragon: 1, steel: 2, dark: 2, fairy: 0.5
  },
  poison: {
    normal: 1, fire: 1, water: 1, grass: 2, electric: 1, ice: 1, fighting: 1, poison: 0.5,
    ground: 0.5, flying: 1, psychic: 1, bug: 1, rock: 0.5, ghost: 0.5, dragon: 1, steel: 0, dark: 1, fairy: 2
  },
  ground: {
    normal: 1, fire: 2, water: 1, grass: 0.5, electric: 2, ice: 1, fighting: 1, poison: 2,
    ground: 1, flying: 0, psychic: 1, bug: 0.5, rock: 2, ghost: 1, dragon: 1, steel: 2, dark: 1, fairy: 1
  },
  flying: {
    normal: 1, fire: 1, water: 1, grass: 2, electric: 0.5, ice: 1, fighting: 2, poison: 1,
    ground: 1, flying: 1, psychic: 1, bug: 2, rock: 0.5, ghost: 1, dragon: 1, steel: 0.5, dark: 1, fairy: 1
  },
  psychic: {
    normal: 1, fire: 1, water: 1, grass: 1, electric: 1, ice: 1, fighting: 2, poison: 2,
    ground: 1, flying: 1, psychic: 0.5, bug: 1, rock: 1, ghost: 1, dragon: 1, steel: 0.5, dark: 0, fairy: 1
  },
  bug: {
    normal: 1, fire: 0.5, water: 1, grass: 2, electric: 1, ice: 1, fighting: 0.5, poison: 0.5,
    ground: 1, flying: 0.5, psychic: 2, bug: 1, rock: 1, ghost: 0.5, dragon: 1, steel: 0.5, dark: 2, fairy: 0.5
  },
  rock: {
    normal: 1, fire: 2, water: 1, grass: 1, electric: 1, ice: 2, fighting: 0.5, poison: 1,
    ground: 0.5, flying: 2, psychic: 1, bug: 2, rock: 1, ghost: 1, dragon: 1, steel: 0.5, dark: 1, fairy: 1
  },
  ghost: {
    normal: 0, fire: 1, water: 1, grass: 1, electric: 1, ice: 1, fighting: 1, poison: 1,
    ground: 1, flying: 1, psychic: 2, bug: 1, rock: 1, ghost: 2, dragon: 1, steel: 1, dark: 0.5, fairy: 1
  },
  dragon: {
    normal: 1, fire: 1, water: 1, grass: 1, electric: 1, ice: 1, fighting: 1, poison: 1,
    ground: 1, flying: 1, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 2, steel: 0.5, dark: 1, fairy: 0
  },
  steel: {
    normal: 1, fire: 0.5, water: 0.5, grass: 1, electric: 0.5, ice: 2, fighting: 1, poison: 1,
    ground: 1, flying: 1, psychic: 1, bug: 1, rock: 2, ghost: 1, dragon: 1, steel: 0.5, dark: 1, fairy: 2
  },
  dark: {
    normal: 1, fire: 1, water: 1, grass: 1, electric: 1, ice: 1, fighting: 0.5, poison: 1,
    ground: 1, flying: 1, psychic: 2, bug: 1, rock: 1, ghost: 2, dragon: 1, steel: 1, dark: 0.5, fairy: 0.5
  },
  fairy: {
    normal: 1, fire: 0.5, water: 1, grass: 1, electric: 1, ice: 1, fighting: 2, poison: 0.5,
    ground: 1, flying: 1, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 2, steel: 0.5, dark: 2, fairy: 1
  }
}
