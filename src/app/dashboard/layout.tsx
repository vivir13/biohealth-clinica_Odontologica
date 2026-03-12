'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem('biohealth_user')

    if (!user) {
      router.push('/login')
    }
  }, [])

  return <div>{children}</div>
}
