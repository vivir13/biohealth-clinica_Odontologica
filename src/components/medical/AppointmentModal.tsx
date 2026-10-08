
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
    patient_id: '',
    patient_name: '',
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
        patient_id: '',
        patient_name: '',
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
            className='p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white transition'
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
            <label className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase'>
              Paciente
            </label>

            <div className='relative mt-1'>
              <User
                size={16}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500'
              />

              <select
                required
                value={formData.patient_id}
                onChange={(e) => {
                  const p = patients.find((x: any) => x.id === e.target.value)

                  setFormData({
                    ...formData,
                    patient_id: e.target.value,
                    patient_name: p?.name || '',
                  })
                }}
                className='
                  w-full pl-9 pr-3 py-2.5
                  rounded-xl text-sm
                  border border-slate-200 dark:border-slate-700
                  bg-white dark:bg-slate-800
                  text-slate-900 dark:text-white
                  focus:ring-2 focus:ring-blue-500
                  outline-none transition-colors
                '
              >
                <option value='' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">
                  Seleccionar...
                </option>

                {patients.map((p: any) => (
                  <option 
                    key={p.id} 
                    value={p.id} 
                    className="text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                  >
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* DOCTOR */}
          <div>
            <label className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase'>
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
                text-slate-900 dark:text-white
                focus:ring-2 focus:ring-blue-500
                outline-none transition-colors
              '
            >
              <option value='' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Seleccionar doctor...</option>
              <option value='Dr. García' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Dr. García</option>
              <option value='Dra. López' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Dra. López</option>
              <option value='Dr. Ramírez' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Dr. Ramírez</option>
            </select>
          </div>

          {/* TRATAMIENTO */}
          <div>
            <label className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase'>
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
                text-slate-900 dark:text-white
                focus:ring-2 focus:ring-blue-500
                outline-none transition-colors
              '
            >
              <option value='Consulta' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Consulta</option>
              <option value='Limpieza' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Limpieza</option>
              <option value='Ortodoncia' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Ortodoncia</option>
              <option value='Implante' className="text-slate-900 dark:text-white bg-white dark:bg-slate-800">Implante</option>
            </select>
          </div>

          {/* FECHA Y HORA */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            <div>
              <label className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase'>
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
                  text-slate-900 dark:text-white
                  focus:ring-2 focus:ring-blue-500
                  outline-none transition-colors
                '
              />
            </div>

            <div>
              <label className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase'>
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
                  text-slate-900 dark:text-white
                  focus:ring-2 focus:ring-blue-500
                  outline-none transition-colors
                '
              />
            </div>
          </div>

          {/* NOTA */}
          <div>
            <label className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase'>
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
                text-slate-900 dark:text-white
                focus:ring-2 focus:ring-blue-500
                outline-none transition-colors
              '
            />
          </div>

          {/* BOTÓN */}
          <button
            type='submit'
            className='
              w-full py-3 mt-2
              rounded-xl
              text-sm font-bold
              bg-blue-600 hover:bg-blue-500
              text-white
              transition shadow-md shadow-blue-500/10
            '
          >
            {initialData ? 'Guardar Cambios' : 'Confirmar Cita'}
          </button>
        </form>
      </div>
    </div>
  )
}