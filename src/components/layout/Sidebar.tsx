'use client'

import React, { useState, useEffect  } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Calendar,
  Settings,
  Activity,
  Package,
  Menu,
  X,
  LogOut,
} from 'lucide-react'
import ThemeToggle from '@/components/ui/ThemeToggle'
import LogoutButton from '@/components/ui/LogoutButton'
import { rolePermissions } from '@/lib/permissions'

const allMenuItems = [
  {
    icon: LayoutDashboard,
    label: 'Panel General',
    href: '/dashboard',
    permission: 'dashboard',
  },

  {
    icon: Users,
    label: 'Pacientes',
    href: '/dashboard/patients',
    permission: 'patients',
  },

  {
    icon: Calendar,
    label: 'Agenda',
    href: '/dashboard/calendar',
    permission: 'calendar',
  },

  {
    icon: Activity,
    label: 'Tratamientos',
    href: '/dashboard/treatments',
    permission: 'treatments',
  },

  {
    icon: Package,
    label: 'Inventario',
    href: '/dashboard/inventory',
    permission: 'inventory',
  },

  {
    icon: Settings,
    label: 'Configuración',
    href: '/dashboard/settings',
    permission: 'settings',
  },
]

export const Sidebar = () => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
   const [userRole, setUserRole] =
  useState<'admin' | 'doctor' | 'recepcion'>(
    'recepcion'
  )

  useEffect(() => {
  const saved = localStorage.getItem(
    'biohealth_user'
  )

  if (saved) {
    const user = JSON.parse(saved)

    console.log('ROL DETECTADO =>', user.role)

    setUserRole(user.role)
  }
}, [])

  const menuItems = allMenuItems.filter((item) =>
    rolePermissions[userRole]?.includes(item.permission)
  )


  return (
    <>
      {/* BOTÓN HAMBURGUESA (MÓVIL) */}
      <button
        onClick={() => setOpen(true)}
        className='fixed top-4 left-4 z-50 lg:hidden bg-white dark:bg-slate-900 p-2 rounded-xl shadow'
      >
        <Menu size={20} />
      </button>

      {/* OVERLAY (MÓVIL) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className='fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden'
        />
      )}

      <aside
        className={`
          fixed lg:relative
          z-50
          w-64
          min-h-screen
          flex flex-col
          bg-white dark:bg-slate-950
          border-r border-slate-200 dark:border-slate-800
          transform transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* LOGO */}
        <div className='p-6 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30'>
              <Activity className='text-white w-6 h-6' />
            </div>
            <span className='text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight'>
              BioHealth
            </span>
          </div>

          <button onClick={() => setOpen(false)} className='lg:hidden'>
            <X size={18} />
          </button>
        </div>

        {/* MENÚ */}
        <nav className='flex-1 px-4 space-y-2'>
          {menuItems.map((item) => {
            const active = pathname === item.href

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-blue-600'
                }`}
              >
                <item.icon size={18} />
                <span className='text-xs font-bold uppercase tracking-wider'>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* FOOTER */}
        <div className='p-4 border-t border-slate-100 dark:border-slate-900 space-y-4'>
          <div className='bg-slate-50 dark:bg-slate-900/50 p-2 rounded-2xl'>
            <ThemeToggle />
          </div>

          <LogoutButton />
        </div>
      </aside>
    </>
  )
}
