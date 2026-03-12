'use client'
import React, { useState, useEffect } from 'react'
import { X, User } from 'lucide-react'

export default function AppointmentModal({
  isOpen,
  onClose,
  onSave,
  patients,
  initialData,
}: any) {
  const [formData, setFormData] = useState({
    patientId: '',
    patientName: '',
    doctor: '',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
    type: 'Consulta',
    note: '',
  })

  useEffect(() => {
    if (initialData) {
      setFormData(initialData)
    } else {
      setFormData({
        patientId: '',
        patientName: '',
        doctor: '',
        date: new Date().toISOString().split('T')[0],
        time: '08:00',
        type: 'Consulta',
        note: '',
      })
    }
  }, [initialData, isOpen])

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-3'>
      {/* CONTENEDOR MODAL */}
      <div
        className='
        w-full max-w-md
        max-h-[90vh]
        overflow-y-auto
        rounded-3xl
        bg-white dark:bg-slate-900
        border border-slate-200 dark:border-slate-800
        shadow-2xl
      '
      >
        {/* HEADER */}
        <div className='p-5 flex justify-between items-center border-b border-slate-200 dark:border-slate-800'>
          <h3 className='font-black text-sm uppercase italic tracking-tight text-slate-800 dark:text-white'>
            {initialData ? 'Editar Cita ✏️' : 'Nueva Cita 📅'}
          </h3>

          <button
            onClick={onClose}
            className='p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition'
          >
            <X size={18} />
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            onSave(formData)
          }}
          className='p-6 space-y-4'
        >
          {/* PACIENTE */}
          <div>
            <label className='text-xs font-bold text-slate-500 uppercase'>
              Paciente
            </label>

            <div className='relative mt-1'>
              <User
                size={16}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
              />

              <select
                required
                value={formData.patientId}
                onChange={(e) => {
                  const p = patients.find((x: any) => x.id === e.target.value)

                  setFormData({
                    ...formData,
                    patientId: e.target.value,
                    patientName: p?.name || '',
                  })
                }}
                className='
                  w-full pl-9 pr-3 py-2.5
                  rounded-xl text-sm
                  border border-slate-200 dark:border-slate-700
                  bg-white dark:bg-slate-800
                  focus:ring-2 focus:ring-blue-500
                  outline-none
                '
              >
                <option value=''>Seleccionar...</option>

                {patients.map((p: any) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* DOCTOR */}
          <div>
            <label className='text-xs font-bold text-slate-500 uppercase'>
              Doctor
            </label>

            <select
              required
              value={formData.doctor}
              onChange={(e) =>
                setFormData({ ...formData, doctor: e.target.value })
              }
              className='
                mt-1 w-full py-2.5 px-3
                rounded-xl text-sm
                border border-slate-200 dark:border-slate-700
                bg-white dark:bg-slate-800
                focus:ring-2 focus:ring-blue-500
                outline-none
              '
            >
              <option value=''>Seleccionar doctor...</option>
              <option value='Dr. García'>Dr. García</option>
              <option value='Dra. López'>Dra. López</option>
              <option value='Dr. Ramírez'>Dr. Ramírez</option>
            </select>
          </div>

          {/* TRATAMIENTO */}
          <div>
            <label className='text-xs font-bold text-slate-500 uppercase'>
              Tratamiento
            </label>

            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className='
                mt-1 w-full py-2.5 px-3
                rounded-xl text-sm
                border border-slate-200 dark:border-slate-700
                bg-white dark:bg-slate-800
                focus:ring-2 focus:ring-blue-500
                outline-none
              '
            >
              <option value='Consulta'>Consulta</option>
              <option value='Limpieza'>Limpieza</option>
              <option value='Ortodoncia'>Ortodoncia</option>
              <option value='Implante'>Implante</option>
            </select>
          </div>

          {/* FECHA Y HORA */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            <div>
              <label className='text-xs font-bold text-slate-500 uppercase'>
                Fecha
              </label>

              <input
                type='date'
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className='
                  mt-1 w-full py-2.5 px-3
                  rounded-xl text-sm
                  border border-slate-200 dark:border-slate-700
                  bg-white dark:bg-slate-800
                  focus:ring-2 focus:ring-blue-500
                  outline-none
                '
              />
            </div>

            <div>
              <label className='text-xs font-bold text-slate-500 uppercase'>
                Hora
              </label>

              <input
                type='time'
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                className='
                  mt-1 w-full py-2.5 px-3
                  rounded-xl text-sm
                  border border-slate-200 dark:border-slate-700
                  bg-white dark:bg-slate-800
                  focus:ring-2 focus:ring-blue-500
                  outline-none
                '
              />
            </div>
          </div>

          {/* NOTA */}
          <div>
            <label className='text-xs font-bold text-slate-500 uppercase'>
              Nota médica
            </label>

            <textarea
              rows={3}
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
              className='
                mt-1 w-full px-3 py-2.5
                rounded-xl text-sm
                border border-slate-200 dark:border-slate-700
                bg-white dark:bg-slate-800
                focus:ring-2 focus:ring-blue-500
                outline-none
              '
            />
          </div>

          {/* BOTÓN */}
          <button
            type='submit'
            className='
              w-full py-3
              rounded-xl
              text-sm font-bold
              bg-blue-600 hover:bg-blue-500
              text-white
              transition
            '
          >
            {initialData ? 'Guardar Cambios' : 'Confirmar Cita'}
          </button>
        </form>
      </div>
    </div>
  )
}
