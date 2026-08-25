import { Boton } from '@/components/ui/Boton'
import { Etiqueta } from '@/components/ui/Etiqueta'
import { movimientoSugerido } from '@/domain/biblioteca/libro'
import type { EstadoLibro, Libro } from '@/domain/biblioteca/libro'

/** Color de la etiqueta según dónde está el ejemplar ahora mismo. */
const TONO_POR_ESTADO: Record<EstadoLibro, 'exito' | 'neutro' | 'alerta'> = {
  Disponible: 'exito',
  Prestado: 'neutro',
  'En restauración': 'alerta',
}

interface FilaLibroProps {
  libro: Libro
  onEditar: (libro: Libro) => void
  onEliminar: (libro: Libro) => void
  onMover: (libro: Libro, siguiente: EstadoLibro) => void
}

export function FilaLibro({ libro, onEditar, onEliminar, onMover }: FilaLibroProps) {
  const movimiento = movimientoSugerido(libro.estado)

  return (
    <tr className="border-b border-cafe-claro/20 align-top transition-colors last:border-b-0 hover:bg-pergamino/30">
      <td className="px-4 py-4">
        <p className="font-display text-lg leading-snug text-espresso">{libro.titulo}</p>
        <p className="mt-0.5 text-sm text-cafe-claro">{libro.autor}</p>
        {libro.notas ? (
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-cafe-claro/75 italic">
            {libro.notas}
          </p>
        ) : null}
      </td>

      <td className="px-4 py-4 text-sm text-cafe">{libro.genero}</td>

      <td className="px-4 py-4 font-mono text-sm text-cafe">{libro.anio}</td>

      <td className="px-4 py-4">
        <span className="border border-cafe-claro/35 px-2 py-0.5 font-mono text-xs text-cafe">
          {libro.estante}
        </span>
      </td>

      <td className="px-4 py-4">
        <Etiqueta tono={TONO_POR_ESTADO[libro.estado]}>{libro.estado}</Etiqueta>
      </td>

      <td className="px-4 py-4">
        <div className="flex justify-end gap-2">
          <Boton
            tamano="sm"
            variante="fantasma"
            onClick={() => onMover(libro, movimiento.siguiente)}
            aria-label={`${movimiento.etiqueta}: ${libro.titulo}`}
          >
            {movimiento.etiqueta}
          </Boton>
          <Boton
            tamano="sm"
            variante="contorno"
            onClick={() => onEditar(libro)}
            aria-label={`Modificar ${libro.titulo}`}
          >
            Modificar
          </Boton>
          <Boton
            tamano="sm"
            variante="peligro"
            onClick={() => onEliminar(libro)}
            aria-label={`Dar de baja ${libro.titulo}`}
          >
            Baja
          </Boton>
        </div>
      </td>
    </tr>
  )
}
