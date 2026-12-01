import type { MegaForm, PokemonType } from '../types/pokemon'

export interface RegionMegaGroup {
  region: string
  count: number
  species: string[]
}

export const MEGA_EVOLUTIONS: Record<string, MegaForm[]> = {
  // ==========================================
  // KANTO (21 formas)
  // ==========================================
  venusaur: [
    {
      id: 'venusaur-mega',
      name: 'venusaur-mega',
      displayName: 'Mega-Venusaur',
      types: ['grass', 'poison'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10033.png',
      abilities: [{ name: 'thick-fat', displayName: 'Thick Fat (Sebo)', isHidden: false }]
    }
  ],
  charizard: [
    {
      id: 'charizard-mega-x',
      name: 'charizard-mega-x',
      displayName: 'Mega-Charizard X',
      types: ['fire', 'dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10034.png',
      abilities: [{ name: 'tough-claws', displayName: 'Tough Claws (Garra Dura)', isHidden: false }]
    },
    {
      id: 'charizard-mega-y',
      name: 'charizard-mega-y',
      displayName: 'Mega-Charizard Y',
      types: ['fire', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10035.png',
      abilities: [{ name: 'drought', displayName: 'Drought (Sequía)', isHidden: false }]
    }
  ],
  blastoise: [
    {
      id: 'blastoise-mega',
      name: 'blastoise-mega',
      displayName: 'Mega-Blastoise',
      types: ['water'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10036.png',
      abilities: [{ name: 'mega-launcher', displayName: 'Mega Launcher (Megadisparador)', isHidden: false }]
    }
  ],
  beedrill: [
    {
      id: 'beedrill-mega',
      name: 'beedrill-mega',
      displayName: 'Mega-Beedrill',
      types: ['bug', 'poison'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10090.png',
      abilities: [{ name: 'adaptability', displayName: 'Adaptability (Adaptable)', isHidden: false }]
    }
  ],
  pidgeot: [
    {
      id: 'pidgeot-mega',
      name: 'pidgeot-mega',
      displayName: 'Mega-Pidgeot',
      types: ['normal', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10073.png',
      abilities: [{ name: 'no-guard', displayName: 'No Guard (Indefenso)', isHidden: false }]
    }
  ],
  raichu: [
    {
      id: 'raichu-mega-x',
      name: 'raichu-mega-x',
      displayName: 'Mega-Raichu X',
      types: ['electric', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png',
      abilities: [{ name: 'surge-surfer', displayName: 'Surge Surfer', isHidden: false }]
    },
    {
      id: 'raichu-mega-y',
      name: 'raichu-mega-y',
      displayName: 'Mega-Raichu Y',
      types: ['electric'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png',
      abilities: [{ name: 'lightning-rod', displayName: 'Lightning Rod (Pararrayos)', isHidden: false }]
    }
  ],
  clefable: [
    {
      id: 'clefable-mega',
      name: 'clefable-mega',
      displayName: 'Mega-Clefable',
      types: ['fairy', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/36.png',
      abilities: [{ name: 'magic-bounce', displayName: 'Magic Bounce (Espejo Mágico)', isHidden: false }]
    }
  ],
  alakazam: [
    {
      id: 'alakazam-mega',
      name: 'alakazam-mega',
      displayName: 'Mega-Alakazam',
      types: ['psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10037.png',
      abilities: [{ name: 'trace', displayName: 'Trace (Rastro)', isHidden: false }]
    }
  ],
  victreebel: [
    {
      id: 'victreebel-mega',
      name: 'victreebel-mega',
      displayName: 'Mega-Victreebel',
      types: ['grass', 'poison'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/71.png',
      abilities: [{ name: 'contrary', displayName: 'Contrary (Respondón/Revés)', isHidden: false }]
    }
  ],
  slowbro: [
    {
      id: 'slowbro-mega',
      name: 'slowbro-mega',
      displayName: 'Mega-Slowbro',
      types: ['water', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10071.png',
      abilities: [{ name: 'shell-armor', displayName: 'Shell Armor (Caparazón)', isHidden: false }]
    }
  ],
  gengar: [
    {
      id: 'gengar-mega',
      name: 'gengar-mega',
      displayName: 'Mega-Gengar',
      types: ['ghost', 'poison'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10038.png',
      abilities: [{ name: 'shadow-tag', displayName: 'Shadow Tag (Sombra Trampa)', isHidden: false }]
    }
  ],
  kangaskhan: [
    {
      id: 'kangaskhan-mega',
      name: 'kangaskhan-mega',
      displayName: 'Mega-Kangaskhan',
      types: ['normal'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10039.png',
      abilities: [{ name: 'parental-bond', displayName: 'Parental Bond (Amor Filial)', isHidden: false }]
    }
  ],
  starmie: [
    {
      id: 'starmie-mega',
      name: 'starmie-mega',
      displayName: 'Mega-Starmie',
      types: ['water', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/121.png',
      abilities: [{ name: 'huge-power', displayName: 'Huge Power (Potencia)', isHidden: false }]
    }
  ],
  pinsir: [
    {
      id: 'pinsir-mega',
      name: 'pinsir-mega',
      displayName: 'Mega-Pinsir',
      types: ['bug', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10040.png',
      abilities: [{ name: 'aerilate', displayName: 'Aerilate (Piel Celeste)', isHidden: false }]
    }
  ],
  gyarados: [
    {
      id: 'gyarados-mega',
      name: 'gyarados-mega',
      displayName: 'Mega-Gyarados',
      types: ['water', 'dark'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10041.png',
      abilities: [{ name: 'mold-breaker', displayName: 'Mold Breaker (Rompemoldes)', isHidden: false }]
    }
  ],
  aerodactyl: [
    {
      id: 'aerodactyl-mega',
      name: 'aerodactyl-mega',
      displayName: 'Mega-Aerodactyl',
      types: ['rock', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10042.png',
      abilities: [{ name: 'tough-claws', displayName: 'Tough Claws (Garra Dura)', isHidden: false }]
    }
  ],
  dragonite: [
    {
      id: 'dragonite-mega',
      name: 'dragonite-mega',
      displayName: 'Mega-Dragonite',
      types: ['dragon', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png',
      abilities: [{ name: 'multiscale', displayName: 'Multiscale (Compensación)', isHidden: false }]
    }
  ],
  mewtwo: [
    {
      id: 'mewtwo-mega-x',
      name: 'mewtwo-mega-x',
      displayName: 'Mega-Mewtwo X',
      types: ['psychic', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10043.png',
      abilities: [{ name: 'steadfast', displayName: 'Steadfast (Impasible)', isHidden: false }]
    },
    {
      id: 'mewtwo-mega-y',
      name: 'mewtwo-mega-y',
      displayName: 'Mega-Mewtwo Y',
      types: ['psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10044.png',
      abilities: [{ name: 'insomnia', displayName: 'Insomnia (Insomnio)', isHidden: false }]
    }
  ],

  // ==========================================
  // JOHTO (9 formas)
  // ==========================================
  meganium: [
    {
      id: 'meganium-mega',
      name: 'meganium-mega',
      displayName: 'Mega-Meganium',
      types: ['grass', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/154.png',
      abilities: [{ name: 'triage', displayName: 'Triage (Primer Auxilio)', isHidden: false }]
    }
  ],
  feraligatr: [
    {
      id: 'feraligatr-mega',
      name: 'feraligatr-mega',
      displayName: 'Mega-Feraligatr',
      types: ['water', 'dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/160.png',
      abilities: [{ name: 'strong-jaw', displayName: 'Strong Jaw (Mandíbula Fuerte)', isHidden: false }]
    }
  ],
  ampharos: [
    {
      id: 'ampharos-mega',
      name: 'ampharos-mega',
      displayName: 'Mega-Ampharos',
      types: ['electric', 'dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10045.png',
      abilities: [{ name: 'mold-breaker', displayName: 'Mold Breaker (Rompemoldes)', isHidden: false }]
    }
  ],
  steelix: [
    {
      id: 'steelix-mega',
      name: 'steelix-mega',
      displayName: 'Mega-Steelix',
      types: ['steel', 'ground'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10072.png',
      abilities: [{ name: 'sand-force', displayName: 'Sand Force (Poder Arena)', isHidden: false }]
    }
  ],
  scizor: [
    {
      id: 'scizor-mega',
      name: 'scizor-mega',
      displayName: 'Mega-Scizor',
      types: ['bug', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10046.png',
      abilities: [{ name: 'technician', displayName: 'Technician (Experto)', isHidden: false }]
    }
  ],
  heracross: [
    {
      id: 'heracross-mega',
      name: 'heracross-mega',
      displayName: 'Mega-Heracross',
      types: ['bug', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10047.png',
      abilities: [{ name: 'skill-link', displayName: 'Skill Link (Encadenado)', isHidden: false }]
    }
  ],
  skarmory: [
    {
      id: 'skarmory-mega',
      name: 'skarmory-mega',
      displayName: 'Mega-Skarmory',
      types: ['steel', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/227.png',
      abilities: [{ name: 'sturdy', displayName: 'Sturdy (Robustez)', isHidden: false }]
    }
  ],
  houndoom: [
    {
      id: 'houndoom-mega',
      name: 'houndoom-mega',
      displayName: 'Mega-Houndoom',
      types: ['dark', 'fire'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10048.png',
      abilities: [{ name: 'solar-power', displayName: 'Solar Power (Poder Solar)', isHidden: false }]
    }
  ],
  tyranitar: [
    {
      id: 'tyranitar-mega',
      name: 'tyranitar-mega',
      displayName: 'Mega-Tyranitar',
      types: ['rock', 'dark'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10049.png',
      abilities: [{ name: 'sand-stream', displayName: 'Sand Stream (Chorro Arena)', isHidden: false }]
    }
  ],

  // ==========================================
  // HOENN (22 formas)
  // ==========================================
  sceptile: [
    {
      id: 'sceptile-mega',
      name: 'sceptile-mega',
      displayName: 'Mega-Sceptile',
      types: ['grass', 'dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10065.png',
      abilities: [{ name: 'lightning-rod', displayName: 'Lightning Rod (Pararrayos)', isHidden: false }]
    }
  ],
  blaziken: [
    {
      id: 'blaziken-mega',
      name: 'blaziken-mega',
      displayName: 'Mega-Blaziken',
      types: ['fire', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10050.png',
      abilities: [{ name: 'speed-boost', displayName: 'Speed Boost (Impulso)', isHidden: false }]
    }
  ],
  swampert: [
    {
      id: 'swampert-mega',
      name: 'swampert-mega',
      displayName: 'Mega-Swampert',
      types: ['water', 'ground'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10064.png',
      abilities: [{ name: 'swift-swim', displayName: 'Swift Swim (Nado Rápido)', isHidden: false }]
    }
  ],
  gardevoir: [
    {
      id: 'gardevoir-mega',
      name: 'gardevoir-mega',
      displayName: 'Mega-Gardevoir',
      types: ['psychic', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10051.png',
      abilities: [{ name: 'pixilate', displayName: 'Pixilate (Piel Feérica)', isHidden: false }]
    }
  ],
  sableye: [
    {
      id: 'sableye-mega',
      name: 'sableye-mega',
      displayName: 'Mega-Sableye',
      types: ['dark', 'ghost'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10066.png',
      abilities: [{ name: 'magic-bounce', displayName: 'Magic Bounce (Espejo Mágico)', isHidden: false }]
    }
  ],
  mawile: [
    {
      id: 'mawile-mega',
      name: 'mawile-mega',
      displayName: 'Mega-Mawile',
      types: ['steel', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10052.png',
      abilities: [{ name: 'huge-power', displayName: 'Huge Power (Potencia)', isHidden: false }]
    }
  ],
  aggron: [
    {
      id: 'aggron-mega',
      name: 'aggron-mega',
      displayName: 'Mega-Aggron',
      types: ['steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10053.png',
      abilities: [{ name: 'filter', displayName: 'Filter (Filtro)', isHidden: false }]
    }
  ],
  medicham: [
    {
      id: 'medicham-mega',
      name: 'medicham-mega',
      displayName: 'Mega-Medicham',
      types: ['fighting', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10054.png',
      abilities: [{ name: 'pure-power', displayName: 'Pure Power (Energía Pura)', isHidden: false }]
    }
  ],
  manectric: [
    {
      id: 'manectric-mega',
      name: 'manectric-mega',
      displayName: 'Mega-Manectric',
      types: ['electric'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10055.png',
      abilities: [{ name: 'intimidate', displayName: 'Intimidate (Intimidación)', isHidden: false }]
    }
  ],
  sharpedo: [
    {
      id: 'sharpedo-mega',
      name: 'sharpedo-mega',
      displayName: 'Mega-Sharpedo',
      types: ['water', 'dark'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10070.png',
      abilities: [{ name: 'strong-jaw', displayName: 'Strong Jaw (Mandíbula Fuerte)', isHidden: false }]
    }
  ],
  camerupt: [
    {
      id: 'camerupt-mega',
      name: 'camerupt-mega',
      displayName: 'Mega-Camerupt',
      types: ['fire', 'ground'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10087.png',
      abilities: [{ name: 'sheer-force', displayName: 'Sheer Force (Potencia Bruta)', isHidden: false }]
    }
  ],
  altaria: [
    {
      id: 'altaria-mega',
      name: 'altaria-mega',
      displayName: 'Mega-Altaria',
      types: ['dragon', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10067.png',
      abilities: [{ name: 'pixilate', displayName: 'Pixilate (Piel Feérica)', isHidden: false }]
    }
  ],
  banette: [
    {
      id: 'banette-mega',
      name: 'banette-mega',
      displayName: 'Mega-Banette',
      types: ['ghost'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10056.png',
      abilities: [{ name: 'prankster', displayName: 'Prankster (Bromista)', isHidden: false }]
    }
  ],
  chimecho: [
    {
      id: 'chimecho-mega',
      name: 'chimecho-mega',
      displayName: 'Mega-Chimecho',
      types: ['psychic', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/358.png',
      abilities: [{ name: 'levitate', displayName: 'Levitate (Levitación)', isHidden: false }]
    }
  ],
  absol: [
    {
      id: 'absol-mega',
      name: 'absol-mega',
      displayName: 'Mega-Absol',
      types: ['dark'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10057.png',
      abilities: [{ name: 'magic-bounce', displayName: 'Magic Bounce (Espejo Mágico)', isHidden: false }]
    },
    {
      id: 'absol-mega-z',
      name: 'absol-mega-z',
      displayName: 'Mega-Absol Z',
      types: ['dark', 'ghost'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/359.png',
      abilities: [{ name: 'sharpness', displayName: 'Sharpness (Cortante)', isHidden: false }]
    }
  ],
  glalie: [
    {
      id: 'glalie-mega',
      name: 'glalie-mega',
      displayName: 'Mega-Glalie',
      types: ['ice'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10074.png',
      abilities: [{ name: 'refrigerate', displayName: 'Refrigerate (Piel Helada)', isHidden: false }]
    }
  ],
  salamence: [
    {
      id: 'salamence-mega',
      name: 'salamence-mega',
      displayName: 'Mega-Salamence',
      types: ['dragon', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10089.png',
      abilities: [{ name: 'aerilate', displayName: 'Aerilate (Piel Celeste)', isHidden: false }]
    }
  ],
  metagross: [
    {
      id: 'metagross-mega',
      name: 'metagross-mega',
      displayName: 'Mega-Metagross',
      types: ['steel', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10076.png',
      abilities: [{ name: 'tough-claws', displayName: 'Tough Claws (Garra Dura)', isHidden: false }]
    }
  ],
  latias: [
    {
      id: 'latias-mega',
      name: 'latias-mega',
      displayName: 'Mega-Latias',
      types: ['dragon', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10062.png',
      abilities: [{ name: 'levitate', displayName: 'Levitate (Levitación)', isHidden: false }]
    }
  ],
  latios: [
    {
      id: 'latios-mega',
      name: 'latios-mega',
      displayName: 'Mega-Latios',
      types: ['dragon', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10063.png',
      abilities: [{ name: 'levitate', displayName: 'Levitate (Levitación)', isHidden: false }]
    }
  ],
  rayquaza: [
    {
      id: 'rayquaza-mega',
      name: 'rayquaza-mega',
      displayName: 'Mega-Rayquaza',
      types: ['dragon', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10079.png',
      abilities: [{ name: 'delta-stream', displayName: 'Delta Stream (Ráfaga Delta)', isHidden: false }]
    }
  ],

  // ==========================================
  // SINNOH (9 formas)
  // ==========================================
  staraptor: [
    {
      id: 'staraptor-mega',
      name: 'staraptor-mega',
      displayName: 'Mega-Staraptor',
      types: ['fighting', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/398.png',
      abilities: [{ name: 'contrary', displayName: 'Contrary (Respondón)', isHidden: false }]
    }
  ],
  lopunny: [
    {
      id: 'lopunny-mega',
      name: 'lopunny-mega',
      displayName: 'Mega-Lopunny',
      types: ['normal', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10088.png',
      abilities: [{ name: 'scrappy', displayName: 'Scrappy (Intrépido)', isHidden: false }]
    }
  ],
  garchomp: [
    {
      id: 'garchomp-mega',
      name: 'garchomp-mega',
      displayName: 'Mega-Garchomp',
      types: ['dragon', 'ground'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10058.png',
      abilities: [{ name: 'sand-force', displayName: 'Sand Force (Poder Arena)', isHidden: false }]
    },
    {
      id: 'garchomp-mega-z',
      name: 'garchomp-mega-z',
      displayName: 'Mega-Garchomp Z',
      types: ['dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/445.png',
      abilities: [{ name: 'levitate', displayName: 'Levitate (Levitación)', isHidden: false }]
    }
  ],
  lucario: [
    {
      id: 'lucario-mega',
      name: 'lucario-mega',
      displayName: 'Mega-Lucario',
      types: ['fighting', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10059.png',
      abilities: [{ name: 'adaptability', displayName: 'Adaptability (Adaptable)', isHidden: false }]
    },
    {
      id: 'lucario-mega-z',
      name: 'lucario-mega-z',
      displayName: 'Mega-Lucario Z',
      types: ['fighting', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png',
      abilities: [{ name: 'inner-focus', displayName: 'Aura Protectora', isHidden: false }]
    }
  ],
  abomasnow: [
    {
      id: 'abomasnow-mega',
      name: 'abomasnow-mega',
      displayName: 'Mega-Abomasnow',
      types: ['grass', 'ice'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10060.png',
      abilities: [{ name: 'snow-warning', displayName: 'Snow Warning (Nevada)', isHidden: false }]
    }
  ],
  gallade: [
    {
      id: 'gallade-mega',
      name: 'gallade-mega',
      displayName: 'Mega-Gallade',
      types: ['psychic', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10068.png',
      abilities: [{ name: 'inner-focus', displayName: 'Inner Focus (Foco Interno)', isHidden: false }]
    }
  ],
  froslass: [
    {
      id: 'froslass-mega',
      name: 'froslass-mega',
      displayName: 'Mega-Froslass',
      types: ['ice', 'ghost'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/478.png',
      abilities: [{ name: 'snow-warning', displayName: 'Snow Warning (Nevada)', isHidden: false }]
    }
  ],

  // ==========================================
  // UNOVA / TESELIA (10 formas)
  // ==========================================
  heatran: [
    {
      id: 'heatran-mega',
      name: 'heatran-mega',
      displayName: 'Mega-Heatran',
      types: ['fire', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/485.png',
      abilities: [{ name: 'flash-fire', displayName: 'Flash Fire (Absorbe Fuego)', isHidden: false }]
    }
  ],
  darkrai: [
    {
      id: 'darkrai-mega',
      name: 'darkrai-mega',
      displayName: 'Mega-Darkrai',
      types: ['dark'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/491.png',
      abilities: [{ name: 'bad-dreams', displayName: 'Bad Dreams (Mal Sueño)', isHidden: false }]
    }
  ],
  emboar: [
    {
      id: 'emboar-mega',
      name: 'emboar-mega',
      displayName: 'Mega-Emboar',
      types: ['fire', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/500.png',
      abilities: [{ name: 'reckless', displayName: 'Reckless (Audaz)', isHidden: false }]
    }
  ],
  excadrill: [
    {
      id: 'excadrill-mega',
      name: 'excadrill-mega',
      displayName: 'Mega-Excadrill',
      types: ['ground', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/530.png',
      abilities: [{ name: 'sand-rush', displayName: 'Sand Rush (Ímpetu Arena)', isHidden: false }]
    }
  ],
  audino: [
    {
      id: 'audino-mega',
      name: 'audino-mega',
      displayName: 'Mega-Audino',
      types: ['normal', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10069.png',
      abilities: [{ name: 'healer', displayName: 'Healer (Alma Cura)', isHidden: false }]
    }
  ],
  scolipede: [
    {
      id: 'scolipede-mega',
      name: 'scolipede-mega',
      displayName: 'Mega-Scolipede',
      types: ['bug', 'poison'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/545.png',
      abilities: [{ name: 'speed-boost', displayName: 'Speed Boost (Impulso)', isHidden: false }]
    }
  ],
  scrafty: [
    {
      id: 'scrafty-mega',
      name: 'scrafty-mega',
      displayName: 'Mega-Scrafty',
      types: ['dark', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/560.png',
      abilities: [{ name: 'intimidate', displayName: 'Intimidate (Intimidación)', isHidden: false }]
    }
  ],
  eelektross: [
    {
      id: 'eelektross-mega',
      name: 'eelektross-mega',
      displayName: 'Mega-Eelektross',
      types: ['electric'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/604.png',
      abilities: [{ name: 'levitate', displayName: 'Levitate (Levitación)', isHidden: false }]
    }
  ],
  chandelure: [
    {
      id: 'chandelure-mega',
      name: 'chandelure-mega',
      displayName: 'Mega-Chandelure',
      types: ['ghost', 'fire'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/609.png',
      abilities: [{ name: 'flash-fire', displayName: 'Flash Fire (Absorbe Fuego)', isHidden: false }]
    }
  ],
  golurk: [
    {
      id: 'golurk-mega',
      name: 'golurk-mega',
      displayName: 'Mega-Golurk',
      types: ['ground', 'ghost'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/623.png',
      abilities: [{ name: 'unseen-fist', displayName: 'Puño Invisible', isHidden: false }]
    }
  ],

  // ==========================================
  // KALOS (12 formas)
  // ==========================================
  chesnaught: [
    {
      id: 'chesnaught-mega',
      name: 'chesnaught-mega',
      displayName: 'Mega-Chesnaught',
      types: ['grass', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/652.png',
      abilities: [{ name: 'bulletproof', displayName: 'Bulletproof (Antibalas)', isHidden: false }]
    }
  ],
  delphox: [
    {
      id: 'delphox-mega',
      name: 'delphox-mega',
      displayName: 'Mega-Delphox',
      types: ['fire', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/655.png',
      abilities: [{ name: 'magic-guard', displayName: 'Magic Guard (Muro Mágico)', isHidden: false }]
    }
  ],
  greninja: [
    {
      id: 'greninja-mega',
      name: 'greninja-mega',
      displayName: 'Mega-Greninja',
      types: ['water', 'dark'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/658.png',
      abilities: [{ name: 'protean', displayName: 'Protean (Mutatipo)', isHidden: false }]
    }
  ],
  pyroar: [
    {
      id: 'pyroar-mega',
      name: 'pyroar-mega',
      displayName: 'Mega-Pyroar',
      types: ['fire', 'normal'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/668.png',
      abilities: [{ name: 'moxie', displayName: 'Moxie (Autoestima)', isHidden: false }]
    }
  ],
  floette: [
    {
      id: 'floette-mega',
      name: 'floette-mega',
      displayName: 'Mega-Floette',
      types: ['fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/670.png',
      abilities: [{ name: 'fairy-aura', displayName: 'Fairy Aura (Aura Feérica)', isHidden: false }]
    }
  ],
  meowstic: [
    {
      id: 'meowstic-mega',
      name: 'meowstic-mega',
      displayName: 'Mega-Meowstic',
      types: ['psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/678.png',
      abilities: [{ name: 'trace', displayName: 'Trace (Calco)', isHidden: false }]
    }
  ],
  malamar: [
    {
      id: 'malamar-mega',
      name: 'malamar-mega',
      displayName: 'Mega-Malamar',
      types: ['dark', 'psychic'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/687.png',
      abilities: [{ name: 'contrary', displayName: 'Contrary (Respondón)', isHidden: false }]
    }
  ],
  barbaracle: [
    {
      id: 'barbaracle-mega',
      name: 'barbaracle-mega',
      displayName: 'Mega-Barbaracle',
      types: ['rock', 'fighting'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/689.png',
      abilities: [{ name: 'tough-claws', displayName: 'Tough Claws (Garra Dura)', isHidden: false }]
    }
  ],
  dragalge: [
    {
      id: 'dragalge-mega',
      name: 'dragalge-mega',
      displayName: 'Mega-Dragalge',
      types: ['poison', 'dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/691.png',
      abilities: [{ name: 'adaptability', displayName: 'Adaptability (Adaptable)', isHidden: false }]
    }
  ],
  hawlucha: [
    {
      id: 'hawlucha-mega',
      name: 'hawlucha-mega',
      displayName: 'Mega-Hawlucha',
      types: ['fighting', 'flying'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/701.png',
      abilities: [{ name: 'no-guard', displayName: 'No Guard (Indefenso)', isHidden: false }]
    }
  ],
  zygarde: [
    {
      id: 'zygarde-mega',
      name: 'zygarde-mega',
      displayName: 'Mega-Zygarde',
      types: ['dragon', 'ground'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/718.png',
      abilities: [{ name: 'power-construct', displayName: 'Power Construct (Agrupamiento)', isHidden: false }]
    }
  ],
  diancie: [
    {
      id: 'diancie-mega',
      name: 'diancie-mega',
      displayName: 'Mega-Diancie',
      types: ['rock', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10075.png',
      abilities: [{ name: 'magic-bounce', displayName: 'Magic Bounce (Espejo Mágico)', isHidden: false }]
    }
  ],

  // ==========================================
  // ALOLA Y GENERACIONES POSTERIORES (12 formas)
  // ==========================================
  crabominable: [
    {
      id: 'crabominable-mega',
      name: 'crabominable-mega',
      displayName: 'Mega-Crabominable',
      types: ['fighting', 'ice'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/740.png',
      abilities: [{ name: 'iron-fist', displayName: 'Iron Fist (Puño Férreo)', isHidden: false }]
    }
  ],
  golisopod: [
    {
      id: 'golisopod-mega',
      name: 'golisopod-mega',
      displayName: 'Mega-Golisopod',
      types: ['bug', 'water'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/768.png',
      abilities: [{ name: 'tough-claws', displayName: 'Tough Claws (Garra Dura)', isHidden: false }]
    }
  ],
  drampa: [
    {
      id: 'drampa-mega',
      name: 'drampa-mega',
      displayName: 'Mega-Drampa',
      types: ['normal', 'dragon'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/780.png',
      abilities: [{ name: 'berserk', displayName: 'Berserk (Cólera)', isHidden: false }]
    }
  ],
  magearna: [
    {
      id: 'magearna-mega',
      name: 'magearna-mega',
      displayName: 'Mega-Magearna',
      types: ['steel', 'fairy'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/801.png',
      abilities: [{ name: 'soul-heart', displayName: 'Soul-Heart (Coránima)', isHidden: false }]
    }
  ],
  zeraora: [
    {
      id: 'zeraora-mega',
      name: 'zeraora-mega',
      displayName: 'Mega-Zeraora',
      types: ['electric'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/807.png',
      abilities: [{ name: 'volt-absorb', displayName: 'Volt Absorb (Absorbe Elec)', isHidden: false }]
    }
  ],
  falinks: [
    {
      id: 'falinks-mega',
      name: 'falinks-mega',
      displayName: 'Mega-Falinks',
      types: ['fighting', 'steel'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/870.png',
      abilities: [{ name: 'battle-armor', displayName: 'Battle Armor (Armadura Batalla)', isHidden: false }]
    }
  ],
  scovillain: [
    {
      id: 'scovillain-mega',
      name: 'scovillain-mega',
      displayName: 'Mega-Scovillain',
      types: ['grass', 'fire'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/952.png',
      abilities: [{ name: 'moody', displayName: 'Moody (Veleta)', isHidden: false }]
    }
  ],
  glimmora: [
    {
      id: 'glimmora-mega',
      name: 'glimmora-mega',
      displayName: 'Mega-Glimmora',
      types: ['rock', 'poison'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/970.png',
      abilities: [{ name: 'toxic-debris', displayName: 'Toxic Debris (Capa Tóxica)', isHidden: false }]
    }
  ],
  tatsugiri: [
    {
      id: 'tatsugiri-mega-curly',
      name: 'tatsugiri-mega-curly',
      displayName: 'Mega-Tatsugiri Forma Curvada',
      types: ['dragon', 'water'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/978.png',
      abilities: [{ name: 'commander', displayName: 'Commander (Comandar)', isHidden: false }]
    },
    {
      id: 'tatsugiri-mega-droopy',
      name: 'tatsugiri-mega-droopy',
      displayName: 'Mega-Tatsugiri Forma Lánguida',
      types: ['dragon', 'water'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/978.png',
      abilities: [{ name: 'commander', displayName: 'Commander (Comandar)', isHidden: false }]
    },
    {
      id: 'tatsugiri-mega-stretchy',
      name: 'tatsugiri-mega-stretchy',
      displayName: 'Mega-Tatsugiri Forma Recta',
      types: ['dragon', 'water'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/978.png',
      abilities: [{ name: 'commander', displayName: 'Commander (Comandar)', isHidden: false }]
    }
  ],
  baxcalibur: [
    {
      id: 'baxcalibur-mega',
      name: 'baxcalibur-mega',
      displayName: 'Mega-Baxcalibur',
      types: ['dragon', 'ice'] as PokemonType[],
      sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/998.png',
      abilities: [{ name: 'thermal-exchange', displayName: 'Thermal Exchange (Termoconversión)', isHidden: false }]
    }
  ]
}

export const MEGA_POKEMON_SPECIES_NAMES = Object.keys(MEGA_EVOLUTIONS)

export const REGIONS_MEGA_SUMMARY: RegionMegaGroup[] = [
  {
    region: 'Kanto',
    count: 21,
    species: ['venusaur', 'charizard', 'blastoise', 'beedrill', 'pidgeot', 'raichu', 'clefable', 'alakazam', 'victreebel', 'slowbro', 'gengar', 'kangaskhan', 'starmie', 'pinsir', 'gyarados', 'aerodactyl', 'dragonite', 'mewtwo']
  },
  {
    region: 'Johto',
    count: 9,
    species: ['meganium', 'feraligatr', 'ampharos', 'steelix', 'scizor', 'heracross', 'skarmory', 'houndoom', 'tyranitar']
  },
  {
    region: 'Hoenn',
    count: 22,
    species: ['sceptile', 'blaziken', 'swampert', 'gardevoir', 'sableye', 'mawile', 'aggron', 'medicham', 'manectric', 'sharpedo', 'camerupt', 'altaria', 'banette', 'chimecho', 'absol', 'glalie', 'salamence', 'metagross', 'latias', 'latios', 'rayquaza']
  },
  {
    region: 'Sinnoh',
    count: 9,
    species: ['staraptor', 'lopunny', 'garchomp', 'lucario', 'abomasnow', 'gallade', 'froslass']
  },
  {
    region: 'Unova',
    count: 10,
    species: ['heatran', 'darkrai', 'emboar', 'excadrill', 'audino', 'scolipede', 'scrafty', 'eelektross', 'chandelure', 'golurk']
  },
  {
    region: 'Kalos',
    count: 12,
    species: ['chesnaught', 'delphox', 'greninja', 'pyroar', 'floette', 'meowstic', 'malamar', 'barbaracle', 'dragalge', 'hawlucha', 'zygarde', 'diancie']
  },
  {
    region: 'Alola y posteriores',
    count: 12,
    species: ['crabominable', 'golisopod', 'drampa', 'magearna', 'zeraora', 'falinks', 'scovillain', 'glimmora', 'tatsugiri', 'baxcalibur']
  }
]
