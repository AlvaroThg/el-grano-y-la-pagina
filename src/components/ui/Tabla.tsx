import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Envoltura de tabla al estilo de un libro de registro.
 * El desplazamiento horizontal vive aquí dentro para que la página nunca
 * se desborde en pantallas angostas.
 */
export function Tabla({ children, etiqueta }: { children: ReactNode; etiqueta: string }) {
  return (
    <div className="overflow-x-auto border border-cafe-claro/30 bg-crema/50">
      <table className="w-full min-w-3xl border-collapse text-left">
        <caption className="sr-only">{etiqueta}</caption>
        {children}
      </table>
    </div>
  )
}

export function Encabezados({ columnas }: { columnas: string[] }) {
  return (
    <thead>
      <tr className="border-b border-cafe-claro/35 bg-pergamino/50">
        {columnas.map((columna) => (
          <th
            key={columna}
            scope="col"
            className={cn(
              'px-4 py-3 font-mono text-[0.65rem] font-normal uppercase tracking-[0.16em] text-cafe-claro',
              columna === 'Acciones' && 'text-right',
            )}
          >
            {columna === 'Acciones' ? <span className="sr-only">{columna}</span> : columna}
          </th>
        ))}
      </tr>
    </thead>
  )
}
