'use client'

import React, { useState, useEffect, useMemo } from 'react'
import {
  FileDown,
  Search,
  X,
  DollarSign,
  Clock3,
  CheckCircle2,
  Eye,
  EyeOff,
  User,
  CreditCard,
  TrendingUp,
  Calendar,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react'

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

interface Appointment {
  id: string
  patient_name?: string
  doctor?: string
  price: string | number
  status: string
  status_payment: string
  type?: string
  payment_method?: string
  date?: string
}

interface FinancialItem {
  id: string
  name: string
  doctor: string
  amount: number
  status: string
  treatment: string
  payment_method: string
  date: string
}

export default function TreatmentsPage() {
  const [tab, setTab] = useState<'pendientes' | 'pagados'>('pendientes')
  const [paidPeriod, setPaidPeriod] = useState<'mes' | 'año'>('mes')
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth())
  const [selectedDoctor, setSelectedDoctor] = useState('Todos')
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [showPrivateStats, setShowPrivateStats] = useState(false)

  const monthsList = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ]

  // Generar lista de doctores únicos y normalizados dinámicamente
  const doctorsList = useMemo(() => {
    const doctors = appointments
      .map((a) => {
        let name = a.doctor?.trim() || ''
        if (name && name !== 'Doctor' && name !== 'No asignado') {
          return name
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, ' ')
            .replace(/Dr\.(?!\s)/g, 'Dr. ')
            .replace(/Dra\.(?!\s)/g, 'Dra. ')
        }
        return ''
      })
      .filter(Boolean)

    return ['Todos', ...new Set(doctors)]
  }, [appointments])

  // =========================
  // FETCH DATA
  // =========================
  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/appointments')
      if (!res.ok) throw new Error('Error obteniendo appointments')
      const data = await res.json()
      const appointmentsData = Array.isArray(data) ? data : data.appointments || []
      setAppointments(appointmentsData)
    } catch (error) {
      console.error('Error cargando finanzas:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  // =========================
  // FINANCIAL STATS
  // =========================
  const financialStats = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0]
    const currentYear = new Date().getFullYear()

    let todayRevenue = 0
    let totalPending = 0
    let monthRevenue = 0
    let yearRevenue = 0

    const doctorsMap: { [key: string]: number } = {}

    appointments.forEach((a) => {
      const price = Number(a.price) || 0
      let doctorName = a.doctor?.trim() || 'No asignado'
      
      if (doctorName !== 'No asignado') {
        doctorName = doctorName
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\s+/g, ' ')
          .replace(/Dr\.(?!\s)/g, 'Dr. ')
          .replace(/Dra\.(?!\s)/g, 'Dra. ')
      }

      const appDateStr = a.date ? a.date.split('T')[0] : ''
      const appointmentDate = a.date ? new Date(a.date) : null

      if (a.status_payment === 'Pagado') {
        if (appDateStr === todayStr) todayRevenue += price

        if (appointmentDate && appointmentDate.getFullYear() === currentYear) {
          yearRevenue += price
          if (appointmentDate.getMonth() === selectedMonth) {
            monthRevenue += price
          }
        }

        doctorsMap[doctorName] = (doctorsMap[doctorName] || 0) + price
      } else if (a.status_payment !== 'Pagado' && price > 0) {
        totalPending += price
      }
    })

    const doctorStats = Object.keys(doctorsMap)
      .map((name) => ({ name, total: doctorsMap[name] }))
      .sort((a, b) => b.total - a.total)

    return { todayRevenue, totalPending, monthRevenue, yearRevenue, doctorStats }
  }, [appointments, selectedMonth])

  // =========================
  // TABLE DATA & FILTERING
  // =========================
  const processedData = useMemo<FinancialItem[]>(() => {
    const currentYear = new Date().getFullYear()

    return appointments
      .filter((a) => {
        const price = Number(a.price) || 0
        let doctorName = a.doctor?.trim() || 'No asignado'
        
        if (doctorName !== 'No asignado') {
          doctorName = doctorName
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, ' ')
            .replace(/Dr\.(?!\s)/g, 'Dr. ')
            .replace(/Dra\.(?!\s)/g, 'Dra. ')
        }

        const appointmentDate = a.date ? new Date(a.date) : null

        if (selectedDoctor !== 'Todos' && doctorName !== selectedDoctor) {
          return false
        }

        if (tab === 'pendientes') {
          return a.status_payment !== 'Pagado' && price > 0
        }

        if (a.status_payment !== 'Pagado') return false
        if (!appointmentDate) return false

        if (paidPeriod === 'mes') {
          return (
            appointmentDate.getMonth() === selectedMonth &&
            appointmentDate.getFullYear() === currentYear
          )
        }

        return appointmentDate.getFullYear() === currentYear
      })
      .map((a) => {
        let doctorName = a.doctor?.trim() || 'No asignado'
        if (doctorName !== 'No asignado') {
          doctorName = doctorName
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, ' ')
            .replace(/Dr\.(?!\s)/g, 'Dr. ')
            .replace(/Dra\.(?!\s)/g, 'Dra. ')
        }

        return {
          id: a.id,
          name: a.patient_name?.trim() || 'Paciente sin nombre',
          doctor: doctorName,
          amount: Number(a.price) || 0,
          status: a.status_payment === 'Pagado' ? 'Pagado' : 'Pendiente',
          treatment: a.type?.trim() || 'Tratamiento General',
          payment_method: a.payment_method?.trim() || 'Efectivo',
          date: a.date ? a.date.split('T')[0] : '-',
        }
      })
  }, [appointments, tab, paidPeriod, selectedMonth, selectedDoctor])

  // =========================
  // SEARCH FILTER
  // =========================
  const filteredData = useMemo(() => {
    return processedData.filter((item) => {
      return (
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.doctor.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })
  }, [processedData, searchTerm])

  const markAsPaid = async (id: string) => {
    try {
      const response = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status_payment: 'Pagado' }),
      })
      if (!response.ok) throw new Error('Error al procesar el pago')
      fetchAppointments()
    } catch (error) {
      console.error(error)
    }
  }

  const downloadReport = () => {
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('BIOHEALTH CLINIC', 14, 20)
    autoTable(doc, {
      startY: 30,
      head: [['Paciente', 'Doctor', 'Tratamiento', 'Monto', 'Método', 'Fecha']],
      body: filteredData.map((item) => [
        item.name,
        item.doctor,
        item.treatment,
        `$${item.amount}`,
        item.payment_method,
        item.date,
      ]),
    })
    doc.save(`BioHealth_Reporte_${tab}.pdf`)
  }

  const maxDoctorRevenue = useMemo(() => {
    if (financialStats.doctorStats.length === 0) return 1
    return Math.max(...financialStats.doctorStats.map((d) => d.total))
  }, [financialStats.doctorStats])

  return (
    <div className='px-4 py-6 sm:p-8 max-w-7xl mx-auto space-y-6'>
       
      {/* HEADER */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800/60 pb-6'>
        <div>
          <h1 className='text-3xl font-black uppercase italic tracking-tight'>          
           Caja y Finanzas Clínicas
          </h1>
        </div>

        <div className='flex items-center gap-3 w-full sm:w-auto'>
          <button
      onClick={() => setShowPrivateStats(!showPrivateStats)}
      className='flex items-center justify-center gap-2 
        bg-slate-900 dark:bg-[#0f172a] 
        text-white 
        border border-slate-800 dark:border-slate-800/80 
        hover:bg-slate-800 dark:hover:bg-slate-800/50 
        px-4 py-2.5 rounded-xl text-xs font-semibold 
        tracking-wide transition-all duration-200 shadow-sm'
    >
      {showPrivateStats ? (
        <EyeOff size={14} className='text-slate-400' />
      ) : (
        <Eye size={14} className='text-slate-400' />
      )}
      {showPrivateStats ? 'Ocultar Privado' : 'Mostrar Privado'}
    </button>

          <button
            onClick={downloadReport}
            className='flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide shadow-lg shadow-blue-600/10 transition-all duration-200'
          >
            <FileDown size={14} />
            Exportar PDF
          </button>
        </div>
      </div>

      {/* CARDS INDICADORES */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
        <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 backdrop-blur-xl rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:border-emerald-500/30'>
          <p className='text-[11px] font-bold tracking-wider text-slate-400 uppercase'>Ingreso Diario</p>
          <h2 className='text-3xl font-black text-emerald-500 mt-2 tracking-tight'>
            ${financialStats.todayRevenue.toLocaleString()}
          </h2>
          <div className='absolute right-4 bottom-4 p-2 bg-emerald-500/10 rounded-xl text-emerald-500'>
            <DollarSign size={18} />
          </div>
        </div>

        <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 backdrop-blur-xl rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:border-amber-500/30'>
          <p className='text-[11px] font-bold tracking-wider text-slate-400 uppercase'>Por Cobrar</p>
          <h2 className='text-3xl font-black text-amber-500 mt-2 tracking-tight'>
            ${financialStats.totalPending.toLocaleString()}
          </h2>
          <div className='absolute right-4 bottom-4 p-2 bg-amber-500/10 rounded-xl text-amber-500'>
            <Clock3 size={18} />
          </div>
        </div>

        <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 backdrop-blur-xl rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:border-blue-500/30'>
          <p className='text-[11px] font-bold tracking-wider text-slate-400 uppercase'>Rendimiento de {monthsList[selectedMonth]}</p>
          <h2 className={`text-3xl font-black text-blue-500 mt-2 tracking-tight transition-all duration-500 ${!showPrivateStats ? 'blur-md select-none' : ''}`}>
            ${financialStats.monthRevenue.toLocaleString()}
          </h2>
          <div className='absolute right-4 bottom-4 p-2 bg-blue-500/10 rounded-xl text-blue-500'>
            <Calendar size={18} />
          </div>
        </div>

        <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 backdrop-blur-xl rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:border-purple-500/30'>
          <p className='text-[11px] font-bold tracking-wider text-slate-400 uppercase'>Anual Corporativo</p>
          <h2 className={`text-3xl font-black text-purple-500 mt-2 tracking-tight transition-all duration-500 ${!showPrivateStats ? 'blur-md select-none' : ''}`}>
            ${financialStats.yearRevenue.toLocaleString()}
          </h2>
          <div className='absolute right-4 bottom-4 p-2 bg-purple-500/10 rounded-xl text-purple-500'>
            <TrendingUp size={18} />
          </div>
        </div>
      </div>

      {/* SECCIÓN PRINCIPAL: FILTROS INTEGRADOS, TABLA Y SIDEBAR */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-start'>
        
        {/* COLUMNA TABLA + FILTROS */}
        <div className='lg:col-span-2 space-y-4 w-full min-w-0'>
          
          {/* BARRA DE FILTROS RE-DISEÑADA Y MINIMALISTA */}
          <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/60 rounded-2xl p-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-sm'>
            
            {/* Buscador minimalista */}
            <div className='relative flex-1 min-w-[240px]'>
              <Search size={15} className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400/80' />
              <input
                type='text'
                placeholder='Buscar por paciente o médico...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full pl-10 pr-9 py-2 rounded-xl bg-slate-50 dark:bg-[#070b19] border border-slate-200/60 dark:border-none text-xs font-medium text-slate-700 dark:text-slate-200 placeholder-slate-400 outline-none focus:ring-1 focus:ring-blue-500/50 transition-all'
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors'>
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Selectores estilizados e inline */}
            <div className='flex flex-wrap items-center gap-2'>
              
              {/* Selector Doctor */}
              <div className='relative group'>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className='appearance-none bg-slate-50 dark:bg-[#070b19] border border-slate-200/60 dark:border-none text-slate-600 dark:text-slate-300 pl-3 pr-8 py-2 rounded-xl text-xs font-semibold outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0d142d] transition-colors'
                >
                  {doctorsList.map((doctor) => (
                    <option key={doctor} value={doctor}>
                      {doctor === 'Todos' ? 'Todos los médicos' : doctor}
                    </option>
                  ))}
                </select>
                <ChevronDown size={12} className='absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none' />
              </div>

              {/* Selector Mes */}
              <div className='relative group'>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  className='appearance-none bg-slate-50 dark:bg-[#070b19] border border-slate-200/60 dark:border-none text-slate-600 dark:text-slate-300 pl-3 pr-8 py-2 rounded-xl text-xs font-semibold outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0d142d] transition-colors'
                >
                  {monthsList.map((month, index) => (
                    <option key={month} value={index}>
                      {month}
                    </option>
                  ))}
                </select>
                <ChevronDown size={12} className='absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none' />
              </div>

              <div className='h-5 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block' />

              {/* Tabs Rediseñadas como píldoras sutiles */}
              <div className='flex bg-slate-100 dark:bg-[#070b19] rounded-xl p-1 gap-1'>
                <button
                  onClick={() => setTab('pendientes')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${tab === 'pendientes' ? 'bg-white dark:bg-[#0f172a] shadow-md text-blue-500 scale-[1.02]' : 'text-slate-400 hover:text-slate-300'}`}
                >
                  Pendientes
                </button>
                <button
                  onClick={() => setTab('pagados')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${tab === 'pagados' ? 'bg-white dark:bg-[#0f172a] shadow-md text-blue-500 scale-[1.02]' : 'text-slate-400 hover:text-slate-300'}`}
                >
                  Pagados
                </button>
              </div>

            </div>
          </div>

          {/* TABLA PRINCIPAL */}
          <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 rounded-2xl overflow-hidden shadow-sm'>
            <div className='overflow-x-auto'>
              <table className='min-w-full border-collapse text-left'>
                <thead>
                  <tr className='bg-slate-50 dark:bg-[#070b19]/60 border-b border-slate-100 dark:border-slate-800/50'>
                    <th className='px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400/80'>Paciente</th>
                    <th className='px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400/80'>Médico Asignado</th>
                    <th className='px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400/80'>Procedimiento</th>
                    <th className='px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400/80'>Monto</th>
                    <th className='px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400/80'>Método</th>
                    <th className='px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400/80 text-right'>Estado</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-100 dark:divide-slate-800/40 text-xs font-medium'>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className='p-16 text-center text-slate-400 font-medium tracking-wide'>
                        Sincronizando registros financieros...
                      </td>
                    </tr>
                  ) : (
                    filteredData.map((item) => (
                      <tr key={item.id} className='hover:bg-slate-50/40 dark:hover:bg-[#0a0f1d]/40 transition-colors duration-150'>
                        <td className='px-6 py-4 font-bold text-slate-800 dark:text-slate-200 text-sm'>{item.name}</td>
                        <td className='px-6 py-4 text-slate-400'>
                          <div className='flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-300'>
                            <div className='w-5 h-5 rounded-md bg-slate-100 dark:bg-[#070b19] flex items-center justify-center text-slate-400'>
                              <User size={11} />
                            </div>
                            {item.doctor}
                          </div>
                        </td>
                        <td className='px-6 py-4'>
                          <span className='text-slate-700 dark:text-slate-300 block font-semibold'>{item.treatment}</span>
                          <span className='text-[10px] text-slate-400 block mt-0.5 tracking-wide'>{item.date}</span>
                        </td>
                        <td className='px-6 py-4 font-black text-slate-800 dark:text-white text-sm'>
                          ${item.amount.toLocaleString()}
                        </td>
                        <td className='px-6 py-4'>
                          <span className='inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-100 dark:bg-[#070b19] text-[10px] font-bold tracking-wide text-slate-500 dark:text-slate-400 border border-slate-200/20 dark:border-none'>
                            <CreditCard size={10} className='text-slate-400/80' />
                            {item.payment_method}
                          </span>
                        </td>
                        <td className='px-6 py-4 text-right'>
                          {item.status === 'Pagado' ? (
                            <span className='inline-flex items-center gap-1.5 text-emerald-500 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-lg text-[10px] uppercase tracking-wider'>
                              <CheckCircle2 size={11} />
                              Liquidado
                            </span>
                          ) : (
                            <button
                              onClick={() => markAsPaid(item.id)}
                              className='inline-flex items-center gap-1.5 text-amber-500 font-bold bg-amber-500/10 hover:bg-emerald-500/20 hover:text-emerald-400 px-2.5 py-1 rounded-lg text-[10px] uppercase tracking-wider transition-all duration-200'
                            >
                              <Clock3 size={11} />
                              Cobrar
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              {!loading && filteredData.length === 0 && (
                <div className='p-16 text-center text-slate-400 tracking-wide font-medium'>
                  No existen transacciones registradas para este criterio de búsqueda.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SIDEBAR: DISTRIBUCIÓN POR DOCTOR */}
        <div className='bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/50 rounded-2xl p-6 relative overflow-hidden shadow-sm w-full'>
          <div className='flex items-center gap-2 mb-1'>
            <SlidersHorizontal size={14} className='text-blue-500' />
            <h3 className='text-md font-bold tracking-tight'>Distribución por Doctor</h3>
          </div>
          <p className='text-[11px] text-slate-400 mb-6 font-medium'>Honorarios médicos liquidados acumulados</p>

          <div className={`space-y-4 transition-all duration-500 ${!showPrivateStats ? 'blur-md select-none pointer-events-none' : ''}`}>
            {financialStats.doctorStats.length === 0 ? (
              <p className='text-xs text-slate-400 font-medium py-4 text-center'>No hay flujos registrados</p>
            ) : (
              financialStats.doctorStats.map((doc, index) => {
                const percentage = (doc.total / maxDoctorRevenue) * 100
                return (
                  <div key={index} className='space-y-2 group'>
                    <div className='flex justify-between text-xs font-semibold'>
                      <span className='text-slate-600 dark:text-slate-300 group-hover:text-blue-400 transition-colors'>{doc.name}</span>
                      <span className='font-black text-slate-800 dark:text-white'>${doc.total.toLocaleString()}</span>
                    </div>
                    <div className='w-full bg-slate-100 dark:bg-[#070b19] h-1.5 rounded-full overflow-hidden'>
                      <div 
                        className='bg-gradient-to-r from-blue-600 to-blue-400 h-full rounded-full transition-all duration-700 ease-out shadow-sm shadow-blue-500/20' 
                        style={{ width: `${percentage}%` }} 
                      />
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {!showPrivateStats && (
            <div className='absolute inset-0 bg-white/10 dark:bg-[#0f172a]/40 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-300'>
              <div className='p-2.5 bg-[#070b19]/60 rounded-xl border border-slate-800/40 mb-3 text-slate-400 shadow-md'>
                <EyeOff size={16} />
              </div>
              <p className='text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400 text-center'>Información Reservada</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}