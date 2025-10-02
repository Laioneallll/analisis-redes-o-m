import './globals.css'

export const metadata = {
  title: 'Análisis Redes O&M La Romana',
  description: 'Sistema profesional de análisis de conectividad inalámbrica',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}