import { RouterProvider } from 'react-router-dom'
import { rutas } from '@/app/rutas'

export function App() {
  return <RouterProvider router={rutas} />
}
