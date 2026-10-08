'use client'

import React, { useState } from 'react'
import { DollarSign, FileText, Printer, X } from 'lucide-react'

/* =========================
   PRECIOS DENTALES
========================= */
export const DENTAL_PRICES: Record<string, { label: string; price: number }> = {
  CARIES: { label: 'Restauración de Resina', price: 850 },
  OBTURACIÓN: { label: 'Obturación / Sellante', price: 1200 },
  OBTURACION: { label: 'Obturación / Sellante', price: 1200 },
  AUSENTE: { label: 'Espacio Protésico', price: 450 },
  LIMPIEZA: { label: 'Limpieza Dental', price: 600 },
  EXTRACCION: { label: 'Extracción Dental', price: 1500 },
  ENDODONCIA: { label: 'Endodoncia', price: 3500 },
  IMPLANTE: { label: 'Implante Dental', price: 12000 },
}

interface TreatmentPlanProps {
  patient?: any 
  appointment?: any
  teeth: Record<number, string> 
  notes?: Record<number, string> 
  onRemove?: (id: number) => void 
  onSuccess?: () => void 
}

export default function TreatmentPlan({
  patient,
  appointment,
  teeth,
  notes = {},
  onRemove,
  onSuccess,
}: TreatmentPlanProps) {
  const [paymentMethod, setPaymentMethod] = useState('Efectivo')

  const issues = Object.entries(teeth).filter(
    ([_, status]) => status && status !== 'healthy' && status !== '',
  )

  const total = issues.reduce((acc, [_, status]) => {
    const key = String(status).toUpperCase()
    return acc + (DENTAL_PRICES[key]?.price || 0)
  }, 0)

  const handleFinalize = async () => {
    try {
      const formattedTreatments = issues.map(([tooth, status]) => {
        const key = String(status).toUpperCase()
        return {
          tooth,
          status,
          label: DENTAL_PRICES[key]?.label || status,
          price: DENTAL_PRICES[key]?.price || 0,
          note: notes[Number(tooth)] || '',
        }
      })

      const mainTreatment = formattedTreatments.length > 0
        ? formattedTreatments.map((t) => t.label).join(', ')
        : 'Tratamiento Dental'

      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient_id: patient?.id || null,
          patient_name: patient?.name || patient?.full_name || patient?.patient_name || 'Sin nombre',
          doctor: patient?.doctor || appointment?.doctor || appointment?.doctor_name || 'Doctor No Asignado',
          date: new Date(),
          time: new Date().toLocaleTimeString(),
          type: mainTreatment,
          note: 'Plan dental generado',
          status: 'Finalizado',
          status_payment: 'Pendiente',
          payment_method: paymentMethod,
          treatments: formattedTreatments,
          treatments_json: formattedTreatments,
          price: total,
        }),
      })

      if (!response.ok) throw new Error('Error al guardar')
      alert('Tratamiento guardado correctamente')
      onSuccess?.()
    } catch (error) {
      console.error(error)
      alert('Error al guardar tratamiento')
    }
  }

  return (
    // CONTENEDOR PRINCIPAL: Blanco en modo claro, tu azul oscuro original en modo oscuro
    <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/60 rounded-[2rem] overflow-hidden select-none shadow-sm'>
      
      {/* HEADER: Fondo blanco con texto del color oscuro original */}
      <div className='flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-800/40 bg-white dark:bg-[#0f172a]'>
        <div className='flex items-center gap-3'>
          <FileText size={18} className='text-blue-500' />
          <h3 className='text-[11px] font-black uppercase tracking-[0.15em] text-[#0f172a] dark:text-slate-300'>
            Plan de Tratamiento
          </h3>
        </div>
        <button
          onClick={() => window.print()}
          className='p-2 rounded-xl text-slate-400 hover:text-blue-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all'
        >
          <Printer size={18} />
        </button>
      </div>

      {/* CONTENIDO */}
      <div className='p-6 bg-white dark:bg-[#0f172a]'>
        {issues.length > 0 ? (
          <>
            {/* CARDS DE ITEMS DEL PLAN */}
            <div className='space-y-3 max-h-[400px] overflow-y-auto pr-1'>
              {issues.map(([id, status]) => {
                const key = String(status).toUpperCase()
                const item = DENTAL_PRICES[key]

                return (
                  <div
                    key={id}
                    className='group flex justify-between items-center p-4 rounded-2xl border border-slate-100 dark:border-slate-800/40 bg-white dark:bg-[#070b19]/40 hover:border-blue-200 dark:hover:border-blue-500/30 transition-all'
                  >
                    <div className='flex-1'>
                      <div className='flex items-center gap-2 mb-1'>
                        <span className='text-[10px] uppercase tracking-[0.15em] font-black text-blue-500'>
                          Pieza {id}
                        </span>
                        <button
                          onClick={() => onRemove?.(Number(id))}
                          className='opacity-0 group-hover:opacity-100 transition-all text-rose-400 hover:text-rose-500'
                        >
                          <X size={14} strokeWidth={3} />
                        </button>
                      </div>

                      {/* TEXTO PRINCIPAL: Pasa al color oscuro original en modo claro */}
                      <p className='font-black text-[#0f172a] dark:text-white text-sm tracking-wide'>
                        {item?.label || status}
                      </p>

                      {notes[Number(id)] && (
                        <p className='text-xs mt-1 text-slate-400 dark:text-slate-500 italic'>
                          {notes[Number(id)]}
                        </p>
                      )}
                    </div>

                    {/* PRECIO: Pasa al color oscuro original en modo claro */}
                    <div className='text-right ml-4'>
                      <p className='text-xl font-black text-[#0f172a] dark:text-white'>
                        ${(item?.price || 0).toLocaleString('es-MX')}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* SECCIÓN TOTAL */}
            <div className='mt-6 pt-6 border-t border-dashed border-slate-200 dark:border-slate-800'>
              <div className='flex justify-between items-end mb-6'>
                <div>
                  <p className='text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 dark:text-slate-500'>
                    Total Presupuesto
                  </p>
                  {/* NUMERO TOTAL: Pasa al color oscuro original en modo claro */}
                  <p className='text-3xl font-black text-[#0f172a] dark:text-white mt-1'>
                    ${total.toLocaleString('es-MX')}
                  </p>
                </div>
              </div>

              {/* MÉTODO DE PAGO */}
              <div className='mb-6'>
                <label className='block mb-2 text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 dark:text-slate-500'>
                  Método de Pago
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className='w-full bg-white dark:bg-[#070b19] border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-4 font-bold text-sm text-[#0f172a] dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all'
                >
                  <option value='Efectivo'>Efectivo</option>
                  <option value='Tarjeta'>Tarjeta</option>
                  <option value='Transferencia'>Transferencia</option>
                </select>
              </div>

              {/* BOTÓN FINALIZAR */}
              <button
                onClick={handleFinalize}
                disabled={total === 0}
                className='w-full flex items-center justify-center gap-2 bg-[#00b489] hover:bg-[#009c76] disabled:opacity-40 text-white py-4 rounded-2xl font-black uppercase tracking-[0.15em] text-[11px] transition-all active:scale-[0.98]'
              >
                <DollarSign size={16} strokeWidth={3} />
                Finalizar y Cobrar
              </button>
            </div>
          </>
        ) : (
          <div className='py-20 text-center'>
            <p className='text-xs uppercase tracking-[0.25em] font-black text-slate-300 dark:text-slate-600'>
              Sin procedimientos
            </p>
          </div>
        )}
      </div>
    </div>
  )
}