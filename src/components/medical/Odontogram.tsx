'use client'

import React, { useState } from 'react'
import { RotateCcw } from 'lucide-react'

interface OdontogramProps {
  onDiagnosis: (toothId: number, status: string) => void
  patientId: string
  teeth: Record<number, string>
}

type Diagnosis =
  | 'caries'
  | 'filling'
  | 'missing'
  | 'treatment'
  | 'done'
  | 'cleaning'
  | null

export default function Odontogram({
  onDiagnosis,
  teeth,
}: OdontogramProps) {
  const [selectedDiagnosis, setSelectedDiagnosis] =
    useState<Diagnosis>(null)

  const handleToothClick = (id: number) => {
    if (!selectedDiagnosis) return

    const labels: any = {
      caries: 'Caries',
      filling: 'Obturación',
      missing: 'Ausente',
      treatment: 'En tratamiento',
      done: 'Tratamiento concluido',
      cleaning: 'Limpieza',
    }

    onDiagnosis(id, labels[selectedDiagnosis])
  }

  const getToothStyle = (id: number) => {
    const status = teeth[id]

    switch (status) {
      case 'Caries':
        return 'bg-rose-500 border-rose-600 text-white'

      case 'Obturación':
        return 'bg-blue-500 border-blue-600 text-white'

      case 'Ausente':
        return 'bg-slate-700 border-slate-700 opacity-40'

      case 'En tratamiento':
        return 'bg-amber-400 border-amber-500 text-slate-900 animate-pulse'

      case 'Tratamiento concluido':
        return 'bg-emerald-500 border-emerald-600 text-white'

      case 'Limpieza':
        return 'bg-cyan-400 border-cyan-500 text-white'

      default:
        return 'bg-white dark:bg-[#0f172a] border-slate-200 dark:border-slate-800'
    }
  }

  const renderArcade = (
    ids: number[],
    position: 'top' | 'bottom'
  ) => (
    <div className='flex flex-wrap justify-center gap-2 py-2'>
      {ids.map((id) => (
        <Tooth
          key={id}
          id={id}
          position={position}
          onClick={() => handleToothClick(id)}
          className={getToothStyle(id)}
          disabled={!selectedDiagnosis}
        />
      ))}
    </div>
  )

  return (
    <div className='space-y-6 p-4 select-none'>
      {/* DIAGNÓSTICOS */}
      <div className='flex flex-wrap gap-2 bg-white dark:bg-[#0f172a] p-4 rounded-3xl border border-slate-200 dark:border-slate-800'>
        <DiagnosisButton
          label='CARIES'
          color='red'
          active={selectedDiagnosis === 'caries'}
          onClick={() => setSelectedDiagnosis('caries')}
        />

        <DiagnosisButton
          label='OBTURACIÓN'
          color='blue'
          active={selectedDiagnosis === 'filling'}
          onClick={() => setSelectedDiagnosis('filling')}
        />

        <DiagnosisButton
          label='AUSENTE'
          color='slate'
          active={selectedDiagnosis === 'missing'}
          onClick={() => setSelectedDiagnosis('missing')}
        />

        <DiagnosisButton
          label='EN PROCESO'
          color='amber'
          active={selectedDiagnosis === 'treatment'}
          onClick={() => setSelectedDiagnosis('treatment')}
        />

        <DiagnosisButton
          label='LIMPIEZA'
          color='cyan'
          active={selectedDiagnosis === 'cleaning'}
          onClick={() => setSelectedDiagnosis('cleaning')}
        />

        <DiagnosisButton
          label='LISTO'
          color='emerald'
          active={selectedDiagnosis === 'done'}
          onClick={() => setSelectedDiagnosis('done')}
        />

        <button
          onClick={() => onDiagnosis(0, 'RESET')}
          className='ml-auto flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#0f172a] text-rose-500 rounded-xl text-[10px] font-black border border-rose-200 dark:border-rose-500/20 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all'
        >
          <RotateCcw size={14} />
          RESET
        </button>
      </div>

      {/* ODONTOGRAMA */}
      <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem]'>
        {renderArcade(
          [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28],
          'top'
        )}

        <div className='h-px bg-slate-200 dark:bg-slate-800 w-full my-4' />

        {renderArcade(
          [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38],
          'bottom'
        )}
      </div>
    </div>
  )
}

function Tooth({
  id,
  position,
  className,
  onClick,
  disabled,
}: any) {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`flex flex-col items-center gap-1 transition-all ${
        disabled
          ? 'opacity-40 cursor-not-allowed'
          : 'cursor-pointer hover:scale-105'
      }`}
    >
      {position === 'top' && (
        <span className='text-[10px] font-black text-slate-400 dark:text-slate-500'>
          {id}
        </span>
      )}

      <div
        className={`w-8 h-11 border transition-all ${
          position === 'top'
            ? 'rounded-t-xl'
            : 'rounded-b-xl'
        } ${className}`}
      />

      {position === 'bottom' && (
        <span className='text-[10px] font-black text-slate-400 dark:text-slate-500'>
          {id}
        </span>
      )}
    </div>
  )
}

function DiagnosisButton({
  label,
  color,
  active,
  onClick,
}: any) {
  const styles: any = {
    red: 'bg-rose-500 text-white border-rose-600',
    blue: 'bg-blue-600 text-white border-blue-700',
    slate: 'bg-slate-500 text-white border-slate-600',
    amber: 'bg-amber-400 text-slate-950 border-amber-500',
    emerald: 'bg-emerald-500 text-white border-emerald-600',
    cyan: 'bg-cyan-400 text-slate-950 border-cyan-500',
  }

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 rounded-xl text-[10px] font-black transition-all border ${
        active
          ? styles[color]
          : 'bg-white dark:bg-[#070b19] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
      }`}
    >
      {label}
    </button>
  )
}