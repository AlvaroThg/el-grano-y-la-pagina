import type { ReactNode } from 'react'

interface EncabezadoSeccionProps {
  eyebrow: string
  titulo: string
  descripcion?: string
  acciones?: ReactNode
}

export function EncabezadoSeccion({
  eyebrow,
  titulo,
  descripcion,
  acciones,
}: EncabezadoSeccionProps) {
  return (
    <header className="flex flex-col gap-5 border-b border-cafe-claro/25 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 text-4xl leading-tight text-espresso sm:text-5xl">{titulo}</h1>
        {descripcion ? (
          <p className="mt-3 text-[0.95rem] leading-relaxed text-cafe-claro">{descripcion}</p>
        ) : null}
      </div>
      {acciones ? <div className="flex shrink-0 gap-3">{acciones}</div> : null}
    </header>
  )
}
