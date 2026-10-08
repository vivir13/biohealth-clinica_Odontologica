'use client'

import React, { useState, useEffect } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  Plus,
  User,
  Calendar as CalendarIcon,
  GripVertical,
  Trash2,
} from 'lucide-react'
import AppointmentModal from '@/components/medical/AppointmentModal'
import { useRouter } from 'next/navigation'

export default function CalendarPage() {
  const router = useRouter()
  const [appointments, setAppointments] = useState<any[]>([])
  const [patients, setPatients] = useState<any[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<any>(null)

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/appointments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      })
      await fetchAppointments()
    } catch (error) {
      console.error(error)
    }
  }

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0],
  )

  useEffect(() => {
    fetchAppointments()
    fetchPatients()
  }, [])

  const fetchAppointments = async () => {
    try {
      const res = await fetch('/api/appointments')
      const data = await res.json()
      setAppointments(Array.isArray(data) ? data : data.appointments || [])
    } catch (error) {
      console.error(error)
    }
  }

  const fetchPatients = async () => {
    try {
      const res = await fetch('/api/patients')
      const data = await res.json()
      setPatients(data)
    } catch (error) {
      console.error(error)
    }
  }

  const handleSave = async (data: any) => {
    try {
      if (editingAppointment) {
        await fetch(`/api/appointments/${editingAppointment.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })
      } else {
        await fetch('/api/appointments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...data,
            status: 'Pendiente',
          }),
        })
      }
      await fetchAppointments()
      setIsModalOpen(false)
      setEditingAppointment(null)
    } catch (error) {
      console.error('Error al guardar cita:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar cita?')) return
    await fetch(`/api/appointments/${id}`, {
      method: 'DELETE',
    })
    setAppointments(appointments.filter((a) => a.id !== id))
  }

  const hours = Array.from({ length: 12 }, (_, i) => i + 8)

  // Configuración de estilos por tratamiento (Borde e iluminación sutil alineados a Tesorería)
  const treatmentStyles: any = {
    Limpieza: {
      border: 'hover:border-cyan-500/40 border-l-4 border-l-cyan-500',
      bg: 'bg-cyan-500/10 text-cyan-400',
      glow: 'shadow-cyan-500/5',
    },
    Ortodoncia: {
      border: 'hover:border-purple-500/40 border-l-4 border-l-purple-500',
      bg: 'bg-purple-500/10 text-purple-400',
      glow: 'shadow-purple-500/5',
    },
    Implante: {
      border: 'hover:border-amber-500/40 border-l-4 border-l-amber-500',
      bg: 'bg-amber-500/10 text-amber-400',
      glow: 'shadow-amber-500/5',
    },
    Consulta: {
      border: 'hover:border-emerald-500/40 border-l-4 border-l-emerald-500',
      bg: 'bg-emerald-500/10 text-emerald-400',
      glow: 'shadow-emerald-500/5',
    },
  }

  return (
    <div className='px-4 py-6 sm:p-8 max-w-7xl mx-auto space-y-6'>
      {/* HEADER */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800/60 pb-6'>
        <div>
          <h1 className='text-3xl font-black uppercase italic tracking-tight'>
            Agenda Médica
          </h1>

          {/* Selector de Fecha Estilizado e Inline */}
          <div className='relative mt-3 inline-block group'>
            <input
              type='date'
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className='appearance-none bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/60 text-slate-700 dark:text-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs font-semibold outline-none cursor-pointer hover:bg-slate-50 dark:hover:bg-[#15203b] transition-all'
            />
            <CalendarIcon
              size={14}
              className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none'
            />
          </div>
        </div>

        <button
          onClick={() => {
            setEditingAppointment(null)
            setIsModalOpen(true)
          }}
          className='flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide shadow-lg shadow-blue-600/10 transition-all duration-200 w-full sm:w-auto self-end sm:self-center'
        >
          <Plus size={14} />
          Nueva cita
        </button>
      </div>

      {/* AGENDA CONTAINER */}
      <DndContext collisionDetection={closestCenter}>
        <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 rounded-3xl p-6 space-y-6 shadow-sm'>
          {hours.map((hour) => {
            const time = `${hour.toString().padStart(2, '0')}:00`

            const apps = appointments.filter((a) => {
              const appointmentDate = a.date?.split('T')[0]
              return (
                appointmentDate === selectedDate &&
                a.time?.startsWith(hour.toString().padStart(2, '0'))
              )
            })

            return (
              <div key={hour} className='flex items-start gap-4 group/row'>
                {/* Indicador de Hora Estilo BioHealth */}
                <div className='w-16 pt-3 text-xs font-bold text-slate-400 tracking-wider dark:text-slate-500/80 font-mono'>
                  {time}
                </div>

                <SortableContext
                  items={apps.map((a) => a.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {/* Línea divisoria dinámica de tiempo si no hay citas */}
                  <div
                    className={`flex-1 space-y-3 min-h-[50px] rounded-2xl transition-colors ${apps.length === 0 ? 'border-t border-dashed border-slate-100 dark:border-slate-800/50 pt-4' : ''}`}
                  >
                    {apps.map((app) => (
                      <AppointmentCard
                        key={app.id}
                        appointment={app}
                        styles={
                          treatmentStyles[app.type] || {
                            border: 'border-l-4 border-l-slate-500',
                            bg: 'bg-slate-500/10 text-slate-400',
                            glow: '',
                          }
                        }
                        onEdit={() => {
                          router.push(`/patients/${app.patient_id}`)
                        }}
                        onDelete={() => handleDelete(app.id)}
                        onUpdateStatus={updateStatus}
                      />
                    ))}
                  </div>
                </SortableContext>
              </div>
            )
          })}
        </div>
      </DndContext>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        patients={patients}
        initialData={editingAppointment}
      />
    </div>
  )
}

//* ===================== COMPONENTS: APPOINTMENT CARD (PULIDO FINAL) ===================== */
function AppointmentCard({
  appointment,
  styles,
  onEdit,
  onDelete,
  onUpdateStatus,
}: any) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: appointment.id })

  const cardStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  // Badges discretos para los estados (Alineados al neón sutil de tu captura)
  const statusBadges: any = {
    Pendiente:
      'bg-amber-500/10 text-amber-500 dark:text-amber-400 border border-amber-500/20',
    'En consulta':
      'bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20',
    Finalizada:
      'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20',
    Cancelada:
      'bg-rose-500/10 text-rose-500 dark:text-rose-400 border border-rose-500/20',
  }

  return (
    <div
      ref={setNodeRef}
      style={cardStyle}
      className={`bg-slate-50/60 dark:bg-[#070b19]/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800/40 
        p-4 rounded-2xl shadow-sm transition-all duration-300 hover:scale-[1.005] flex justify-between items-center group/card ${styles.border} ${styles.glow}`}
    >
      <div className='flex items-center gap-3 flex-1 min-w-0'>
        {/* DRAG HANDLE INTEGRADO DE FORMA MÁS SUAVE */}
        <button
          {...attributes}
          {...listeners}
          className='text-slate-500 hover:text-slate-300 transition-colors p-1.5 rounded-lg bg-slate-100 dark:bg-[#0f172a] border border-slate-200/50 dark:border-slate-800/40 cursor-grab active:cursor-grabbing'
          title='Arrastrar para reordenar'
        >
          <GripVertical size={12} />
        </button>

        {/* CONTENIDO ACCIONABLE */}
        <div
          onClick={onEdit}
          className='flex items-center gap-3 flex-1 min-w-0'
        >
          {/* AVATAR PACIENTE */}
          <div className='w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#0f172a] flex items-center justify-center text-slate-400 border border-slate-200/60 dark:border-slate-800/50 flex-shrink-0'>
            <User size={15} />
          </div>

          <div className='space-y-1 flex-1 min-w-0'>
            <p className='font-bold text-sm text-slate-800 dark:text-slate-200 truncate tracking-tight'>
              {appointment.patient_name}
            </p>

            <div className='flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-400'>
              <span
                className={`px-2 py-0.5 rounded-md font-bold text-[10px] tracking-wide ${styles.bg}`}
              >
                {appointment.type}
              </span>
              <span className='text-slate-300 dark:text-slate-700'>•</span>
              <span className='text-slate-500 dark:text-slate-400 font-medium truncate'>
                {appointment.doctor || 'Médico no asignado'}
              </span>
            </div>

            {/* SELECTOR DE ESTADO CON MARCADOR DE DROPDOWN '▼' */}
            <div className='pt-1 relative inline-block'>
              <select
                value={appointment.status}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => onUpdateStatus(appointment.id, e.target.value)}
                className={`appearance-none font-bold text-[10px] uppercase tracking-wider pl-2.5 pr-6 py-1 rounded-lg outline-none cursor-pointer transition-all ${statusBadges[appointment.status]}`}
              >
                <option
                  value='Pendiente'
                  className='bg-[#0f172a] text-amber-400'
                >
                  ⚡ Pendiente
                </option>
                <option
                  value='En consulta'
                  className='bg-[#0f172a] text-blue-400'
                >
                  🩺 En consulta
                </option>
                <option
                  value='Finalizada'
                  className='bg-[#0f172a] text-emerald-400'
                >
                  ✅ Finalizada
                </option>
                <option
                  value='Cancelada'
                  className='bg-[#0f172a] text-rose-400'
                >
                  ✕ Cancelada
                </option>
              </select>
              {/* Pequeño indicador visual para simular el dropdown sin romper el estilo inline */}
              <span className='absolute right-2 top-1/2 -translate-y-1/2 text-[8px] pointer-events-none opacity-60'>
                ▼
              </span>
            </div>
          </div>
        </div>

        {/* ACCIONES DE BORRADO (APARECEN AL HACER HOVER EN LA CARD) */}
        <div className='opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 pl-2'>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className='p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all duration-150 border border-transparent hover:border-rose-500/20'
            title='Eliminar cita'
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
