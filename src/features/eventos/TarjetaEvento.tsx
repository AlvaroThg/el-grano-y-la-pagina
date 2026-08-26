import { Boton } from '@/components/ui/Boton'
import { Etiqueta } from '@/components/ui/Etiqueta'
import {
  hayLugar,
  lugaresDisponibles,
  nivelDeCupo,
  ocupacion,
  yaOcurrio,
} from '@/domain/eventos/evento'
import type { Evento, NivelDeCupo } from '@/domain/eventos/evento'
import { cn } from '@/lib/cn'
import { partesDeFecha } from '@/lib/formato'

const TONO_POR_NIVEL: Record<NivelDeCupo, 'exito' | 'neutro' | 'alerta'> = {
  libre: 'exito',
  ultimos: 'neutro',
  completo: 'alerta',
}

const COLOR_BARRA: Record<NivelDeCupo, string> = {
  libre: 'bg-salvia',
  ultimos: 'bg-laton',
  completo: 'bg-burdeos',
}

interface TarjetaEventoProps {
  evento: Evento
  onEditar: (evento: Evento) => void
  onEliminar: (evento: Evento) => void
  onInscribir: (evento: Evento) => void
  onLiberar: (evento: Evento) => void
}

/** Un encuentro de la agenda: taco de calendario, datos, ocupación y acciones. */
export function TarjetaEvento({
  evento,
  onEditar,
  onEliminar,
  onInscribir,
  onLiberar,
}: TarjetaEventoProps) {
  const { dia, mes, diaSemana } = partesDeFecha(evento.fecha)
  const nivel = nivelDeCupo(evento)
  const libres = lugaresDisponibles(evento)
  const pasado = yaOcurrio(evento)

  return (
    <article
      className={cn(
        'flex flex-col gap-5 border border-cafe-claro/30 bg-crema/60 p-6 sm:flex-row',
        pasado && 'opacity-60',
      )}
    >
      {/* Taco de calendario */}
      <div className="flex shrink-0 flex-row items-center gap-3 sm:w-20 sm:flex-col sm:gap-0">
        <div className="w-20 border border-laton/50 bg-papel text-center">
          <p className="border-b border-laton/40 bg-laton/12 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cafe">
            {mes}
          </p>
          <p className="py-1.5 font-display text-3xl leading-none text-espresso">{dia}</p>
        </div>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cafe-claro sm:mt-2 sm:text-center">
          {diaSemana}
          <span className="sm:block"> · {evento.hora}</span>
        </p>
      </div>

      {/* Cuerpo */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Etiqueta tono="apagado">{evento.tipo}</Etiqueta>
          <Etiqueta tono={TONO_POR_NIVEL[nivel]}>
            {nivel === 'completo'
              ? 'Completo'
              : nivel === 'ultimos'
                ? 'Últimos lugares'
                : `${libres} libres`}
          </Etiqueta>
          {pasado ? <Etiqueta tono="apagado">Ya ocurrió</Etiqueta> : null}
        </div>

        <h3 className="mt-2.5 font-display text-2xl leading-snug text-espresso">{evento.titulo}</h3>

        <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cafe-claro">
          Facilita: {evento.facilitador}
        </p>

        {evento.descripcion ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cafe-claro">
            {evento.descripcion}
          </p>
        ) : null}

        {/* Ocupación */}
        <div className="mt-5 max-w-sm">
          <div className="flex items-baseline justify-between font-mono text-[0.65rem] uppercase tracking-[0.14em] text-cafe-claro">
            <span>Ocupación</span>
            <span className="text-cafe">
              {evento.inscritos} / {evento.cupo}
            </span>
          </div>
          <div
            className="mt-1.5 h-1.5 w-full bg-cafe-claro/20"
            role="progressbar"
            aria-valuenow={evento.inscritos}
            aria-valuemin={0}
            aria-valuemax={evento.cupo}
            aria-label={`Inscritos en ${evento.titulo}`}
          >
            <div
              className={cn('h-full transition-all', COLOR_BARRA[nivel])}
              style={{ width: `${ocupacion(evento)}%` }}
            />
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-5 flex flex-wrap gap-2">
          <Boton
            tamano="sm"
            variante="fantasma"
            disabled={!hayLugar(evento)}
            onClick={() => onInscribir(evento)}
            aria-label={`Inscribir a alguien en ${evento.titulo}`}
          >
            + Inscribir
          </Boton>
          <Boton
            tamano="sm"
            variante="fantasma"
            disabled={evento.inscritos === 0}
            onClick={() => onLiberar(evento)}
            aria-label={`Liberar un lugar en ${evento.titulo}`}
          >
            − Liberar
          </Boton>
          <Boton
            tamano="sm"
            variante="contorno"
            onClick={() => onEditar(evento)}
            aria-label={`Modificar ${evento.titulo}`}
          >
            Modificar
          </Boton>
          <Boton
            tamano="sm"
            variante="peligro"
            onClick={() => onEliminar(evento)}
            aria-label={`Dar de baja ${evento.titulo}`}
          >
            Baja
          </Boton>
        </div>
      </div>
    </article>
  )
}
