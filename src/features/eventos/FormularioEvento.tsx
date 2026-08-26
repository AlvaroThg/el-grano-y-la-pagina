import { Boton } from '@/components/ui/Boton'
import { CampoArea, CampoSelect, CampoTexto } from '@/components/ui/Campo'
import { useFormulario } from '@/hooks/useFormulario'
import { eventoVacio, lugaresDisponibles, TIPOS_EVENTO, validarEvento } from '@/domain/eventos/evento'
import type { BorradorEvento, TipoEvento } from '@/domain/eventos/evento'

interface FormularioEventoProps {
  /** Valores de partida al modificar; ausente cuando se trata de un alta. */
  inicial?: BorradorEvento
  onGuardar: (borrador: BorradorEvento) => void
  onCancelar: () => void
}

/** Formulario compartido por el alta y la modificación de un encuentro. */
export function FormularioEvento({ inicial, onGuardar, onCancelar }: FormularioEventoProps) {
  const { valores, errores, cambiar, enviar } = useFormulario<BorradorEvento>({
    inicial: inicial ?? eventoVacio(),
    validar: validarEvento,
    alGuardar: onGuardar,
  })

  const libres = lugaresDisponibles(valores)

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      <CampoTexto
        etiqueta="Título"
        value={valores.titulo}
        error={errores.titulo}
        placeholder="Círculo de lectura: realismo mágico"
        autoFocus
        onChange={(evento) => cambiar('titulo', evento.target.value)}
      />

      <CampoSelect
        etiqueta="Tipo de encuentro"
        opciones={TIPOS_EVENTO}
        value={valores.tipo}
        onChange={(evento) => cambiar('tipo', evento.target.value as TipoEvento)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <CampoTexto
          etiqueta="Fecha"
          type="date"
          value={valores.fecha}
          error={errores.fecha}
          onChange={(evento) => cambiar('fecha', evento.target.value)}
        />
        <CampoTexto
          etiqueta="Hora"
          type="time"
          value={valores.hora}
          error={errores.hora}
          onChange={(evento) => cambiar('hora', evento.target.value)}
        />
      </div>

      <CampoTexto
        etiqueta="Facilitador"
        value={valores.facilitador}
        error={errores.facilitador}
        ayuda="Quién conduce la sesión."
        placeholder="Renata Salinas"
        onChange={(evento) => cambiar('facilitador', evento.target.value)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <CampoTexto
          etiqueta="Cupo"
          type="number"
          min={0}
          step={1}
          value={Number.isNaN(valores.cupo) ? '' : valores.cupo}
          error={errores.cupo}
          onChange={(evento) => cambiar('cupo', evento.target.valueAsNumber)}
        />
        <CampoTexto
          etiqueta="Inscritos"
          type="number"
          min={0}
          step={1}
          value={Number.isNaN(valores.inscritos) ? '' : valores.inscritos}
          error={errores.inscritos}
          ayuda={
            errores.inscritos
              ? undefined
              : libres === 0
                ? 'Sin lugares libres.'
                : `${libres} ${libres === 1 ? 'lugar libre' : 'lugares libres'}.`
          }
          onChange={(evento) => cambiar('inscritos', evento.target.valueAsNumber)}
        />
      </div>

      <CampoArea
        etiqueta="Descripción"
        value={valores.descripcion}
        error={errores.descripcion}
        ayuda={`${valores.descripcion.trim().length} / 280 caracteres · qué traer, de qué se hablará…`}
        placeholder="Segunda sesión sobre Macondo. Traer el ejemplar propio o pedirlo en barra."
        onChange={(evento) => cambiar('descripcion', evento.target.value)}
      />

      <div className="flex justify-end gap-3 border-t border-cafe-claro/25 pt-5">
        <Boton type="button" variante="contorno" onClick={onCancelar}>
          Cancelar
        </Boton>
        <Boton type="submit">{inicial ? 'Guardar cambios' : 'Agendar encuentro'}</Boton>
      </div>
    </form>
  )
}
