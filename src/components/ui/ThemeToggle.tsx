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
      <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
    )
  }

  const isDark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`
        w-10 h-10 flex items-center justify-center rounded-xl 
        transition-all duration-300 group relative overflow-hidden shadow-sm
        ${
          isDark
            ? 'bg-[#0f172a] text-amber-400 border border-slate-800/60 hover:bg-slate-800/50'
            : 'bg-white text-indigo-600 border border-slate-200 hover:bg-slate-50'
        }
      `}
      aria-label="Cambiar tema"
      title={isDark ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
    >
      <div className="z-10 flex items-center justify-center">
        {/* 🌟 LÓGICA CORREGIDA: Si está oscuro, muestra el Sol para cambiar a claro */}
        {isDark ? (
          <Sun
            size={18}
            className="transition-transform duration-500 group-hover:rotate-45"
          />
        ) : (
          <Moon
            size={18}
            className="transition-transform duration-500 group-hover:-rotate-12"
          />
        )}
      </div>

      {/* Efecto visual de destello de fondo al pasar el mouse */}
      <div
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300
          ${isDark ? 'bg-amber-400' : 'bg-indigo-600'}
        `}
      />
    </button>
  )
}