'use client'
import React, { useEffect, useState } from 'react'

export default function DashboardHeader() {
  const [greeting, setGreeting] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()

    if (hour < 12) setGreeting('Buenos días')
    else if (hour < 19) setGreeting('Buenas tardes')
    else setGreeting('Buenas noches')

    const today = new Date().toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })

    setDate(today)
  }, [])

  return (
    <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-6'>
      <div className='space-y-1'>
        <h1 className='text-2xl md:text-3xl font-semibold text-slate-900 dark:text-white'>
          {greeting}, Doctor 👋
        </h1>

        <p className='text-slate-500 dark:text-slate-400 text-sm capitalize'>
          {date} · Resumen del sistema clínico
        </p>
      </div>

      <div className='flex items-center gap-4'>
        <div className='hidden md:flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 px-3 py-1.5 rounded-full text-xs font-medium'>
          <span className='w-2 h-2 bg-emerald-500 rounded-full animate-pulse'></span>
          Sistema activo
        </div>

        <div className='flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl shadow-sm'>
          <div className='w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold'>
            DG
          </div>

          <div className='hidden sm:block'>
            <p className='text-sm font-semibold text-slate-900 dark:text-white'>
              Dr. García
            </p>
            <p className='text-xs text-slate-500'>Odontólogo</p>
          </div>
        </div>
      </div>
    </div>
  )
}
