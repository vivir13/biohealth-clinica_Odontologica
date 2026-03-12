import { Inter } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/Sidebar'
import { ThemeProvider } from '@/components/providers/ThemeProvider'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'BioHealth - Gestión Clínica',
  description: 'Sistema avanzado de gestión odontológica',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='es' suppressHydrationWarning>
      <head>
        <link rel='icon' href='/favicon.ico' sizes='any' />
      </head>

      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <div className='flex min-h-screen w-full overflow-hidden'>
            {/* SIDEBAR */}
            <Sidebar />

            {/* CONTENIDO PRINCIPAL */}
            <main className='flex-1 min-h-screen overflow-x-hidden overflow-y-auto'>
              <div className='w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6'>
                {children}
              </div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
