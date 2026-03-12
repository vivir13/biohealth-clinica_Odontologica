'use client'

import React, { useState, useEffect } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'

import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'

import { CSS } from '@dnd-kit/utilities'

import { Plus, User } from 'lucide-react'

import AppointmentModal from '@/components/medical/AppointmentModal'

export default function CalendarPage() {
  const [appointments, setAppointments] = useState<any[]>([])
  const [patients, setPatients] = useState<any[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<any>(null)

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0],
  )

  useEffect(() => {
    const savedApps = localStorage.getItem('biohealth_appointments')
    const savedPatients = localStorage.getItem('biohealth_patient_list')

    if (savedApps) setAppointments(JSON.parse(savedApps))
    if (savedPatients) setPatients(JSON.parse(savedPatients))
  }, [])

  const saveAppointments = (data: any[]) => {
    setAppointments(data)
    localStorage.setItem('biohealth_appointments', JSON.stringify(data))
  }

  const handleSave = (data: any) => {
    let updated

    if (editingAppointment) {
      updated = appointments.map((app) =>
        app.id === editingAppointment.id
          ? { ...data, id: app.id, status: app.status }
          : app,
      )
    } else {
      updated = [
        ...appointments,
        {
          ...data,
          id: Date.now().toString(),
          status: 'Pendiente',
        },
      ]
    }

    saveAppointments(updated)

    setIsModalOpen(false)
    setEditingAppointment(null)
  }

  const hours = Array.from({ length: 12 }, (_, i) => i + 8)

  const treatmentColors: any = {
    Limpieza: 'bg-cyan-500',
    Ortodoncia: 'bg-purple-500',
    Implante: 'bg-amber-500',
    Consulta: 'bg-green-500',
  }

  return (
    <div className='p-4 sm:p-8 space-y-6'>
      {/* HEADER */}

      <div className='flex flex-col sm:flex-row justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-black italic uppercase'>
            Agenda Médica
          </h1>

          <input
            type='date'
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className='mt-2 border rounded-lg p-2'
          />
        </div>

        <button
          onClick={() => {
            setEditingAppointment(null)
            setIsModalOpen(true)
          }}
          className='bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2'
        >
          <Plus size={16} />
          Nueva cita
        </button>
      </div>

      {/* AGENDA */}

      <DndContext collisionDetection={closestCenter}>
        <div className='bg-white rounded-3xl border p-6 space-y-6'>
          {hours.map((hour) => {
            const time = `${hour.toString().padStart(2, '0')}:00`

            const apps = appointments.filter(
              (a) =>
                a.date === selectedDate &&
                a.time.startsWith(hour.toString().padStart(2, '0')),
            )

            return (
              <div key={hour} className='flex gap-4'>
                {/* HORA */}

                <div className='w-16 text-xs font-bold text-slate-400'>
                  {time}
                </div>

                {/* SLOT */}

                <SortableContext
                  items={apps.map((a) => a.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className='flex-1 space-y-3'>
                    {apps.map((app) => (
                      <AppointmentCard
                        key={app.id}
                        appointment={app}
                        color={treatmentColors[app.type]}
                        onEdit={() => {
                          setEditingAppointment(app)
                          setIsModalOpen(true)
                        }}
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

function AppointmentCard({ appointment, color, onEdit }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: appointment.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onEdit}
      className={`p-4 rounded-2xl text-white shadow-lg cursor-pointer ${color}`}
    >
      <div className='flex items-center gap-3'>
        <User size={18} />

        <div>
          <p className='font-bold'>{appointment.patientName}</p>

          <p className='text-xs opacity-80'>
            {appointment.type} • {appointment.doctor}
          </p>
        </div>
      </div>
    </div>
  )
}
