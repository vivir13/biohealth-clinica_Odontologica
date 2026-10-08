'use client'

import { Sidebar } from '@/components/layout/Sidebar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex min-h-screen w-full overflow-hidden'>
      <Sidebar />

      <main className='flex-1 min-h-screen overflow-x-hidden overflow-y-auto'>
        
          {children}
      
      </main>
    </div>
  )
}