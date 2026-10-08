'use client'
import React, { useEffect, useState } from 'react'
import {
  Users,
  Calendar,
  DollarSign,
  Package,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const [greeting, setGreeting] = useState('')
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    totalRevenue: 0,
    lowStockCount: 0,
  })

  useEffect(() => {
    updateGreeting()
    loadStats()
  }, [])

  const updateGreeting = () => {
    const hour = new Date().getHours()

    if (hour < 12) setGreeting('Buenos días')
    else if (hour < 19) setGreeting('Buenas tardes')
    else setGreeting('Buenas noches')
  }

  const loadStats = async () => {
    try {
      /* ================= PATIENTS ================= */
      const patientsRes = await fetch('/api/patients')
      const patients = await patientsRes.json()

      /* ================= APPOINTMENTS ================= */
      const appointmentsRes = await fetch('/api/appointments')
      const appointments = await appointmentsRes.json()

      /* ================= INVENTORY ================= */
      const inventoryRes = await fetch('/api/inventory')
      const inventory = await inventoryRes.json()

      /* ================= TODAY ================= */
      const today = new Date().toISOString().split('T')[0]

      const todayAppointments = appointments.filter((a: any) => {
        const appointmentDate = a.date?.split('T')[0]

        return appointmentDate === today
      }).length
      /* ================= LOW STOCK ================= */
      const lowStock = inventory.filter((i: any) => i.stock <= i.min).length

      /* ================= REVENUE ================= */

     const now = new Date()

const currentMonth = now.getMonth()
const currentYear = now.getFullYear()

const totalRevenue = appointments
  .filter((a: any) => {
    if (a.status_payment !== 'Pagado') return false

    const date = new Date(a.date)

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    )
  })
  .reduce((sum: number, a: any) => {
    return sum + (Number(a.price) || 0)
  }, 0)

      setStats({
        totalPatients: patients.length || 0,
        todayAppointments,
        totalRevenue,
        lowStockCount: lowStock,
      })
    } catch (error) {
      console.error('Dashboard error:', error)
    }
  }

  return (
    <div className='space-y-5 p-6 md:p-8'>
      {/* HEADER */}
      <div>
        <h1 className='text-xl md:text-5xl font-black tracking-tight'>
          <span className='text-5xl font-black text-slate-800 tracking-tight italic uppercase'>
            {greeting || 'Hola'}, Doctor 👋
          </span>
        </h1>

        <p className='text-slate-500 dark:text-slate-400 mt-2 font-medium'>
          Resumen del sistema clínico ·{' '}
          {new Date().toLocaleDateString('es-MX', {
            day: 'numeric',
            month: 'long',
          })}
        </p>
      </div>

      {/* STATS */}
      <div className='grid grid-cols-1 lg:grid-cols-4 gap-4 w-full h-full'>
        <StatCard
          icon={<Users size={24} />}
          label='Pacientes'
          value={stats.totalPatients}
          color='bg-blue-600'
          href='/dashboard/patients'
        />

        <StatCard
          icon={<Calendar size={24} />}
          label='Citas hoy'
          value={stats.todayAppointments}
          color='bg-purple-600'
          href='/dashboard/calendar'
        />

        <StatCard
          icon={<DollarSign size={24} />}
          label='Ingresos'
          value={`$${stats.totalRevenue}`}
          color='bg-emerald-500'
          href='/dashboard/treatments'
        />

        <StatCard
          icon={<Package size={24} />}
          label='Stock'
          value={stats.lowStockCount}
          color='bg-rose-500'
          href='/dashboard/inventory'
        />
      </div>

      {/* GRID */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
        {/* EXPEDIENTE */}
        <div className='lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 rounded-[2rem] shadow-sm relative overflow-hidden'>
          <h2 className='text-3xl font-black italic mb-4 text-slate-800 dark:text-white'>
            EXPEDIENTE CLÍNICO
          </h2>

          <p className='text-slate-500 dark:text-slate-400 mb-6 max-w-md'>
            Accede a la base de datos completa de tus pacientes y sus
            historiales médicos actualizados.
          </p>

          <Link
            href='/dashboard/patients'
            className='inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-200 dark:shadow-none'
          >
            Explorar <ArrowRight size={18} />
          </Link>

          <div className='absolute -right-10 -bottom-10 opacity-5 dark:opacity-10'>
            <Users size={200} />
          </div>
        </div>

        {/* ESTADO SISTEMA */}
        <div className='lg:col-span-4 backdrop-blur-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2rem] shadow-sm transition-all duration-300 hover:shadow-lg hover:border-blue-500'>
          <p className='text-xs uppercase text-slate-400 font-bold mb-6 tracking-widest'>
            Estado del sistema
          </p>

          <div className='flex items-center gap-4 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700'>
            <div className='w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]' />
            <p className='font-bold text-slate-700 dark:text-slate-200'>
              Sincronización activa
            </p>
          </div>

          <p className='text-sm text-slate-500 mt-4 leading-relaxed'>
            Los datos se están respaldando en la nube en tiempo real.
          </p>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, color, href }: any) {
  return (
    <Link href={href} className='block'>
      <div className='group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] cursor-pointer hover:border-blue-500 transition-all duration-300 hover:shadow-lg active:scale-[0.98]'>
        <div
          className={`w-14 h-14 ${color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:rotate-6 transition-transform`}
        >
          {icon}
        </div>

        <p className='text-xs uppercase text-slate-400 font-bold tracking-wider mb-1'>
          {label}
        </p>

        <div className='flex justify-between items-center'>
          <h3 className='text-3xl font-black text-slate-800 dark:text-white'>
            {value}
          </h3>

          <div className='bg-slate-50 dark:bg-slate-800 p-2 rounded-lg group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-colors'>
            <ChevronRight className='text-slate-400 group-hover:text-blue-500' />
          </div>
        </div>
      </div>
    </Link>
  )
}
