'use client'

import React, { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, UserCircle } from 'lucide-react'

import Odontogram from '@/components/medical/Odontogram'
import TreatmentPlan from '@/components/medical/TreatmentPlan'
import { PatientCard } from '@/components/medical/PatientCard'
import AppointmentModal from '@/components/medical/AppointmentModal'

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params) // ✅ AQUÍ ESTÁ LA CLAVE
  const router = useRouter()

  const [patient, setPatient] = useState<any>(null)
  /* ===================== ODONTOGRAMA ===================== */
  const [teethData, setTeethData] = useState<Record<number, string>>({})
  const [teethNotes, setTeethNotes] = useState<Record<number, string>>({})

  /* ===================== UI ===================== */
  const [isFinishing, setIsFinishing] = useState(false)
  const [isAptModalOpen, setIsAptModalOpen] = useState(false)
  const [patientsList, setPatientsList] = useState<any[]>([])

  /* ===================== CARGA INICIAL ===================== */
  useEffect(() => {
    if (!id) return

    const savedList = localStorage.getItem('biohealth_patient_list')
    if (savedList) {
      const parsed = JSON.parse(savedList)
      setPatientsList(parsed)
      const found = parsed.find((p: any) => p.id === id)
      setPatient(found)
    }

    const savedTeeth = localStorage.getItem(`bio_teeth_${id}`)
    const savedNotes = localStorage.getItem(`bio_notes_${id}`)

    if (savedTeeth) setTeethData(JSON.parse(savedTeeth))
    if (savedNotes) setTeethNotes(JSON.parse(savedNotes))
  }, [id])

  /* ===================== EVOLUCIÓN CLÍNICA ===================== */
  const evolutionNote = Object.entries(teethNotes)
    .filter(([_, note]) => note && note.trim() !== '')
    .map(([tooth, note]) => `• Pieza ${tooth}: ${note}`)
    .join('\n')

  /* ===================== DIAGNÓSTICO ===================== */
  const handleDiagnosisUpdate = (
    toothId: number,
    status: string,
    note?: string,
  ) => {
    if (status === 'RESET') {
      setTeethData({})
      setTeethNotes({})
      localStorage.removeItem(`bio_teeth_${id}`)
      localStorage.removeItem(`bio_notes_${id}`)
      return
    }

    const newTeeth = { ...teethData, [toothId]: status }
    const newNotes = { ...teethNotes, [toothId]: note || '' }

    setTeethData(newTeeth)
    setTeethNotes(newNotes)

    localStorage.setItem(`bio_teeth_${id}`, JSON.stringify(newTeeth))
    localStorage.setItem(`bio_notes_${id}`, JSON.stringify(newNotes))
  }

  /* ===================== TRATAMIENTO ===================== */
  const handleRemoveTooth = (toothId: number) => {
    const newTeeth = { ...teethData }
    const newNotes = { ...teethNotes }

    delete newTeeth[toothId]
    delete newNotes[toothId]

    setTeethData(newTeeth)
    setTeethNotes(newNotes)

    localStorage.setItem(`bio_teeth_${id}`, JSON.stringify(newTeeth))
    localStorage.setItem(`bio_notes_${id}`, JSON.stringify(newNotes))
  }

  const handleFinalize = () => {
    setIsFinishing(true)
    setTimeout(() => {
      localStorage.removeItem(`bio_teeth_${id}`)
      localStorage.removeItem(`bio_notes_${id}`)
      setTeethData({})
      setTeethNotes({})
      setIsFinishing(false)
      alert('✅ Cobro exitoso e inventario actualizado.')
    }, 1500)
  }

  /* ===================== CITAS ===================== */
  const handleSaveAppointment = (appointment: any) => {
    alert(
      `📅 Cita agendada para ${appointment.patientName} a las ${appointment.time}`,
    )
  }

  /* ===================== LOADING ===================== */
  if (!patient) {
    return (
      <div className='flex items-center justify-center h-full py-20 text-center font-black text-slate-300 tracking-[0.3em]'>
        CARGANDO EXPEDIENTE...
      </div>
    )
  }

  /* ===================== RENDER ===================== */
  return (
    <div className='w-full space-y-8'>
      {/* HEADER */}
      <div
        className='max-w-[1400px] mx-auto flex justify-between items-center
  backdrop-blur-xl
  bg-white/70 dark:bg-slate-900/10
  p-6 rounded-4x1
  border border-slate-200/60 dark:border-slate-800
  shadow-lg shadow-slate-200/40 dark:shadow-black/30
  transition-all duration-500
  no-print'
      >
        <div className='flex items-center gap-4'>
          <button
            onClick={() => router.back()}
            className='p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl text-slate-400 hover:text-slate-800 transition'
          >
            <ArrowLeft size={20} />
          </button>

          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg'>
              <UserCircle size={22} />
            </div>
            <div>
              <p className='text-[15px] font-black text-blue-600 uppercase tracking-[0.3em] mb-1'>
                Paciente en consulta
              </p>
              <h2 className='text-xl font-black text-slate-800  uppercase italic'>
                {patient.name}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className='max-w-400 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6'>
        <div className='lg:col-span-2 no-print'>
          <PatientCard
            patientName={patient.name}
            age={patient.age}
            allergies={patient.allergies}
            patientId={id}
            phone={patient.phone}
            notes={evolutionNote}
            onViewAppointments={() => setIsAptModalOpen(true)}
            onOpenRadiology={() => alert('Abriendo Rayos X...')}
          />
        </div>

        <div
          className='lg:col-span-7
  backdrop-blur-xl
  bg-white/80 dark:bg-slate-900/10
  p-6 md:p-10
  rounded-[40px]
  border border-slate-200/60 dark:border-slate-800
  shadow-xl shadow-slate-200/50 dark:shadow-black/40
  transition-all duration-500
  no-print'
        >
          <Odontogram
            patientId={id}
            onDiagnosis={handleDiagnosisUpdate}
            teeth={teethData}
            notes={teethNotes}
          />
        </div>

        <div className='lg:col-span-3'>
          <TreatmentPlan
            teeth={teethData}
            notes={teethNotes}
            onRemove={handleRemoveTooth}
            onFinalize={handleFinalize}
            isFinishing={isFinishing}
          />
        </div>
      </div>

      <AppointmentModal
        isOpen={isAptModalOpen}
        onClose={() => setIsAptModalOpen(false)}
        onSave={handleSaveAppointment}
        patients={patientsList}
      />
    </div>
  )
}
