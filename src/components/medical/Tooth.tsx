'use client'
import React from 'react'

interface ToothProps {
  id: number
  status: 'healthy' | 'cavity' | 'filling' | 'missing'
  onSelect: (id: number) => void
  isSelected: boolean
}

const Tooth = ({ id, status, onSelect, isSelected }: ToothProps) => {
  const statusColors = {
    healthy: 'bg-white border-slate-300 text-slate-600',
    cavity: 'bg-red-100 border-red-500 text-red-700',
    filling: 'bg-blue-100 border-blue-500 text-blue-700',
    missing: 'bg-slate-800 border-slate-900 text-white opacity-40',
  }

  return (
    <button
      onClick={() => onSelect(id)}
      className={`
        w-10 h-12 flex flex-col items-center justify-center rounded-md border-2 transition-all
        ${statusColors[status]}
        ${
          isSelected
            ? 'ring-2 ring-blue-400 ring-offset-2 scale-110 z-10'
            : 'hover:border-blue-300'
        }
      `}
    >
      <span className='text-[10px] font-bold'>{id}</span>
      <div
        className={`w-4 h-4 mt-1 rounded-sm border ${
          status === 'healthy' ? 'border-slate-200' : 'border-current'
        }`}
      />
    </button>
  )
}

export default Tooth
