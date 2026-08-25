import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Encabezado } from '@/components/layout/Encabezado'
import { PieDePagina } from '@/components/layout/PieDePagina'

/** Marco compartido por todas las rutas: cabecera, contenido y pie. */
export function Layout() {
  const { pathname } = useLocation()

  // Al navegar entre secciones el usuario espera empezar arriba.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado />
      <main className="flex-1">
        <Outlet />
      </main>
      <PieDePagina />
    </div>
  )
}
