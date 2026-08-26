import { Boton } from '@/components/ui/Boton'
import { Etiqueta } from '@/components/ui/Etiqueta'
import { formatearPrecio, formatearFechaCorta } from '@/lib/formato'
import { cn } from '@/lib/cn'
import type { Producto } from '@/domain/menu/producto'

interface LineaDeCartaProps {
  producto: Producto
  onEditar: (producto: Producto) => void
  onEliminar: (producto: Producto) => void
}

/**
 * Una línea de la carta, maquetada como en un menú impreso: nombre a la
 * izquierda, precio a la derecha y una guía de puntos uniéndolos.
 */
export function LineaDeCarta({ producto, onEditar, onEliminar }: LineaDeCartaProps) {
  return (
    <li
      className={cn(
        'group border-b border-cafe-claro/20 py-5 last:border-b-0',
        !producto.disponible && 'opacity-60',
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-display text-xl leading-snug text-espresso">{producto.nombre}</h3>
        {!producto.disponible ? <Etiqueta tono="alerta">Agotado</Etiqueta> : null}
        <span
          aria-hidden
          className="mx-1 hidden h-px min-w-8 flex-1 border-b border-dotted border-cafe-claro/50 sm:block"
        />
        <span className="ml-auto font-mono text-base text-cafe sm:ml-0">
          {formatearPrecio(producto.precio)}
        </span>
      </div>

      {producto.descripcion ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cafe-claro">
          {producto.descripcion}
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cafe-claro/70">
          {producto.origen ? `${producto.origen} · ` : ''}
          Act. {formatearFechaCorta(producto.actualizadoEn)}
        </p>

        <div className="flex gap-2">
          <Boton
            tamano="sm"
            variante="contorno"
            onClick={() => onEditar(producto)}
            aria-label={`Modificar ${producto.nombre}`}
          >
            Modificar
          </Boton>
          <Boton
            tamano="sm"
            variante="peligro"
            onClick={() => onEliminar(producto)}
            aria-label={`Dar de baja ${producto.nombre}`}
          >
            Baja
          </Boton>
        </div>
      </div>
    </li>
  )
}
