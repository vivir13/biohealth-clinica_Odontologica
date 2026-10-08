'use client'
import React, { useState } from 'react'
import { X, User, Plus, Calendar, AlertTriangle, Activity } from 'lucide-react'

interface NewPatientModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (patientData: any) => void
}

export const NewPatientModal = ({
  isOpen,
  onClose,
  onAdd,
}: NewPatientModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    doctor: '',
    status: 'Nuevo Ingreso',
    allergies: 'Ninguna',
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name.trim()) {
      onAdd(formData)
      setFormData({
        name: '',
        age: '',
        doctor: '',
        status: 'Nuevo Ingreso',  
        allergies: 'Ninguna',
      })
      onClose()
    }
  }

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4'>
      
      {/* CARD */}
      <div className='w-full max-w-md rounded-[32px] overflow-hidden
        backdrop-blur-xl bg-white/80 dark:bg-slate-900/70
        border border-slate-200/60 dark:border-slate-700/50
        shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] dark:shadow-none
        transition-all duration-500'>

        {/* HEADER */}
        <div className='p-6 flex justify-between items-center
          border-b border-slate-200/50 dark:border-slate-700/50
          bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl'>

          <h2 className='text-sm font-black uppercase tracking-widest italic
            text-blue-600 dark:text-white flex items-center gap-2'>
            <Plus size={18} />
            Nuevo Paciente
          </h2>

          <button
            onClick={onClose}
            className='p-2 rounded-xl
              hover:bg-rose-50 dark:hover:bg-rose-900/20
              text-slate-400 hover:text-rose-500 transition-all'
          >
            <X size={20} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className='p-8 space-y-5'>

          {/* NOMBRE */}
          <div className='space-y-1'>
            <label className='text-[9px] font-black text-slate-400 uppercase tracking-widest'>
              Nombre Completo
            </label>

            <div className='relative'>
              <User className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600' size={18} />

              <input
                required
                type='text'
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder='Ej. María García'
                className='w-full pl-12 pr-4 py-3
                  bg-white/60 dark:bg-slate-800/60
                  border border-slate-200 dark:border-slate-700
                  rounded-xl font-semibold text-sm
                  text-slate-800 dark:text-slate-100
                  backdrop-blur-xl
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  outline-none transition-all'
              />
            </div>
          </div>

          {/* GRID */}
          <div className='grid grid-cols-2 gap-4'>

            {/* EDAD */}
            <div className='space-y-1'>
              <label className='text-[9px] font-black text-slate-400 uppercase tracking-widest'>
                Edad
              </label>

              <div className='relative'>
                <Calendar className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600' size={18} />

                <input
                  type='number'
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  className='w-full pl-12 pr-4 py-3
                    bg-white/60 dark:bg-slate-800/60
                    border border-slate-200 dark:border-slate-700
                    rounded-xl font-semibold text-sm
                    text-slate-800 dark:text-slate-100
                    backdrop-blur-xl
                    focus:ring-2 focus:ring-blue-500
                    outline-none'
                />
              </div>
            </div>

            {/* DOCTOR */}
<div className='space-y-1'>
  <label className='text-[9px] font-black text-slate-400 uppercase tracking-widest'>
    Doctor Asignado
  </label>

  <div className='relative'>
    <User
      className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600'
      size={18}
    />

    <input
      type='text'
      value={formData.doctor}
      onChange={(e) =>
        setFormData({
          ...formData,
          doctor: e.target.value,
        })
      }
      placeholder='Ej. Dr. Juan Pérez'
      className='w-full pl-12 pr-4 py-3
      bg-white/60 dark:bg-slate-800/60
      border border-slate-200 dark:border-slate-700
      rounded-xl font-semibold text-sm
      text-slate-800 dark:text-slate-100
      backdrop-blur-xl
      focus:ring-2 focus:ring-blue-500
      outline-none'
    />
  </div>
</div>

            {/* ESTADO */}
            <div className='space-y-1'>
              <label className='text-[9px] font-black text-slate-400 uppercase tracking-widest'>
                Estado
              </label>

              <div className='relative'>
                <Activity className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600' size={18} />

                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className='w-full pl-12 pr-4 py-3
                    bg-white/60 dark:bg-slate-800/60
                    border border-slate-200 dark:border-slate-700
                    rounded-xl font-semibold text-sm
                    text-slate-800 dark:text-slate-100
                    backdrop-blur-xl
                    focus:ring-2 focus:ring-blue-500
                    outline-none appearance-none'
                >
                  <option>Nuevo Ingreso</option>
                  <option>En tratamiento</option>
                  <option>Limpieza</option>
                  <option>Urgencia</option>
                </select>
              </div>
            </div>
          </div>

          {/* ALERGIAS */}
          <div className='space-y-1'>
            <label className='text-[9px] font-black text-rose-500 uppercase tracking-widest'>
              Alergias / Advertencias
            </label>

            <div className='relative'>
              <AlertTriangle className='absolute left-4 top-3 text-rose-400' size={18} />

              <textarea
                value={formData.allergies}
                onChange={(e) =>
                  setFormData({ ...formData, allergies: e.target.value })
                }
                className='w-full pl-12 pr-4 py-3
                  bg-rose-50/50 dark:bg-rose-900/10
                  border border-rose-200 dark:border-rose-800
                  rounded-xl text-sm font-medium
                  text-slate-800 dark:text-slate-100
                  backdrop-blur-xl
                  focus:ring-2 focus:ring-rose-500
                  outline-none min-h-[90px]'
              />
            </div>
          </div>

          {/* BOTÓN */}
          <button
            type='submit'
            className='w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest
              bg-blue-600 text-white
              shadow-lg shadow-blue-500/20
              hover:bg-blue-700
              active:scale-[0.98]
              transition-all'
          >
            Guardar Paciente
          </button>
        </form>
      </div>
    </div>
  )
}