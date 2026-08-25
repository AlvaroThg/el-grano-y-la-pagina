import { Boton } from '@/components/ui/Boton'
import { CampoArea, CampoInterruptor, CampoSelect, CampoTexto } from '@/components/ui/Campo'
import { useFormulario } from '@/hooks/useFormulario'
import {
  CATEGORIAS_PRODUCTO,
  productoVacio,
  validarProducto,
} from '@/domain/menu/producto'
import type { BorradorProducto, CategoriaProducto } from '@/domain/menu/producto'

interface FormularioProductoProps {
  /** Valores de partida al modificar; ausente cuando se trata de un alta. */
  inicial?: BorradorProducto
  onGuardar: (borrador: BorradorProducto) => void
  onCancelar: () => void
}

/**
 * Formulario compartido por el alta y la modificación de una línea de la carta.
 * La validación vive en el dominio; aquí solo se dibuja y se reportan errores.
 */
export function FormularioProducto({ inicial, onGuardar, onCancelar }: FormularioProductoProps) {
  const { valores, errores, cambiar, enviar } = useFormulario<BorradorProducto>({
    inicial: inicial ?? productoVacio(),
    validar: validarProducto,
    alGuardar: onGuardar,
  })

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      <CampoTexto
        etiqueta="Nombre"
        value={valores.nombre}
        error={errores.nombre}
        placeholder="Yungas Reserva"
        autoFocus
        onChange={(evento) => cambiar('nombre', evento.target.value)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <CampoSelect
          etiqueta="Categoría"
          opciones={CATEGORIAS_PRODUCTO}
          value={valores.categoria}
          onChange={(evento) => cambiar('categoria', evento.target.value as CategoriaProducto)}
        />
        <CampoTexto
          etiqueta="Precio (Bs)"
          type="number"
          min={0}
          step={0.5}
          value={Number.isNaN(valores.precio) ? '' : valores.precio}
          error={errores.precio}
          onChange={(evento) => cambiar('precio', evento.target.valueAsNumber)}
        />
      </div>

      <CampoTexto
        etiqueta="Origen"
        value={valores.origen}
        error={errores.origen}
        ayuda="Finca, región o «mezcla de la casa»."
        placeholder="Caranavi, Bolivia"
        onChange={(evento) => cambiar('origen', evento.target.value)}
      />

      <CampoArea
        etiqueta="Descripción"
        value={valores.descripcion}
        error={errores.descripcion}
        ayuda={`${valores.descripcion.trim().length} / 220 caracteres`}
        placeholder="Tostado medio, notas de cacao y naranja tardía."
        onChange={(evento) => cambiar('descripcion', evento.target.value)}
      />

      <CampoInterruptor
        etiqueta="Disponible en carta"
        descripcion="Si se desmarca, la línea sigue registrada pero aparece como agotada."
        checked={valores.disponible}
        onChange={(valor) => cambiar('disponible', valor)}
      />

      <div className="flex justify-end gap-3 border-t border-cafe-claro/25 pt-5">
        <Boton type="button" variante="contorno" onClick={onCancelar}>
          Cancelar
        </Boton>
        <Boton type="submit">{inicial ? 'Guardar cambios' : 'Dar de alta'}</Boton>
      </div>
    </form>
  )
}
