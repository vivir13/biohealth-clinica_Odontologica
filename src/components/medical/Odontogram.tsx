'use client'

import React, { useState } from 'react'
import { RotateCcw, X, Save } from 'lucide-react'

interface OdontogramProps {
  onDiagnosis: (toothId: number, status: string, note?: string) => void
  patientId: string
  teeth: Record<number, string>
  notes: Record<number, string>
}

type Diagnosis = 'caries' | 'filling' | 'missing' | 'treatment' | 'done' | null

export default function Odontogram({
  onDiagnosis,
  teeth,
  notes,
}: OdontogramProps) {
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<Diagnosis>(null)
  const [activeTooth, setActiveTooth] = useState<number | null>(null)
  const [currentNote, setCurrentNote] = useState('')
  const [showNoteModal, setShowNoteModal] = useState(false)

  const handleToothClick = (id: number) => {
    if (!selectedDiagnosis) return
    setActiveTooth(id)
    setCurrentNote(notes[id] || '')
    setShowNoteModal(true)
  }

  const confirmDiagnosis = () => {
    if (!activeTooth || !selectedDiagnosis) return
    const labels: any = {
      caries: 'Caries',
      filling: 'Obturación',
      missing: 'Ausente',
      treatment: 'En tratamiento',
      done: 'Tratamiento concluido',
    }
    onDiagnosis(activeTooth, labels[selectedDiagnosis], currentNote)
    setShowNoteModal(false)
    setActiveTooth(null)
  }

  const getToothStyle = (id: number) => {
    const status = teeth[id]
    switch (status) {
      case 'Caries':
        return 'bg-rose-500 border-rose-700 text-white'
      case 'Obturación':
        return 'bg-blue-500 border-blue-700 text-white'
      case 'Ausente':
        return 'bg-slate-400 border-slate-600 opacity-40'
      case 'En tratamiento':
        return 'bg-amber-400 border-amber-600 animate-pulse'
      case 'Tratamiento concluido':
        return 'bg-emerald-500 border-emerald-700'
      default:
        return 'bg-white border-slate-200'
    }
  }

  const renderArcade = (ids: number[], position: 'top' | 'bottom') => (
    <div className='flex flex-wrap justify-center gap-2 py-4'>
      {ids.map((id) => (
        <Tooth
          key={id}
          id={id}
          position={position}
          onClick={() => handleToothClick(id)}
          className={getToothStyle(id)}
          hasNote={!!notes[id]}
          isActive={activeTooth === id}
          disabled={!selectedDiagnosis}
        />
      ))}
    </div>
  )

  return (
    <div className='space-y-6 p-4 select-none'>
      <div className='flex flex-wrap gap-2 bg-slate-90 p-4 rounded-3x1 border border-slate-100'>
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
          label='LISTO'
          color='emerald'
          active={selectedDiagnosis === 'done'}
          onClick={() => setSelectedDiagnosis('done')}
        />

        <button
          onClick={() => onDiagnosis(0, 'RESET')}
          className='ml-auto flex items-center gap-2 px-4 py-2 bg-white text-rose-600 rounded-xl text-[10px] font-black border border-rose-100 hover:bg-rose-50 transition'
        >
          <RotateCcw size={14} /> RESET
        </button>
      </div>

      {renderArcade(
        [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28],
        'top',
      )}
      <div className='h-px bg-slate-100 w-full' />
      {renderArcade(
        [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38],
        'bottom',
      )}

      {showNoteModal && (
        <div className='fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4'>
          <div className='bg-white rounded-[32px] p-8 w-full max-w-sm shadow-2xl'>
            <div className='flex justify-between items-center mb-6'>
              <h3 className='font-black uppercase italic text-slate-800'>
                Pieza {activeTooth}
              </h3>
              <button
                onClick={() => {
                  setShowNoteModal(false)
                  setActiveTooth(null)
                }}
                className='text-slate-400 hover:text-slate-600'
              >
                <X />
              </button>
            </div>
            <textarea
              className='w-full bg-slate-50 dark:bg-slate-800 
  text-slate-800 dark:text-white
  placeholder:text-slate-400 dark:placeholder:text-slate-500
  border border-slate-200 dark:border-slate-700
  rounded-2xl p-4 min-h-[120px]
  focus:ring-2 focus:ring-blue-500
  outline-none transition'
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              placeholder='Notas del tratamiento...'
            />
            <button
              onClick={confirmDiagnosis}
              className='w-full mt-6 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors'
            >
              <Save size={18} /> Guardar Registro
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Tooth({
  id,
  position,
  className,
  onClick,
  disabled,
  hasNote,
  isActive,
}: any) {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`flex flex-col items-center gap-1.5 transition-all ${
        disabled
          ? 'opacity-40 cursor-not-allowed'
          : 'cursor-pointer hover:scale-110'
      }`}
    >
      {position === 'top' && (
        <span className='text-[10px] font-black text-slate-400'>{id}</span>
      )}
      <div
        className={`w-9 h-12 border-2 relative transition-all shadow-sm ${
          position === 'top' ? 'rounded-t-xl' : 'rounded-b-xl'
        } ${className} ${
          isActive
            ? 'ring-4 ring-blue-400 ring-offset-2 z-50 scale-110 shadow-lg'
            : ''
        }`}
      >
        {hasNote && (
          <div className='absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-400 rounded-full border-2 border-white' />
        )}
      </div>
      {position === 'bottom' && (
        <span className='text-[10px] font-black text-slate-400'>{id}</span>
      )}
    </div>
  )
}

function DiagnosisButton({ label, color, active, onClick }: any) {
  const styles: any = {
    red: 'bg-rose-500',
    blue: 'bg-blue-600',
    slate: 'bg-slate-500',
    amber: 'bg-amber-400',
    emerald: 'bg-emerald-500',
  }
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 rounded-xl text-[10px] font-black transition-all ${
        active
          ? `${styles[color]} text-white shadow-lg scale-105`
          : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'
      }`}
    >
      {label}
    </button>
  )
}
