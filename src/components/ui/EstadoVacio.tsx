import type { ReactNode } from 'react'

interface EstadoVacioProps {
  titulo: string
  mensaje: string
  accion?: ReactNode
}

/** Mensaje que ocupa el lugar de una tabla cuando no hay registros que mostrar. */
export function EstadoVacio({ titulo, mensaje, accion }: EstadoVacioProps) {
  return (
    <div className="flex flex-col items-center gap-3 border border-dashed border-cafe-claro/40 bg-crema/40 px-6 py-14 text-center">
      <span aria-hidden className="text-3xl opacity-60">
        ✦
      </span>
      <h3 className="text-xl text-espresso">{titulo}</h3>
      <p className="max-w-md text-sm text-cafe-claro">{mensaje}</p>
      {accion ? <div className="mt-2">{accion}</div> : null}
    </div>
  )
}
