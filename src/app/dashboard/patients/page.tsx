'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { User, Plus, Trash2, Edit3 } from 'lucide-react'
import { NewPatientModal } from '@/components/medical/NewPatientModal'
import { EditPatientModal } from '@/components/medical/EditPatientModal'

export default function PatientsListPage() {
  const [patients, setPatients] = useState<any[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('biohealth_patient_list')
    if (saved) setPatients(JSON.parse(saved))
  }, [])

  const handleUpdatePatient = (updatedPatient: any) => {
    const updatedList = patients.map((p) =>
      p.id === updatedPatient.id ? updatedPatient : p,
    )
    setPatients(updatedList)
    localStorage.setItem('biohealth_patient_list', JSON.stringify(updatedList))
  }

  const handleDeletePatient = (id: string) => {
    if (window.confirm('¿Borrar este paciente?')) {
      const updatedList = patients.filter((p) => p.id !== id)
      setPatients(updatedList)
      localStorage.setItem(
        'biohealth_patient_list',
        JSON.stringify(updatedList),
      )
    }
  }

  const handleAddPatient = (data: any) => {
    const newId = `PX-${Math.floor(Math.random() * 899) + 100}`
    const newPatient = {
      ...data,
      id: newId,
      lastVisit: new Date().toISOString().split('T')[0],
    }

    const updatedList = [newPatient, ...patients]
    setPatients(updatedList)
    localStorage.setItem('biohealth_patient_list', JSON.stringify(updatedList))
  }

  const filteredPatients = patients.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className='px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-7xl mx-auto'>
      {/* HEADER */}
      <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4'>
        <h1 className='text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight italic uppercase'>
          Directorio
        </h1>

        <button
          onClick={() => setIsModalOpen(true)}
          className='w-full sm:w-auto bg-clinical-500 text-white px-5 py-3 rounded-xl font-bold flex items-center justify-center gap-2 
          hover:scale-105 transition-all duration-300 shadow-md'
        >
          <Plus size={18} /> Nuevo Paciente
        </button>
      </div>

      {/* CONTENEDOR */}
      <div className='bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden'>
        {/* ===== DESKTOP TABLE ===== */}
        <div className='hidden md:block w-full overflow-x-auto'>
          <table className='w-full text-left'>
            <thead className='bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 text-[11px] uppercase font-bold tracking-widest'>
              <tr>
                <th className='px-6 py-4'>Edad</th>
                <th className='px-6 py-4'>Paciente</th>
                <th className='px-6 py-4'>Estado</th>
                <th className='px-6 py-4 text-right'>Acciones</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-slate-100 dark:divide-slate-800'>
              {filteredPatients.map((p) => (
                <tr
                  key={p.id}
                  className='hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'
                >
                  <td className='px-6 py-5'>
                    <span className='bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-sm font-bold'>
                      {p.age || '--'}
                    </span>
                  </td>

                  <td className='px-6 py-5 flex items-center gap-3'>
                    <div className='w-9 h-9 bg-clinical-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-clinical-500'>
                      <User size={18} />
                    </div>

                    <div>
                      <p className='text-sm font-bold text-slate-800 dark:text-white'>
                        {p.name}
                      </p>
                      <p className='text-[10px] text-slate-400 font-mono'>
                        {p.id}
                      </p>
                    </div>
                  </td>

                  <td className='px-6 py-5'>
                    <span className='px-3 py-1 rounded-lg text-[10px] font-bold bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'>
                      {p.status}
                    </span>
                  </td>

                  <td className='px-6 py-5 text-right'>
                    <div className='flex justify-end gap-2'>
                      <button
                        onClick={() => {
                          setSelectedPatient(p)
                          setIsEditModalOpen(true)
                        }}
                        className='p-2 text-slate-400 hover:text-blue-500 transition-colors'
                      >
                        <Edit3 size={18} />
                      </button>

                      <button
                        onClick={() => handleDeletePatient(p.id)}
                        className='p-2 text-slate-400 hover:text-red-500 transition-colors'
                      >
                        <Trash2 size={18} />
                      </button>

                      <Link
                        href={`/dashboard/patients/${p.id}`}
                        className='bg-slate-100 dark:bg-slate-800 text-clinical-500 px-3 py-2 rounded-lg text-xs font-bold 
                        hover:bg-clinical-500 hover:text-white transition-all'
                      >
                        Expediente
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== MOBILE CARDS ===== */}
        <div className='md:hidden p-4 space-y-4'>
          {filteredPatients.map((p) => (
            <div
              key={p.id}
              className='p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 space-y-3'
            >
              <div className='flex items-center gap-3'>
                <div className='w-10 h-10 bg-clinical-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-clinical-500'>
                  <User size={18} />
                </div>

                <div>
                  <p className='font-bold text-slate-800 dark:text-white'>
                    {p.name}
                  </p>
                  <p className='text-[10px] text-slate-400 font-mono'>{p.id}</p>
                </div>
              </div>

              <div className='flex justify-between items-center text-sm'>
                <span className='bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded font-bold'>
                  Edad: {p.age || '--'}
                </span>

                <span className='px-3 py-1 rounded-lg text-[10px] font-bold bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'>
                  {p.status}
                </span>
              </div>

              <div className='flex gap-2 pt-2'>
                <button
                  onClick={() => {
                    setSelectedPatient(p)
                    setIsEditModalOpen(true)
                  }}
                  className='flex-1 bg-slate-200 dark:bg-slate-700 py-2 rounded-lg text-xs font-bold'
                >
                  Editar
                </button>

                <button
                  onClick={() => handleDeletePatient(p.id)}
                  className='flex-1 bg-red-100 text-red-600 py-2 rounded-lg text-xs font-bold'
                >
                  Borrar
                </button>

                <Link
                  href={`/dashboard/patients/${p.id}`}
                  className='flex-1 bg-clinical-500 text-white py-2 rounded-lg text-xs font-bold text-center'
                >
                  Expediente
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODALES */}
      <NewPatientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddPatient}
      />

      <EditPatientModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdatePatient}
        patient={selectedPatient}
      />
    </div>
  )
}
