import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Inicio } from '@/pages/Inicio'
import { NoEncontrada } from '@/pages/NoEncontrada'
import { PaginaMenu } from '@/features/menu/PaginaMenu'
import { PaginaBiblioteca } from '@/features/biblioteca/PaginaBiblioteca'
import { PaginaEventos } from '@/features/eventos/PaginaEventos'

/** Mapa de rutas de la aplicación. Las rutas de gestión reflejan `AREAS`. */
export const rutas = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NoEncontrada />,
    children: [
      { index: true, element: <Inicio /> },
      { path: 'menu', element: <PaginaMenu /> },
      { path: 'biblioteca', element: <PaginaBiblioteca /> },
      { path: 'eventos', element: <PaginaEventos /> },
      { path: '*', element: <NoEncontrada /> },
    ],
  },
])
