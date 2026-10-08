'use client'

import React, { useState, useEffect } from 'react'
import { X, User, Save, ShieldAlert, HeartPulse } from 'lucide-react'

interface EditPatientModalProps {
  isOpen: boolean
  onClose: () => void
  onUpdate: (updatedData: any) => Promise<void>
  patient: any
}

export const EditPatientModal = ({
  isOpen,
  onClose,
  onUpdate,
  patient,
}: EditPatientModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    status: '',
    doctor: '',
    allergies: '',
  })

  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.name || '',
        age: patient.age || '',
        status: patient.status || 'Activo',
        doctor: patient.doctor || 'Dra. Lopez', // Doctor por defecto
        allergies: patient.allergies || 'Ninguna',
      })
    }
  }, [patient])

  if (!isOpen || !patient) return null

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()

  const payload = {
    ...patient,
    ...formData,
    age: formData.age !== '' ? Number(formData.age) : null,
  }

  console.log('ENVIANDO =>', payload)

  onUpdate(payload)

  onClose()
}

  return (
    <div className='fixed inset-0 bg-[#02040a]/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in'>
      <div className='bg-[#0f172a] border border-slate-800/80 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden'>
        
        {/* HEADER */}
        <div className='p-5 border-b border-slate-800/60 flex justify-between items-center bg-[#0a0f1d]'>
          <h2 className='text-md font-black uppercase italic tracking-tight text-white flex items-center gap-2.5'>
            <User className='text-blue-500' size={16} /> Editar Información
          </h2>
          <button
            onClick={onClose}
            className='p-1.5 rounded-lg bg-slate-900 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all border border-slate-800/40'
          >
            <X size={15} />
          </button>
        </div>

        {/* FORMULARIO BIOHEALTH */}
        <form onSubmit={handleSubmit} className='p-6 space-y-4'>
          <div>
            <label className='block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1 tracking-wider'>
              Nombre Completo
            </label>
            <input
              type='text'
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className='w-full px-4 py-2.5 bg-[#070b19] border border-slate-800 text-slate-200 rounded-xl focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/5 outline-none text-xs font-semibold transition-all'
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1 tracking-wider'>
                Edad
              </label>
              <input
                type='number'
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className='w-full px-4 py-2.5 bg-[#070b19] border border-slate-800 text-slate-200 rounded-xl focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/5 outline-none text-xs font-mono font-semibold transition-all'
              />
            </div>
            <div>
              <label className='block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1 tracking-wider'>
                Estado
              </label>
              <div className='relative'>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className='w-full appearance-none px-4 py-2.5 bg-[#070b19] border border-slate-800 text-slate-200 rounded-xl outline-none text-xs font-semibold focus:border-blue-500/60 cursor-pointer'
                >
                  <option value='Activo' className='bg-[#0f172a]'>Activo</option>
                  <option value='Inactivo' className='bg-[#0f172a]'>Inactivo</option>
                  <option value='En tratamiento' className='bg-[#0f172a]'>En tratamiento</option>
                </select>
                <span className='absolute right-3 top-1/2 -translate-y-1/2 text-[8px] text-slate-500 pointer-events-none'>▼</span>
              </div>
            </div>
          </div>

          {/* DOCTOR ASIGNADO */}
          <div>
            <label className='block text-[10px] font-bold text-slate-500 uppercase mb-1.5 ml-1 tracking-wider'>
              Médico Especialista Asignado
            </label>
            <div className='relative'>
              <select
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                className='w-full appearance-none px-4 py-2.5 bg-[#070b19] border border-slate-800 text-slate-200 rounded-xl outline-none text-xs font-semibold focus:border-blue-500/60 cursor-pointer'
              >
                <option value='Dra. Lopez' className='bg-[#0f172a]'>Dra. Lopez</option>
                <option value='Dr. Ramirez' className='bg-[#0f172a]'>Dr. Ramirez</option>
                <option value='Dr. García' className='bg-[#0f172a]'>Dr. García</option>
              </select>
              <span className='absolute right-3 top-1/2 -translate-y-1/2 text-[8px] text-slate-500 pointer-events-none'>▼</span>
            </div>
          </div>

          {/* ALERGIAS */}
          <div>
            <label className='block text-[10px] font-bold text-rose-400 uppercase mb-1.5 ml-1 tracking-wider flex items-center gap-1.5'>
              <ShieldAlert size={12} /> Alergias / Observaciones Críticas
            </label>
            <textarea
              value={formData.allergies}
              onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
              className='w-full px-4 py-2 bg-rose-500/5 border border-rose-500/20 text-rose-300 rounded-xl outline-none text-xs font-medium min-h-[65px] focus:border-rose-500/40 transition-all placeholder-rose-700/50'
              placeholder='Ninguna conocida'
            />
          </div>

          {/* BOTÓN SUBMIT */}
          <button
            type='submit'
            className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-bold text-xs tracking-wide shadow-lg shadow-blue-600/10 transition-all duration-200 flex items-center justify-center gap-2 mt-2'
          >
            <Save size={14} /> Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  )
}