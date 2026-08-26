import { hoyISO } from '@/domain/shared/fechas'
import type { Borrador, Entidad, ResultadoValidacion } from '@/domain/shared/types'
import {
  compactarErrores,
  enteroNoNegativo,
  fechaValida,
  longitudMaxima,
  longitudMinima,
  requerido,
} from '@/domain/shared/validacion'

export const TIPOS_EVENTO = [
  'Círculo de lectura',
  'Cata de café',
  'Taller',
  'Micrófono abierto',
  'Presentación de libro',
] as const

export type TipoEvento = (typeof TIPOS_EVENTO)[number]

/** Encuentro de la comunidad: lo que convierte la cafetería en un club. */
export interface Evento extends Entidad {
  titulo: string
  tipo: TipoEvento
  fecha: string
  hora: string
  facilitador: string
  cupo: number
  inscritos: number
  descripcion: string
}

export type BorradorEvento = Borrador<Evento>

export const eventoVacio = (): BorradorEvento => ({
  titulo: '',
  tipo: 'Círculo de lectura',
  fecha: hoyISO(),
  hora: '19:00',
  facilitador: '',
  cupo: 12,
  inscritos: 0,
  descripcion: '',
})

/** Plazas libres; nunca negativas aunque el cupo se reduzca tras inscribir gente. */
export const lugaresDisponibles = (evento: Pick<Evento, 'cupo' | 'inscritos'>): number =>
  Math.max(0, evento.cupo - evento.inscritos)

/** Porcentaje de ocupación, acotado entre 0 y 100 para poder dibujarlo. */
export const ocupacion = (evento: Pick<Evento, 'cupo' | 'inscritos'>): number =>
  evento.cupo <= 0 ? 100 : Math.min(100, Math.round((evento.inscritos / evento.cupo) * 100))

export type NivelDeCupo = 'libre' | 'ultimos' | 'completo'

/**
 * Qué tan lleno está un encuentro. Avisamos de «últimos lugares» a partir del
 * 75 % porque es cuando conviene empujar la convocatoria.
 */
export const nivelDeCupo = (evento: Pick<Evento, 'cupo' | 'inscritos'>): NivelDeCupo => {
  if (lugaresDisponibles(evento) === 0) return 'completo'
  return ocupacion(evento) >= 75 ? 'ultimos' : 'libre'
}

export const hayLugar = (evento: Pick<Evento, 'cupo' | 'inscritos'>): boolean =>
  lugaresDisponibles(evento) > 0

/**
 * Compara solo la fecha del calendario: un evento de hoy todavía cuenta como
 * próximo. La referencia se toma en hora local, no en UTC.
 */
export const yaOcurrio = (evento: Pick<Evento, 'fecha'>, hoy: Date = new Date()): boolean =>
  evento.fecha < hoyISO(hoy)

/** Orden natural de una agenda: por fecha y, dentro del día, por hora. */
export const porFechaAscendente = (a: Evento, b: Evento): number =>
  `${a.fecha}T${a.hora}`.localeCompare(`${b.fecha}T${b.hora}`)

export const validarEvento = (borrador: BorradorEvento): ResultadoValidacion<BorradorEvento> => {
  const errores = compactarErrores<BorradorEvento>({
    titulo:
      requerido(borrador.titulo, 'El título') ??
      longitudMinima(borrador.titulo, 3, 'El título') ??
      longitudMaxima(borrador.titulo, 100, 'El título'),
    fecha: fechaValida(borrador.fecha, 'La fecha'),
    hora: requerido(borrador.hora, 'La hora'),
    facilitador:
      requerido(borrador.facilitador, 'El facilitador') ??
      longitudMaxima(borrador.facilitador, 80, 'El facilitador'),
    cupo: enteroNoNegativo(borrador.cupo, 'El cupo'),
    inscritos:
      enteroNoNegativo(borrador.inscritos, 'Los inscritos') ??
      (borrador.inscritos > borrador.cupo
        ? 'No puede haber más inscritos que cupo disponible.'
        : undefined),
    descripcion: longitudMaxima(borrador.descripcion, 280, 'La descripción'),
  })

  return { valido: Object.keys(errores).length === 0, errores }
}
