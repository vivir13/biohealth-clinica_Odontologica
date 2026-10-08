'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  User,
  Plus,
  Trash2,
  Edit3,
  Search,
  Eye,
  Stethoscope,
} from 'lucide-react'

import { NewPatientModal } from '@/components/medical/NewPatientModal'
import { EditPatientModal } from '@/components/medical/EditPatientModal'

export default function PatientsListPage() {
  const [patients, setPatients] = useState<any[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  /* ===================== CARGAR PACIENTES ===================== */
  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/patients')
      if (!res.ok) throw new Error('Error obteniendo pacientes')
      const data = await res.json()
      console.log('PACIENTES RECARGADOS =>', data)

      setPatients(data)
    } catch (error) {
      console.error('Error cargando pacientes', error)
    } finally {
      setLoading(false)
    }
  }

  /* ===================== AGREGAR ===================== */
  const handleAddPatient = async (data: any) => {
    try {
      const res = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Error creando paciente')
      await fetchPatients()
      setIsModalOpen(false)
    } catch (error) {
      console.error('Error al crear paciente', error)
    }
  }

  /* ===================== EDITAR ===================== */
  const handleUpdatePatient = async (updatedPatient: any) => {
    try {
      console.log('ACTUALIZANDO =>', updatedPatient)
      const res = await fetch(`/api/patients/${updatedPatient.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPatient),
      })

      const resaponseDate = await res.json()

      console.log('RESPUESTA API =>', resaponseDate)

      if (!res.ok) {
        throw new Error('Error actualizando paciente')
      }
      await fetchPatients()
      setIsEditModalOpen(false)
    } catch (error) {
      console.error('Error al actualizar paciente', error)
    }
  }

  /* ===================== ELIMINAR ===================== */
  const handleDeletePatient = async (id: string) => {
    const confirmDelete = confirm('¿Borrar este paciente?')
    if (!confirmDelete) return

    try {
      // 1. Clonamos el estado actual por si la API falla (Optimistic UI)
      const previousPatients = [...patients]

      // 2. Actualizamos la interfaz de inmediato para que el usuario vea que se borró
      setPatients(patients.filter((p) => p.id !== id))
      const res = await fetch(`/api/patients/${id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Error eliminando paciente')
      await fetchPatients()
    } catch (error) {
      console.error('Error al eliminar paciente', error)
    }
  }

  /* ===================== FILTRAR ===================== */
  const filteredPatients = patients.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(p.id).toLowerCase().includes(searchTerm.toLowerCase()),
  )

  /* ===================== LOADING ESTILIZADO ===================== */
  if (loading) {
    return (
      <div className='flex flex-col justify-center items-center h-[400px] space-y-4'>
        <div className='w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin' />
        <p className='text-slate-500 dark:text-slate-400 font-bold tracking-widest text-xs uppercase animate-pulse'>
          Obteniendo registros...
        </p>
      </div>
    )
  }

  // Estilos de badges adaptados a la consistencia de estados del sistema
  const statusBadges: any = {
    Activo:
      'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20',
    Inactivo:
      'bg-slate-500/10 text-slate-500 dark:text-slate-400 border border-slate-500/20',
    'En tratamiento':
      'bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20',
  }

  return (
    <div className='px-4 py-6 sm:p-8 max-w-7xl mx-auto space-y-6'>
      {/* ===================== HEADER ===================== */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800/60 pb-6'>
        <div>
          <span className='text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase bg-blue-500/10 dark:bg-blue-500/5 px-3 py-1 rounded-md border border-blue-500/20'>
            Módulo de Control
          </span>
          <h1 className='text-3xl font-black uppercase italic tracking-tight'>
            Directorio Pacientes
          </h1>
          <p className='text-slate-500 dark:text-slate-400 text-xs font-medium mt-0.5'>
            Gestión de expedientes clínicos y estados de cuenta.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className='flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide shadow-lg shadow-blue-600/10 transition-all duration-200 w-full sm:w-auto'
        >
          <Plus size={14} />
          Nuevo Paciente
        </button>
      </div>

      {/* ===================== BUSCADOR MODERNO ===================== */}
      <div className='relative max-w-2xl group'>
        <input
          type='text'
          placeholder='Buscar paciente por nombre o ID expediente...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='w-full bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/60 text-slate-700 dark:text-slate-200 pl-11 pr-4 py-3 rounded-2xl text-xs font-semibold outline-none transition-all focus:border-blue-500 dark:focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/5 placeholder-slate-400 dark:placeholder-slate-500'
        />
        <Search
          size={15}
          className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 transition-colors pointer-events-none'
        />
      </div>

      {/* ===================== TABLA PREMIUM ===================== */}
      <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 rounded-3xl overflow-hidden shadow-sm'>
        <div className='overflow-x-auto'>
          <table className='w-full text-left border-collapse'>
            <thead className='bg-slate-50 dark:bg-[#0a0f1d] text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800/40'>
              <tr>
                <th className='p-4 pl-6'>Paciente</th>
                <th className='p-4'>Edad</th>
                <th className='p-4'>Medico</th>
                <th className='p-4'>Estado</th>
                <th className='p-4 pr-6 text-right'>Acciones</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-slate-100 dark:divide-slate-800/30'>
              {/* EMPTY STATE */}
              {filteredPatients.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className='p-12 text-center text-slate-400 dark:text-slate-500 font-medium text-xs font-mono tracking-wide'
                  >
                    No se encontraron pacientes registrados en la base de datos.
                  </td>
                </tr>
              )}

              {filteredPatients.map((p) => (
                <tr
                  key={p.id}
                  className='hover:bg-slate-50/60 dark:hover:bg-[#070b19]/50 transition-colors duration-200 group'
                >
                  {/* COLUMNA: PACIENTE */}
                  <td className='p-4 pl-6'>
                    <div className='flex items-center gap-3'>
                      <div className='w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#131b2e] text-slate-400 dark:text-slate-400 border border-slate-200 dark:border-slate-800/40 flex items-center justify-center flex-shrink-0 group-hover:border-blue-500/30 group-hover:text-blue-500 transition-all duration-200'>
                        <User size={15} />
                      </div>

                      <div className='min-w-0'>
                        <p className='font-bold text-sm text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors'>
                          {p.name}
                        </p>
                        <p className='text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-0.5 uppercase tracking-wider'>
                          ID: {p.id.toString().substring(0, 8)}...
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* COLUMNA: EDAD */}
                  <td className='p-4 text-xs font-semibold text-slate-600 dark:text-slate-300 font-mono'>
                    {p.age ? `${p.age} años` : '--'}
                  </td>

                  {/* MÉDICO ASIGNADO (NUEVA COLUMNA DINÁMICA) */}
                  <td className='p-4 text-xs text-slate-400 font-medium'>
                    <div className='flex items-center gap-1.5 text-slate-300'>
                      <Stethoscope size={13} className='text-blue-500/80' />
                      <span>{p.doctor || 'Dra. Lopez'}</span>
                    </div>
                  </td>

                  {/* COLUMNA: ESTADO */}
                  <td className='p-4'>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${statusBadges[p.status] || statusBadges['Activo']}`}
                    >
                      {p.status || 'Activo'}
                    </span>
                  </td>

                  {/* COLUMNA: ACCIONES */}
                  <td className='p-4 pr-6'>
                    <div className='flex justify-end items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity'>
                      {/* VER DETALLES */}
                      <Link
                        href={`/patients/${p.id}`}
                        className='p-2 rounded-xl text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 border border-transparent hover:border-blue-500/20 transition-all'
                        title='Ver Expediente'
                      >
                        <Eye size={14} />
                      </Link>

                      {/* EDITAR */}
                      <button
                        onClick={() => {
                          setSelectedPatient(p)
                          setIsEditModalOpen(true)
                        }}
                        className='p-2 rounded-xl text-slate-400 hover:text-amber-500 hover:bg-amber-500/10 border border-transparent hover:border-amber-500/20 transition-all'
                        title='Editar Datos'
                      >
                        <Edit3 size={14} />
                      </button>

                      {/* ELIMINAR */}
                      <button
                        onClick={() => handleDeletePatient(p.id)}
                        className='p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all'
                        title='Eliminar Registro'
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===================== MODALS ===================== */}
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
