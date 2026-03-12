'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogIn, Mail, Lock } from 'lucide-react'

export default function LoginForm() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    const users = [
      {
        email: 'doctor@biohealth.com',
        password: '1234',
        role: 'doctor',
        name: 'Dr. García',
      },
      {
        email: 'recepcion@biohealth.com',
        password: '1234',
        role: 'recepcion',
        name: 'Recepción',
      },
    ]

    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      setError('Correo o contraseña incorrectos')
      return
    }

    localStorage.setItem('biohealth_user', JSON.stringify(user))
    document.cookie = `biohealth_user=${user.email}; path=/`

    router.push('/dashboard')
  }

  return (
    <form
      onSubmit={handleLogin}
      className='bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-xl w-full max-w-md space-y-6 border border-slate-200 dark:border-slate-800'
    >
      {/* HEADER */}
      <div>
        <h1 className='text-3xl font-black text-slate-800 dark:text-white uppercase italic'>
          BioHealth
        </h1>
        <p className='text-sm text-slate-400'>Acceso al sistema clínico</p>
      </div>

      {/* ERROR */}
      {error && (
        <div className='bg-rose-50 text-rose-600 px-4 py-3 rounded-xl text-sm font-semibold'>
          {error}
        </div>
      )}

      {/* EMAIL */}
      <div className='relative'>
        <Mail className='absolute left-3 top-3.5 text-slate-400' size={18} />
        <input
          type='email'
          placeholder='Correo'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='w-full border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500'
          required
        />
      </div>

      {/* PASSWORD */}
      <div className='relative'>
        <Lock className='absolute left-3 top-3.5 text-slate-400' size={18} />
        <input
          type='password'
          placeholder='Contraseña'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='w-full border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500'
          required
        />
      </div>

      {/* BUTTON */}
      <button
        type='submit'
        className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all'
      >
        <LogIn size={18} />
        Iniciar sesión
      </button>

      {/* DEMO USERS */}
      <div className='text-xs text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800'>
        <p className='font-semibold'>Usuarios de prueba:</p>
        <p>doctor@biohealth.com / 1234</p>
        <p>recepcion@biohealth.com / 1234</p>
      </div>
    </form>
  )
}
