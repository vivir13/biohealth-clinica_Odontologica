'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evita errores de hidratación: el componente solo se renderiza en el cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className='w-full h-10 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse' />
    )
  }

  const isDark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`
        w-full flex items-center justify-between px-4 py-3 rounded-xl 
        transition-all duration-500 group relative overflow-hidden
        ${
          isDark
            ? 'bg-slate-800 text-yellow-400 border border-slate-700'
            : 'bg-slate-100 text-slate-600 border border-slate-200'
        }
      `}
      aria-label='Cambiar tema'
    >
      <div className='flex items-center gap-3 z-10'>
        {isDark ? (
          <Moon
            size={18}
            className='transition-transform group-hover:rotate-12'
          />
        ) : (
          <Sun
            size={18}
            className='transition-transform group-hover:rotate-45'
          />
        )}
        <span className='text-[10px] font-black uppercase tracking-widest'>
          {isDark ? 'Modo Oscuro' : 'Modo Claro'}
        </span>
      </div>

      {/* Efecto visual de fondo al pasar el mouse */}
      <div
        className={`
        absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity
        ${isDark ? 'bg-yellow-400' : 'bg-blue-600'}
      `}
      />

      <div className='text-[8px] font-bold opacity-50 uppercase tracking-tighter z-10'>
        Shift + T
      </div>
    </button>
  )
}
