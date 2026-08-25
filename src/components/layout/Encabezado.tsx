import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AREAS } from '@/config/areas'
import { cn } from '@/lib/cn'

const enlaceBase =
  'font-mono text-xs uppercase tracking-[0.18em] transition-colors border-b-2 pb-0.5'

export function Encabezado() {
  const [abierto, setAbierto] = useState(false)

  const enlaces = [{ ruta: '/', nombre: 'Inicio' }, ...AREAS.map((a) => ({ ruta: a.ruta, nombre: a.nombre }))]

  return (
    <header className="sticky top-0 z-40 border-b border-cafe-claro/25 bg-papel/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setAbierto(false)}>
          <span
            aria-hidden
            className="grid size-10 place-items-center border border-laton/60 text-lg transition-colors group-hover:bg-laton/12"
          >
            ☕
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-bold tracking-tight text-espresso">
              El Grano y la Página
            </span>
            <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.3em] text-cafe-claro">
              Cafetería · desde 1948
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.ruta}
              to={enlace.ruta}
              end={enlace.ruta === '/'}
              className={({ isActive }) =>
                cn(
                  enlaceBase,
                  isActive
                    ? 'border-laton text-espresso'
                    : 'border-transparent text-cafe-claro hover:text-espresso',
                )
              }
            >
              {enlace.nombre}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="border border-cafe-claro/40 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] md:hidden"
          aria-expanded={abierto}
          aria-label="Abrir menú de navegación"
          onClick={() => setAbierto((previo) => !previo)}
        >
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
      </div>

      {abierto ? (
        <nav
          className="border-t border-cafe-claro/25 bg-crema px-5 py-3 md:hidden"
          aria-label="Navegación móvil"
        >
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.ruta}
              to={enlace.ruta}
              end={enlace.ruta === '/'}
              onClick={() => setAbierto(false)}
              className={({ isActive }) =>
                cn(
                  'block border-b border-cafe-claro/15 py-3 font-mono text-xs uppercase tracking-[0.18em] last:border-b-0',
                  isActive ? 'text-espresso' : 'text-cafe-claro',
                )
              }
            >
              {enlace.nombre}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
