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
  fecha: new Date().toISOString().slice(0, 10),
  hora: '19:00',
  facilitador: '',
  cupo: 12,
  inscritos: 0,
  descripcion: '',
})

/** Plazas libres; nunca negativas aunque el cupo se reduzca tras inscribir gente. */
export const lugaresDisponibles = (evento: Pick<Evento, 'cupo' | 'inscritos'>): number =>
  Math.max(0, evento.cupo - evento.inscritos)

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
