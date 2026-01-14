import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tecnolite - Iluminación Inteligente',
  description: 'Tecnolite - Soluciones de iluminación para tu hogar y jardín',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  )
}
