import React from 'react'
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react'
import type { Pokemon } from '../types/pokemon'
import { calculateTeamCoverage } from '../utils/coverage'
import { POKEMON_TYPES } from '../data/types'

interface TeamSummaryBannerProps {
  team: (Pokemon | null)[]
}

export const TeamSummaryBanner: React.FC<TeamSummaryBannerProps> = ({ team }) => {
  const activeMembers = team.filter((p): p is Pokemon => p !== null)
  if (activeMembers.length === 0) return null

  const coverage = calculateTeamCoverage(team)

  // Detectar debilidades críticas:
  // 1. Tipos donde 3 o más Pokémon son débiles
  // 2. Tipos donde hay debilidades y 0 resistencias
  // 3. Debilidades 4x
  const severeThreats: string[] = []
  const moderateThreats: string[] = []
  const wellDefended: string[] = []

  POKEMON_TYPES.forEach((typeInfo) => {
    const stat = coverage[typeInfo.key]
    const totalWeak = stat.weak2x + stat.weak4x
    const totalResist = stat.resist05x + stat.resist025x + stat.immune0x

    if (totalWeak >= 3 && totalResist === 0) {
      severeThreats.push(`${typeInfo.nameEs} (${totalWeak} débiles, 0 resistencias)`)
    } else if (stat.weak4x > 0 && totalResist === 0) {
      severeThreats.push(`${typeInfo.nameEs} (debilidad 4× sin resistencia)`)
    } else if (totalWeak >= 3) {
      moderateThreats.push(`${typeInfo.nameEs} (${totalWeak} débiles)`)
    } else if (totalResist >= 3 && totalWeak === 0) {
      wellDefended.push(typeInfo.nameEs)
    }
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {/* Alertas Críticas */}
      <div className="p-3.5 rounded-xl border border-red-900/60 bg-red-950/20 text-red-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <h4 className="font-bold text-red-300 text-sm mb-1">Puntos Críticos</h4>
          {severeThreats.length > 0 ? (
            <p className="leading-relaxed">
              Vulnerabilidades severas: <span className="font-semibold text-red-200">{severeThreats.join(', ')}</span>.
            </p>
          ) : (
            <p className="text-slate-400">No hay debilidades críticas desprotegidas.</p>
          )}
        </div>
      </div>

      {/* Amenazas Moderadas */}
      <div className="p-3.5 rounded-xl border border-amber-900/60 bg-amber-950/20 text-amber-200 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <h4 className="font-bold text-amber-300 text-sm mb-1">Atención Requerida</h4>
          {moderateThreats.length > 0 ? (
            <p className="leading-relaxed">
              Muchos miembros débiles a: <span className="font-semibold text-amber-200">{moderateThreats.join(', ')}</span>.
            </p>
          ) : (
            <p className="text-slate-400">El equipo tiene una distribución pareja de debilidades.</p>
          )}
        </div>
      </div>

      {/* Fortalezas Defensivas */}
      <div className="p-3.5 rounded-xl border border-emerald-900/60 bg-emerald-950/20 text-emerald-200 flex items-start gap-3 md:col-span-2 lg:col-span-1">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <h4 className="font-bold text-emerald-300 text-sm mb-1">Fortalezas del Equipo</h4>
          {wellDefended.length > 0 ? (
            <p className="leading-relaxed">
              Gran resistencia e inmunidad ante: <span className="font-semibold text-emerald-200">{wellDefended.join(', ')}</span>.
            </p>
          ) : (
            <p className="text-slate-400">Agrega más miembros para consolidar sinergias.</p>
          )}
        </div>
      </div>
    </div>
  )
}
