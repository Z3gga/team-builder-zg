import React, { useState } from 'react'
import { POKEMON_TYPES } from '../data/types'
import type { Pokemon } from '../types/pokemon'
import { calculateTeamCoverage, getDefensiveMultiplier, getMultiplierBadgeStyles } from '../utils/coverage'
import { TypeBadge } from './TypeBadge'
import { ShieldCheck, ShieldAlert, Filter } from 'lucide-react'

interface CoverageTableProps {
  team: (Pokemon | null)[]
}

export const CoverageTable: React.FC<CoverageTableProps> = ({ team }) => {
  const [onlyWeaknessesFilter, setOnlyWeaknessesFilter] = useState(false)
  const activeMembers = team.filter((p): p is Pokemon => p !== null)
  const teamCoverage = calculateTeamCoverage(team)

  // Filtrado de tipos
  const displayedTypes = POKEMON_TYPES.filter((typeInfo) => {
    if (!onlyWeaknessesFilter) return true
    const stat = teamCoverage[typeInfo.key]
    return stat.weak2x > 0 || stat.weak4x > 0
  })

  if (activeMembers.length === 0) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
        <ShieldAlert className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-300">No hay Pokémon en el equipo</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
          Agrega al menos un Pokémon a los slots superiores para calcular la tabla de coberturas defensivas y debilidades.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col">
      {/* Controles superiores de la tabla */}
      <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            Matriz de Coberturas Defensivas
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Efectividad del daño recibido por cada miembro según el tipo del ataque rival
          </p>
        </div>

        {/* Filtros */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOnlyWeaknessesFilter(!onlyWeaknessesFilter)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              onlyWeaknessesFilter
                ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Solo con debilidades ({POKEMON_TYPES.filter(t => teamCoverage[t.key].weak2x > 0 || teamCoverage[t.key].weak4x > 0).length})
          </button>
        </div>
      </div>

      {/* Tabla con scroll horizontal suave */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/80 text-xs text-slate-400 font-semibold tracking-wider uppercase">
              <th className="py-3 px-4 w-36 sticky left-0 z-20 bg-slate-950">Tipo Atacante</th>
              {activeMembers.map((member, idx) => (
                <th key={idx} className="py-3 px-3 text-center min-w-[100px]">
                  <div className="flex flex-col items-center">
                    <img
                      src={member.sprite}
                      alt={member.displayName}
                      className="w-10 h-10 object-contain pixelated"
                    />
                    <span className="text-slate-200 text-xs font-bold truncate max-w-[90px]">
                      {member.displayName}
                    </span>
                    <div className="flex gap-0.5 mt-0.5">
                      {member.types.map(t => (
                        <TypeBadge key={t} type={t} size="sm" showLabel={false} />
                      ))}
                    </div>
                  </div>
                </th>
              ))}
              {/* Columnas de Resumen */}
              <th className="py-3 px-3 text-center w-28 bg-rose-950/20 text-rose-300 font-bold">
                Debilidades
              </th>
              <th className="py-3 px-3 text-center w-32 bg-emerald-950/20 text-emerald-300 font-bold">
                Resist. / Inm.
              </th>
              <th className="py-3 px-3 text-center w-28 bg-slate-900/60 text-slate-300 font-bold">
                Balance
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-sm">
            {displayedTypes.map((atkType) => {
              const stat = teamCoverage[atkType.key]
              const totalWeak = stat.weak2x + stat.weak4x
              const totalResist = stat.resist05x + stat.resist025x + stat.immune0x

              return (
                <tr
                  key={atkType.key}
                  className="hover:bg-slate-800/40 transition-colors group"
                >
                  {/* Etiqueta del tipo atacante */}
                  <td className="py-2.5 px-4 sticky left-0 z-10 bg-slate-900 group-hover:bg-slate-850 border-r border-slate-800/60 shadow-xs">
                    <TypeBadge type={atkType.key} size="md" />
                  </td>

                  {/* Multiplicador para cada Pokémon */}
                  {activeMembers.map((member, idx) => {
                    const mult = getDefensiveMultiplier(
                      member.types,
                      atkType.key,
                      member.selectedAbility
                    )
                    const styles = getMultiplierBadgeStyles(mult)

                    return (
                      <td key={idx} className="py-2 px-3 text-center">
                        <span
                          className={`inline-block min-w-10 py-0.5 px-1.5 rounded border text-xs text-center transition-transform group-hover:scale-105 ${styles.badgeBg}`}
                        >
                          {styles.label}
                        </span>
                      </td>
                    )
                  })}

                  {/* Conteo de debilidades */}
                  <td className="py-2 px-3 text-center bg-rose-950/10">
                    {totalWeak > 0 ? (
                      <span
                        className={`inline-flex items-center justify-center font-bold text-xs px-2 py-0.5 rounded-full ${
                          stat.weak4x > 0 || totalWeak >= 3
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'bg-rose-900/50 text-rose-300 border border-rose-700/60'
                        }`}
                      >
                        {totalWeak} {stat.weak4x > 0 ? `(${stat.weak4x} críticos)` : ''}
                      </span>
                    ) : (
                      <span className="text-slate-600 text-xs">0</span>
                    )}
                  </td>

                  {/* Conteo de resistencias e inmunidades */}
                  <td className="py-2 px-3 text-center bg-emerald-950/10">
                    {totalResist > 0 ? (
                      <span
                        className={`inline-flex items-center justify-center font-semibold text-xs px-2 py-0.5 rounded-full ${
                          stat.immune0x > 0
                            ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500'
                            : 'bg-emerald-950/50 text-emerald-400 border border-emerald-700/50'
                        }`}
                      >
                        {totalResist} {stat.immune0x > 0 ? `(${stat.immune0x} inm)` : ''}
                      </span>
                    ) : (
                      <span className="text-slate-600 text-xs">0</span>
                    )}
                  </td>

                  {/* Balance / Puntuación neta */}
                  <td className="py-2 px-3 text-center">
                    <span
                      className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                        stat.netScore > 0
                          ? 'text-emerald-400 bg-emerald-950/30'
                          : stat.netScore < 0
                          ? 'text-rose-400 bg-rose-950/30'
                          : 'text-slate-500'
                      }`}
                    >
                      {stat.netScore > 0 ? `+${stat.netScore}` : stat.netScore}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Leyenda al pie */}
      <div className="p-3 bg-slate-950/70 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-semibold text-slate-300">Leyenda:</span>
          <span className="inline-flex items-center gap-1">
            <span className="px-1.5 py-0.2 rounded border bg-red-600/30 border-red-500 text-red-300 font-bold">4×</span> Doble debilidad
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="px-1.5 py-0.2 rounded border bg-amber-600/25 border-amber-500 text-amber-300 font-bold">2×</span> Debilidad
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="px-1.5 py-0.2 rounded border bg-slate-800/40 border-slate-700 text-slate-400">-</span> Neutral
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="px-1.5 py-0.2 rounded border bg-emerald-600/25 border-emerald-500 text-emerald-300 font-bold">½×</span> Resistencia
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="px-1.5 py-0.2 rounded border bg-emerald-500/35 border-emerald-400 text-emerald-200 font-extrabold">¼×</span> Doble resistencia
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="px-1.5 py-0.2 rounded border bg-indigo-600/30 border-indigo-400 text-indigo-300 font-bold">0×</span> Inmunidad
          </span>
        </div>
      </div>
    </div>
  )
}
