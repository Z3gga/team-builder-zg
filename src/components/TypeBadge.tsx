import React from 'react'
import { POKEMON_TYPES } from '../data/types'
import type { PokemonType } from '../types/pokemon'

interface TypeBadgeProps {
  type: PokemonType
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export const TypeBadge: React.FC<TypeBadgeProps> = ({
  type,
  size = 'md',
  showLabel = true
}) => {
  const info = POKEMON_TYPES.find(t => t.key === type)
  if (!info) return null

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 rounded',
    md: 'text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-md shadow-xs',
    lg: 'text-sm sm:text-base font-bold px-3 py-1.5 rounded-lg shadow-sm'
  }

  return (
    <span
      className={`inline-flex items-center justify-center border transition-all ${info.bgColor} ${info.borderColor} ${info.textColor} ${sizeClasses[size]}`}
      style={{
        boxShadow: `0 0 10px ${info.color}15`
      }}
      title={`Tipo ${info.nameEs}`}
    >
      {showLabel && info.nameEs}
    </span>
  )
}
