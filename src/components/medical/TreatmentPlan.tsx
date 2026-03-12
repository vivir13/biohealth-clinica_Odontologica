'use client'
import React from 'react'
import { DollarSign, FileText, Printer, X } from 'lucide-react'

const DENTAL_PRICES: Record<string, { label: string; price: number }> = {
  CARIES: { label: 'Restauración de Resina', price: 850 },
  OBTURACIÓN: { label: 'Obturación / Sellante', price: 1200 },
  AUSENTE: { label: 'Estudio de Espacio Protésico', price: 450 },
  OBTURACION: { label: 'Obturación / Sellante', price: 1200 },
}

interface TreatmentPlanProps {
  teeth: Record<number, string>
  notes?: Record<number, string>
  onRemove?: (id: number) => void
  onFinalize?: () => void
  isFinishing?: boolean
}

export default function TreatmentPlan({
  teeth,
  notes = {},
  onRemove,
  onFinalize,
  isFinishing,
}: TreatmentPlanProps) {
  const issues = Object.entries(teeth).filter(
    ([_, status]) => status && status !== 'healthy' && status !== '',
  )

  const total = issues.reduce((acc, [_, status]) => {
    const key = status.toUpperCase()
    return acc + (DENTAL_PRICES[key]?.price || 0)
  }, 0)

  return (
    <div
      className='bg-white/70 dark:bg-slate-900/10
      backdrop-blur-xl
      rounded-[40px]
      shadow-xl shadow-slate-200/40 dark:shadow-black/30
      border border-slate-200/60 dark:border-slate-800
      overflow-hidden  top-8 transition-all
      bordes'
    >
      {/* HEADER - Ajustado para coincidir con el estilo superior */}
      <div className='p-6 bg-slate-50/80 border-b border-slate-100 flex justify-between items-center'>
        <div className='flex items-center gap-3'>
          <FileText className='text-blue-600 no-print' size={18} />
          <h3 className='font-black text-slate-700 uppercase tracking-tighter text-[11px]'>
            Plan de Tratamiento
          </h3>
        </div>
        <button
          onClick={() => window.print()}
          className='p-2 hover:bg-white rounded-xl transition-all text-slate-400 hover:text-blue-600 no-print'
        >
          <Printer size={18} />
        </button>
      </div>

      <div className='p-6 space-y-4'>
        {issues.length > 0 ? (
          <>
            {/* LISTA DE TRATAMIENTOS - Padding aumentado (p-4) para que no se vea "chico" */}
            <div className='space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar'>
              {issues.map(([id, status]) => {
                const key = status.toUpperCase()
                const itemData = DENTAL_PRICES[key]

                return (
                  <div
                    key={id}
                    className='group relative flex justify-between items-center p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-blue-200 hover:bg-white transition-all shadow-sm'
                  >
                    <div className='flex-1'>
                      <div className='flex items-center gap-2 mb-1'>
                        <span className='text-[10px] font-black text-blue-600 uppercase tracking-widest'>
                          Pieza {id}
                        </span>
                        <button
                          onClick={() => onRemove && onRemove(Number(id))}
                          className='opacity-0 group-hover:opacity-100 p-1 text-rose-400 hover:text-rose-600 transition-all no-print'
                        >
                          <X size={14} strokeWidth={3} />
                        </button>
                      </div>

                      <p className='text-[13px] font-bold text-slate-800 leading-tight'>
                        {itemData?.label || status}
                      </p>
                    </div>

                    <div className='text-right ml-4'>
                      <span className='font-black text-slate-900 text-[19px]'>
                        ${(itemData?.price || 0).toLocaleString('es-MX')}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* TOTAL - Reducido de text-3xl a text-xl para que sea más elegante */}
            <div className='pt-5 border-t border-dashed border-slate-200'>
              <div className='flex justify-between items-end mb-6 px-1'>
                <div>
                  <p className='text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1'>
                    Total Presupuesto
                  </p>
                  {/* PRECIO MÁS PEQUEÑO AQUÍ (text-xl en lugar de text-3xl) */}
                  <p className='text-xl font-black text-slate-900 tracking-tighter'>
                    ${total.toLocaleString('es-MX')}
                  </p>
                </div>
              </div>

              <button
                onClick={onFinalize}
                disabled={isFinishing || total === 0}
                className=' w-full bg-gradient-to-r from-emerald-500 to-emerald-600
                  hover:from-emerald-600 hover:to-emerald-700  disabled:bg-slate-200 dark:disabled:bg-slate-700
                  text-white font-black   py-4 rounded-2xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40
                  transition-all duration-300 active:scale-[0.98]
                  flex items-center justify-center gap-2
                  text-[11px] uppercase tracking-[0.15em]
                  no-printt'
              >
                {isFinishing ? (
                  <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
                ) : (
                  <>
                    <DollarSign size={16} /> Finalizar y Cobrar
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <div className='py-16 text-center'>
            <p className='text-slate-300 text-[10px] font-black uppercase tracking-widest'>
              Sin procedimientos
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
