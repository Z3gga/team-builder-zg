const fs = require('fs');
const path = require('path');

async function main() {
  console.log('Fetching https://www.wikidex.net/wiki/Reglamento_M-C ...');
  const res = await fetch('https://www.wikidex.net/wiki/Reglamento_M-C', {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  const html = await res.text();

  const pos1 = html.indexOf('id="Pok.C3.A9mon_permitidos"');
  const pos2 = html.indexOf('id="Torneos"');

  const section = html.substring(pos1, pos2 !== -1 ? pos2 : undefined);

  const linkMatches = [...section.matchAll(/<a\s+href="\/wiki\/([^"]+)"\s+title="([^"]+)">([^<]+)<\/a>/g)];
  const ignoreWords = ['código', 'editar', 'Categoría', 'Especial', 'Archivo', 'Plantilla', 'Ayuda', 'Tipo', 'Reglamento', 'Temporada', 'Pokémon Champions', 'Megaevolución', 'Megapiedra'];

  const canonicalNames = new Set();

  for (const m of linkMatches) {
    const title = m[2].trim();
    if (ignoreWords.some(w => title.toLowerCase().includes(w.toLowerCase()))) continue;

    // Quitar "de Alola", "de Hisui", "de Galar", "de Paldea" para obtener la especie base
    let clean = title.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/de alola|de hisui|de galar|de paldea/g, '')
      .replace(/[^a-z0-9]/g, '')
      .trim();

    if (clean === 'farfetchd' || clean === 'farfetch') clean = 'farfetchd';
    if (clean === 'mrmime') clean = 'mr-mime';

    if (clean) {
      canonicalNames.add(clean);
    }
  }

  // Cargar POKEMON_METADATA_LIST para mapear exactamente por slug de Showdown / PokéAPI
  const metaPath = path.resolve(__dirname, '../src/data/pokemonMetadata.ts');
  const metaContent = fs.readFileSync(metaPath, 'utf-8');
  
  // Extraer todos los { id, name, displayName, types, isFinal }
  const jsonMatch = metaContent.match(/export const POKEMON_METADATA_LIST: PokemonMetadataItem\[\] = (\[[\s\S]*?\])\n\nexport const/);
  if (!jsonMatch) {
    throw new Error('No se pudo leer POKEMON_METADATA_LIST');
  }

  const list = JSON.parse(jsonMatch[1]);
  let inRegulationCount = 0;

  for (const p of list) {
    const rawClean = p.name.replace(/[^a-z0-9]/g, '');
    const isAllowed = canonicalNames.has(rawClean) || 
      (rawClean === 'farfetchd' && canonicalNames.has('farfetchd')) ||
      (rawClean === 'mrmime' && canonicalNames.has('mrmime'));

    p.inRegulationMc = isAllowed;
    if (isAllowed) inRegulationCount++;
  }

  console.log(`Mapped ${inRegulationCount} Pokémon permitidos en Reglamento M-C de 1025 especies.`);

  // Actualizar pokemonMetadata.ts con la propiedad inRegulationMc
  const updatedCode = `// Generado automáticamente con datos canónicos de Showdown, PokéAPI y WikiDex (Reglamento M-C)
import type { PokemonType } from '../types/pokemon'

export interface PokemonMetadataItem {
  id: number
  name: string
  displayName: string
  types: PokemonType[]
  isFinal: boolean
  inRegulationMc?: boolean
}

export const POKEMON_METADATA_LIST: PokemonMetadataItem[] = ${JSON.stringify(list, null, 2)}

export const POKEMON_METADATA_MAP: Record<number, PokemonMetadataItem> = Object.fromEntries(
  POKEMON_METADATA_LIST.map(p => [p.id, p])
)
`;

  fs.writeFileSync(metaPath, updatedCode, 'utf-8');
  console.log('Actualizado pokemonMetadata.ts con inRegulationMc');

  // Guardar src/data/regulationMc.ts para exportar la lista y utilidades
  const regList = list.filter(p => p.inRegulationMc).map(p => p.name);
  const regOutput = `// Catálogo oficial de Pokémon permitidos en Pokémon Champions: Reglamento M-C (WikiDex)
export const REGULATION_MC_SPECIES: string[] = ${JSON.stringify(regList, null, 2)};

export const REGULATION_MC_SET = new Set(REGULATION_MC_SPECIES);

export function isAllowedInRegulationMc(nameOrId: string | number): boolean {
  if (typeof nameOrId === 'number') {
    return REGULATION_MC_SET.has(String(nameOrId));
  }
  return REGULATION_MC_SET.has(nameOrId.toLowerCase().trim());
}
`;
  fs.writeFileSync(path.resolve(__dirname, '../src/data/regulationMc.ts'), regOutput, 'utf-8');
  console.log('Actualizado src/data/regulationMc.ts');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
