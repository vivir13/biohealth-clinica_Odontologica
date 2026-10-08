'use client'

import React, { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, UserCircle, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

import Odontogram from '@/components/medical/Odontogram'
import TreatmentPlan from '@/components/medical/TreatmentPlan'
import { PatientCard } from '@/components/medical/PatientCard'
import AppointmentModal from '@/components/medical/AppointmentModal'

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()

  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    console.log('THEME =>', theme)
    setMounted(true)
  }, [])

  const [patient, setPatient] = useState<any>(null)

  /* ===================== ODONTOGRAMA ===================== */
  const [teethData, setTeethData] = useState<Record<number, string>>({})
  const [teethNotes, setTeethNotes] = useState<Record<number, string>>({})

  /* ===================== UI ===================== */
  const [isFinishing, setIsFinishing] = useState(false)
  const [isAptModalOpen, setIsAptModalOpen] = useState(false)
  const [patientsList, setPatientsList] = useState<any[]>([])
  const [appointmentData, setAppointmentData] = useState<any>(null)

  /* ===================== CARGA PACIENTE ===================== */
  useEffect(() => {
    if (!id) return
    fetchPatient()
  }, [id])

  const fetchPatient = async () => {
    try {
      const res = await fetch('/api/patients')
      const data = await res.json()
      const found = data.find((p: any) => p.id === id)
      setPatient(found)
      setPatientsList(data)
    } catch (error) {
      console.error('Error cargando paciente', error)
    }
  }

  /* ===================== ODONTOGRAMA LOCAL ===================== */
  useEffect(() => {
    const savedTeeth = localStorage.getItem(`bio_teeth_${id}`)
    const savedNotes = localStorage.getItem(`bio_notes_${id}`)

    if (savedTeeth) setTeethData(JSON.parse(savedTeeth))
    if (savedNotes) setTeethNotes(JSON.parse(savedNotes))
  }, [id])

  const handleDiagnosisUpdate = (toothId: number, status: string, note?: string) => {
    const newTeeth = { ...teethData, [toothId]: status }
    const newNotes = { ...teethNotes, [toothId]: note || '' }

    setTeethData(newTeeth)
    setTeethNotes(newNotes)

    localStorage.setItem(`bio_teeth_${id}`, JSON.stringify(newTeeth))
    localStorage.setItem(`bio_notes_${id}`, JSON.stringify(newNotes))
  }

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
      alert('✅ Cobro exitoso')
    }, 1500)
  }

  const handleSaveAppointment = async (appointment: any) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...appointment, status: 'Pendiente' }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error guardando cita')

      alert('✅ Cita guardada')
      setIsAptModalOpen(false)
    } catch (error) {
      console.error(error)
      alert('Error guardando cita')
    }
  }

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#f8fafc] dark:bg-[#020617] text-slate-400 font-bold text-xs uppercase tracking-widest animate-pulse">
        Cargando expediente clínico...
      </div>
    )
  }

  return (
    <div
      style={{ background: theme === 'dark' ? '#020617' : '#f1f5f9' }}
      className="min-h-screen transition-colors duration-300"
    >
      {/* Controlamos el color de texto global basado directamente en la variable del tema */}
      <div className={`px-4 py-6 sm:p-8 max-w-7xl mx-auto space-y-6 selection:bg-blue-500/20 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
        
        {/* HEADER DE ALTO NIVEL VISUAL */}
        <div className={`flex flex-row justify-between items-center gap-4 border-b pb-6 ${theme === 'dark' ? 'border-slate-800/60' : 'border-slate-200'}`}>
          <div className="flex items-center gap-4">
            
             <Link 
      href="/dashboard/patients" // 👈 Modifica esto por tu ruta exacta de la lista de pacientes (ej. "/dashboard/patients" o "/patients")
      className={`p-2.5 rounded-xl border transition-all shadow-sm flex items-center justify-center ${
        theme === 'dark' 
          ? 'bg-[#0f172a] border-slate-800/60 text-slate-300 hover:bg-blue-500/10' 
          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600'
      }`}
      title="Regresar a la Lista de Pacientes"
    >
      <ArrowLeft size={16} />
    </Link>
          

            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${
                theme === 'dark'
                  ? 'bg-blue-500/5 text-blue-400 border-blue-500/10'
                  : 'bg-blue-500/10 text-blue-600 border-blue-500/20'
              }`}>
                <UserCircle size={20} />
              </div>
              <div>
                <p className={`text-[10px] font-black uppercase tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                  Expediente Clínico
                </p>
                {/* 🎯 CORRECCIÓN AQUÍ: Forzamos text-slate-900 en light y text-white en dark de forma explícita */}
                <h1 className={`text-xl sm:text-2xl font-black uppercase italic tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  {patient.name}
                </h1>
              </div>
            </div>
          </div>

          {/* UBICACIÓN PERFECTA: Switcher premium */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2.5 rounded-xl border shadow-sm transition-all flex items-center justify-center ${
                theme === 'dark'
                  ? 'bg-[#0f172a] border-slate-800/60 text-slate-300 hover:bg-slate-800/50'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              title={theme === 'dark' ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
            >
              {theme === 'dark' ? (
                <Sun size={18} className="text-amber-400" />
              ) : (
                <Moon size={18} className="text-indigo-600" />
              )}
            </button>
          )}
        </div>

        {/* DASHBOARD GRID ESTRUCTURADO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* COLUMNA IZQUIERDA: TARJETA PACIENTE */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <PatientCard
              patientName={patient.name}
              age={patient.age}
              allergies={patient.allergies}
              patientId={id}
              phone={patient.phone}
              notes=""
              onViewAppointments={() => {
                setAppointmentData({
                  patient_id: patient.id,
                  patient_name: patient.name,
                  doctor: patient.doctor || '',
                  date: new Date().toISOString().split('T')[0],
                  time: '08:00',
                  type: 'Consulta',
                  note: '',
                })
                setIsAptModalOpen(true)
              }}
              onOpenRadiology={() => alert('Rayos X')}
            />
          </div>

          {/* COLUMNA CENTRAL: ODONTOGRAMA INTERACTIVO */}
          <div className={`lg:col-span-6 border p-6 rounded-[24px] shadow-sm transition-colors duration-300 ${
            theme === 'dark' ? 'bg-[#0f172a] border-slate-800/50' : 'bg-white border-slate-200'
          }`}>
            <Odontogram
              patientId={id}
              onDiagnosis={handleDiagnosisUpdate}
              teeth={teethData}
              notes={teethNotes}
            />
          </div>

          {/* COLUMNA DERECHA: PLAN DE TRATAMIENTO Y PRESUPUESTO */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <TreatmentPlan
              patient={patient}
              appointment={{ doctor: patient.doctor }}
              teeth={teethData}
              notes={teethNotes}
              onRemove={handleRemoveTooth}
              onSuccess={handleFinalize}
            />
          </div>
        </div>

        <AppointmentModal
          isOpen={isAptModalOpen}
          onClose={() => setIsAptModalOpen(false)}
          onSave={handleSaveAppointment}
          patients={patientsList}
          initialData={appointmentData}
        />
      </div>
    </div>
  )
}