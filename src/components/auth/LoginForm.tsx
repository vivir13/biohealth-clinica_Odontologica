'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { LogIn, Mail, Lock, Eye, EyeOff, Activity, ShieldCheck, UserCheck } from 'lucide-react'

export default function LoginForm() {
  const router = useRouter()

  // Estados de carga y autenticación
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingMessage, setLoadingMessage] = useState('Verificando credenciales...')

  // Simulación de Login con pantalla de carga secuencial
  const handleLoginProcess = async (targetEmail: string, targetPass: string) => {
    setError('')
    
    const users = [
      { email: 'doctor@biohealth.com', password: '1234', role: 'doctor', name: 'Dr. García' },
      { email: 'recepcion@biohealth.com', password: '1234', role: 'recepcion', name: 'Recepción' },
      { email: 'admin@biohealth.com', password: '1234', role: 'admin',name: 'Administrador'}
    ]

    const user = users.find((u) => u.email === targetEmail && u.password === targetPass)

    if (!user) {
      setError('Correo o contraseña incorrectos')
      return
    }

    // Inicia secuencia cinematográfica de carga SaaS
    setIsLoading(true)
    
    setTimeout(() => {
      setLoadingMessage(`Iniciando sesión como ${user.name}...`)
    }, 1000)

    setTimeout(() => {
      setLoadingMessage('Cargando historial clínico y agenda...')
    }, 2000)

    setTimeout(() => {
      localStorage.setItem('biohealth_user', JSON.stringify(user))
      document.cookie = `biohealth_user=${user.email}; path=/`
      router.push('/dashboard')
    }, 3200)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleLoginProcess(email, password)
  }

  // Helper para acceso rápido (Botones Doctor / Recepción)
  const handleQuickAccess = (role: 'doctor' | 'recepcion' | 'admin') => {
    const credentials = {
      doctor: { u: 'doctor@biohealth.com', p: '1234' },
      recepcion: { u: 'recepcion@biohealth.com', p: '1234' },
      admin: { u: 'admin@biohealth.com', p: '1234' }
    }
    setEmail(credentials[role].u)
    setPassword(credentials[role].p)
    handleLoginProcess(credentials[role].u, credentials[role].p)
  }

  return (
    <div className="w-screen min-h-screen flex bg-slate-50 dark:bg-[#070b19] overflow-hidden font-sans selection:bg-blue-500/20">
      
      {/* PANTALLA DE CARGA GLOBAL (PRE-DASHBOARD) */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-[#070b19]"
          >
            <div className="relative flex items-center justify-center mb-6">
              {/* Ondas expansivas de pulso médico */}
              <motion.div 
                animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute w-20 h-20 rounded-full bg-blue-500/20 dark:bg-blue-500/10"
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                className="w-16 h-16 rounded-full border-2 border-t-blue-600 border-r-transparent border-b-transparent border-l-transparent"
              />
              <Activity className="absolute text-blue-600 dark:text-blue-400 animate-pulse" size={24} />
            </div>
            
            <motion.p 
              key={loadingMessage}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-xs font-black uppercase italic tracking-widest text-slate-500 dark:text-slate-400 font-mono"
            >
              {loadingMessage}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LADO IZQUIERDO: BRANDING PREMIUM HERO */}
      <div className="relative hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-700 via-blue-900 to-slate-950 p-16 flex-col justify-between overflow-hidden">
        
        {/* Formas geométricas flotantes (Efecto Partícula SaaS) */}
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <motion.div 
            animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl"
          />
          <motion.div 
            animate={{ y: [0, 45, 0], x: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"
          />
          {/* Rejilla técnica sutil */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
        </div>

        {/* Top: Indicador Sistema Activo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[10px] uppercase font-black tracking-widest text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Core Engine Active v2.6
          </div>
        </div>

        {/* Centro: Logo SVG y Mensaje */}
        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="flex items-center gap-3">
            {/* LOGO SVG MÉDICO EXCLUSIVO BIOHEALTH */}
            <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" className="hidden" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3" className="opacity-20" />
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M9 12l2 2 4-4M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" 
              />
            </svg>
            <span className="text-4xl font-black text-white uppercase italic tracking-tight">BioHealth<span className="text-cyan-400 font-light">.pro</span></span>
          </div>
          <h2 className="text-5xl font-black text-white tracking-tight leading-none uppercase italic">
            La evolución en gestión clínica.
          </h2>
          <p className="text-slate-300 text-sm font-medium leading-relaxed">
            Optimiza flujos de trabajo, administra expedientes radiológicos avanzados y coordina agendas médicas con el motor predictivo de alto rendimiento.
          </p>
        </div>

        {/* Bottom: Copyright */}
        <div className="relative z-10 text-xs text-slate-500 font-medium font-mono">
          © 2026 BioHealth Core Inc. All rights reserved.
        </div>
      </div>

      {/* LADO DERECHO: INTERFAZ DE LOGIN INTERACTIVA */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-16 relative">
        
        {/* Indicador de sistema activo superior para mobile */}
        <div className="absolute top-6 right-6 lg:hidden">
          <span className="flex items-center gap-1.5 text-[9px] uppercase font-black text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
          </span>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md space-y-8"
        >
          {/* Header móvil/básico */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 lg:hidden mb-4">
              <Activity className="text-blue-600" size={28} />
              <span className="text-2xl font-black uppercase italic tracking-tight dark:text-white">BioHealth</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
              Ingresar al Portal
            </h1>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Introduce tus credenciales corporativas corporativas
            </p>
          </div>

          {/* ACCESOS RÁPIDOS SMART (ONE-CLICK LOGIN) */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleQuickAccess('doctor')}
              className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-[#0f172a]/80 border border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500 dark:hover:border-blue-500/40 p-3 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all active:scale-95 group"
            >
              <ShieldCheck size={14} className="text-blue-500 group-hover:animate-pulse" />
               Doctor
            </button>
            <button
              type="button"
              onClick={() => handleQuickAccess('recepcion')}
              className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-[#0f172a]/80 border border-slate-200/60 dark:border-slate-800/60 hover:border-purple-500 dark:hover:border-purple-500/40 p-3 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all active:scale-95 group"
            >
              <UserCheck size={14} className="text-purple-500 group-hover:animate-pulse" />
               Recepción
            </button>
        
          <button
              type="button"
              onClick={() => handleQuickAccess('admin')}
              className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-[#0f172a]/80 border border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500 dark:hover:border-blue-500/40 p-3 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all active:scale-95 group"
            >
              <ShieldCheck size={14} className="text-blue-500 group-hover:animate-pulse" />
               admin
            </button>

          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800/60"></div>
            <span className="flex-shrink mx-4 text-[10px] font-black uppercase text-slate-400 dark:text-slate-600 tracking-widest">O usa tu cuenta</span>
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800/60"></div>
          </div>

          {/* FORMULARIO ESTÁNDAR */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 px-4 py-3 rounded-xl text-xs font-bold tracking-wide"
              >
                ⚠️ {error}
              </motion.div>
            )}

            <div className="space-y-4">
              {/* INPUT EMAIL */}
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                <input
                  type="email"
                  placeholder="Correo corporativo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-800/60 rounded-2xl pl-12 pr-4 py-3.5 bg-white dark:bg-[#0f172a]/40 text-slate-800 dark:text-slate-100 text-sm outline-none transition-all focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-[#0f172a] focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium"
                  required
                />
              </div>

              {/* INPUT PASSWORD (+ TOGGLE VISIBILIDAD) */}
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Contraseña de seguridad"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-800/60 rounded-2xl pl-12 pr-12 py-3.5 bg-white dark:bg-[#0f172a]/40 text-slate-800 dark:text-slate-100 text-sm outline-none transition-all focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-[#0f172a] focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* BOTÓN SUBMIT */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-2xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-600/10 hover:shadow-blue-600/20 active:scale-[0.99] transition-all duration-200"
            >
              <LogIn size={14} />
              Autenticar cuenta
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}