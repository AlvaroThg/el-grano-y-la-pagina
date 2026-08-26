import type { Borrador, Entidad, ResultadoValidacion } from '@/domain/shared/types'
import {
  compactarErrores,
  longitudMaxima,
  longitudMinima,
  rangoDeAnio,
  requerido,
} from '@/domain/shared/validacion'

export const GENEROS_LIBRO = [
  'Narrativa',
  'Poesía',
  'Ensayo',
  'Filosofía',
  'Historia',
  'Ciencia',
  'Infantil',
] as const

export type GeneroLibro = (typeof GENEROS_LIBRO)[number]

/** Un libro puede estar en la estantería, prestado a un socio o en reparación. */
export const ESTADOS_LIBRO = ['Disponible', 'Prestado', 'En restauración'] as const

export type EstadoLibro = (typeof ESTADOS_LIBRO)[number]

/** Ejemplar del acervo que la cafetería presta a su comunidad lectora. */
export interface Libro extends Entidad {
  titulo: string
  autor: string
  genero: GeneroLibro
  anio: number
  estante: string
  estado: EstadoLibro
  notas: string
}

export type BorradorLibro = Borrador<Libro>

/**
 * Movimiento de préstamo sugerido para un ejemplar según su estado actual.
 * Es la regla que permite prestar o recibir un libro sin abrir el formulario
 * completo, y vive en el dominio porque describe cómo circula el acervo.
 */
export const movimientoSugerido = (
  estado: EstadoLibro,
): { etiqueta: string; siguiente: EstadoLibro } => {
  switch (estado) {
    case 'Disponible':
      return { etiqueta: 'Prestar', siguiente: 'Prestado' }
    case 'Prestado':
      return { etiqueta: 'Recibir', siguiente: 'Disponible' }
    case 'En restauración':
      return { etiqueta: 'Reingresar', siguiente: 'Disponible' }
  }
}

export const libroVacio = (): BorradorLibro => ({
  titulo: '',
  autor: '',
  genero: 'Narrativa',
  anio: new Date().getFullYear(),
  estante: '',
  estado: 'Disponible',
  notas: '',
})

export const validarLibro = (borrador: BorradorLibro): ResultadoValidacion<BorradorLibro> => {
  const errores = compactarErrores<BorradorLibro>({
    titulo:
      requerido(borrador.titulo, 'El título') ??
      longitudMinima(borrador.titulo, 2, 'El título') ??
      longitudMaxima(borrador.titulo, 120, 'El título'),
    autor:
      requerido(borrador.autor, 'El autor') ?? longitudMaxima(borrador.autor, 80, 'El autor'),
    anio: rangoDeAnio(borrador.anio, 'El año de edición'),
    estante:
      requerido(borrador.estante, 'El estante') ??
      longitudMaxima(borrador.estante, 20, 'El estante'),
    notas: longitudMaxima(borrador.notas, 240, 'Las notas'),
  })

  return { valido: Object.keys(errores).length === 0, errores }
}
