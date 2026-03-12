'use client'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute='class' // <-- REVISA QUE ESTO DIGA "class"
      defaultTheme='light' // Prueba forzando "light" para ver si cambia
      enableSystem={false}
    >
      {children}
    </NextThemesProvider>
  )
}
