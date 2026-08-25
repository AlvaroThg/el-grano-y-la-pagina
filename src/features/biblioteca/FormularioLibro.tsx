import { Boton } from '@/components/ui/Boton'
import { CampoArea, CampoSelect, CampoTexto } from '@/components/ui/Campo'
import { useFormulario } from '@/hooks/useFormulario'
import { ESTADOS_LIBRO, GENEROS_LIBRO, libroVacio, validarLibro } from '@/domain/biblioteca/libro'
import type { BorradorLibro, EstadoLibro, GeneroLibro } from '@/domain/biblioteca/libro'

interface FormularioLibroProps {
  /** Valores de partida al modificar; ausente cuando se trata de un alta. */
  inicial?: BorradorLibro
  onGuardar: (borrador: BorradorLibro) => void
  onCancelar: () => void
}

/** Formulario compartido por el alta y la modificación de un ejemplar del acervo. */
export function FormularioLibro({ inicial, onGuardar, onCancelar }: FormularioLibroProps) {
  const { valores, errores, cambiar, enviar } = useFormulario<BorradorLibro>({
    inicial: inicial ?? libroVacio(),
    validar: validarLibro,
    alGuardar: onGuardar,
  })

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      <CampoTexto
        etiqueta="Título"
        value={valores.titulo}
        error={errores.titulo}
        placeholder="Cien años de soledad"
        autoFocus
        onChange={(evento) => cambiar('titulo', evento.target.value)}
      />

      <CampoTexto
        etiqueta="Autor"
        value={valores.autor}
        error={errores.autor}
        placeholder="Gabriel García Márquez"
        onChange={(evento) => cambiar('autor', evento.target.value)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <CampoSelect
          etiqueta="Género"
          opciones={GENEROS_LIBRO}
          value={valores.genero}
          onChange={(evento) => cambiar('genero', evento.target.value as GeneroLibro)}
        />
        <CampoTexto
          etiqueta="Año de edición"
          type="number"
          min={1400}
          max={new Date().getFullYear()}
          step={1}
          value={Number.isNaN(valores.anio) ? '' : valores.anio}
          error={errores.anio}
          onChange={(evento) => cambiar('anio', evento.target.valueAsNumber)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <CampoTexto
          etiqueta="Estante"
          value={valores.estante}
          error={errores.estante}
          ayuda="Código de ubicación en la sala, por ejemplo A-01."
          placeholder="A-01"
          onChange={(evento) => cambiar('estante', evento.target.value)}
        />
        <CampoSelect
          etiqueta="Estado"
          opciones={ESTADOS_LIBRO}
          value={valores.estado}
          onChange={(evento) => cambiar('estado', evento.target.value as EstadoLibro)}
        />
      </div>

      <CampoArea
        etiqueta="Notas"
        value={valores.notas}
        error={errores.notas}
        ayuda={`${valores.notas.trim().length} / 240 caracteres · procedencia, estado físico, quién lo donó…`}
        placeholder="Edición conmemorativa donada por la comunidad."
        onChange={(evento) => cambiar('notas', evento.target.value)}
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
