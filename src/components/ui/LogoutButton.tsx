'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

export default function LogoutButton() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('biohealth_user')

    document.cookie =
      'biohealth_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00'

    router.push('/login')
  }

  return (
    <button
      onClick={handleLogout}
      className='flex items-center justify-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 w-full rounded-xl transition-all font-black text-[10px] uppercase tracking-widest'
    >
      <LogOut size={16} />
      Cerrar Sesión
    </button>
  )
}
