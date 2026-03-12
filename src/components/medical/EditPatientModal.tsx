'use client'
import React, { useState, useEffect } from 'react'
import { X, User, Save, Calendar, AlertTriangle, Activity } from 'lucide-react'

interface EditPatientModalProps {
  isOpen: boolean
  onClose: () => void
  onUpdate: (updatedData: any) => void
  patient: any // El paciente seleccionado para editar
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
    allergies: '',
  })

  // Cuando se abre el modal, cargamos los datos del paciente
  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.name || '',
        age: patient.age || '',
        status: patient.status || 'Nuevo Ingreso',
        allergies: patient.allergies || 'Ninguna',
      })
    }
  }, [patient])

  if (!isOpen || !patient) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdate({ ...patient, ...formData })
    onClose()
  }

  return (
    <div className='fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200'>
        <div className='p-6 border-b border-slate-100 flex justify-between items-center bg-blue-50/30'>
          <h2 className='text-xl font-bold text-slate-800 flex items-center gap-2'>
            <User className='text-clinical-500' size={22} /> Editar Información
          </h2>
          <button
            onClick={onClose}
            className='text-slate-400 hover:text-red-500'
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-6 space-y-4'>
          <div>
            <label className='block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1'>
              Nombre
            </label>
            <input
              type='text'
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className='w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-clinical-500 outline-none'
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1'>
                Edad
              </label>
              <input
                type='number'
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
                className='w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-clinical-500 outline-none'
              />
            </div>
            <div>
              <label className='block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1'>
                Estado
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className='w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm'
              >
                <option value='Nuevo Ingreso'>Nuevo Ingreso</option>
                <option value='En tratamiento'>En tratamiento</option>
                <option value='Limpieza'>Limpieza</option>
                <option value='Urgencia'>Urgencia</option>
              </select>
            </div>
          </div>

          <div>
            <label className='block text-[10px] font-bold text-red-400 uppercase mb-1 ml-1'>
              Alergias
            </label>
            <textarea
              value={formData.allergies}
              onChange={(e) =>
                setFormData({ ...formData, allergies: e.target.value })
              }
              className='w-full px-4 py-2 bg-red-50/30 border border-red-100 rounded-xl outline-none text-sm min-h-[70px]'
            />
          </div>

          <button
            type='submit'
            className='w-full bg-clinical-500 text-white py-3.5 rounded-2xl font-bold hover:bg-clinical-900 transition-all flex items-center justify-center gap-2'
          >
            <Save size={18} /> Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  )
}
