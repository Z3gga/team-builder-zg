const fs = require('fs');
const path = require('path');

async function main() {
  console.log('Descargando Pokédex de Showdown...');
  const res = await fetch('https://raw.githubusercontent.com/smogon/pokemon-showdown/master/data/pokedex.ts');
  const text = await res.text();

  // Parsear bloques de pokedex
  // Cada pokemon comienza con: \n\tidentifier: { y termina con \n\t},
  const rawEntries = text.split('\n\t},');
  const metadataByNum = {};

  for (const block of rawEntries) {
    const numMatch = block.match(/num:\s*(\d+)/);
    const nameMatch = block.match(/name:\s*"([^"]+)"/);
    const typesMatch = block.match(/types:\s*\[([^\]]+)\]/);

    if (!numMatch || !nameMatch || !typesMatch) continue;

    const num = parseInt(numMatch[1], 10);
    if (num < 1 || num > 1025) continue;

    // Saltar megaevoluciones o formas secundarias si ya tenemos la forma base
    const isBaseForm = !block.includes('baseSpecies:') && !block.includes('forme: "Mega');
    if (!isBaseForm && metadataByNum[num]) continue;

    const name = nameMatch[1];
    const types = typesMatch[1]
      .split(',')
      .map(t => t.replace(/["'\s]/g, '').toLowerCase())
      .filter(Boolean);

    const hasEvos = /evos:\s*\[/.test(block);
    const isFinal = !hasEvos;

    if (!metadataByNum[num]) {
      metadataByNum[num] = {
        id: num,
        name: name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''),
        displayName: name,
        types,
        isFinal
      };
    }
  }

  const list = Object.values(metadataByNum).sort((a, b) => a.id - b.id);
  console.log(`Procesados ${list.length} Pokémon canónicos (1 - 1025)`);
  console.log('Total etapas finales:', list.filter(p => p.isFinal).length);

  // Generar archivo TS en src/data/pokemonMetadata.ts
  const outputCode = `// Generado automáticamente con datos canónicos de Showdown y PokéAPI (Gen 1-9)
import type { PokemonType } from '../types/pokemon'

export interface PokemonMetadataItem {
  id: number
  name: string
  displayName: string
  types: PokemonType[]
  isFinal: boolean
}

export const POKEMON_METADATA_LIST: PokemonMetadataItem[] = ${JSON.stringify(list, null, 2)}

export const POKEMON_METADATA_MAP: Record<number, PokemonMetadataItem> = Object.fromEntries(
  POKEMON_METADATA_LIST.map(p => [p.id, p])
)
`;

  const outputPath = path.resolve(__dirname, '../src/data/pokemonMetadata.ts');
  fs.writeFileSync(outputPath, outputCode, 'utf-8');
  console.log('Archivo creado exitosamente en:', outputPath);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

