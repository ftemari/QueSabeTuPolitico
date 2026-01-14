import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '¿Qué Sabe Tu Político?',
  description: 'Conoce la formación académica y conocimiento de los políticos argentinos',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
