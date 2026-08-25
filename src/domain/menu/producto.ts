import type { Borrador, Entidad, ResultadoValidacion } from '@/domain/shared/types'
import {
  compactarErrores,
  longitudMaxima,
  longitudMinima,
  numeroPositivo,
  requerido,
} from '@/domain/shared/validacion'

/** Familias en las que se organiza la carta de la casa. */
export const CATEGORIAS_PRODUCTO = [
  'Café de especialidad',
  'Café clásico',
  'Infusiones',
  'Repostería',
  'Salado',
] as const

export type CategoriaProducto = (typeof CATEGORIAS_PRODUCTO)[number]

/** Una línea de la carta: un café, una infusión o algo para acompañar la lectura. */
export interface Producto extends Entidad {
  nombre: string
  categoria: CategoriaProducto
  descripcion: string
  precio: number
  origen: string
  disponible: boolean
}

export type BorradorProducto = Borrador<Producto>

export const productoVacio = (): BorradorProducto => ({
  nombre: '',
  categoria: 'Café de especialidad',
  descripcion: '',
  precio: 0,
  origen: '',
  disponible: true,
})

export const validarProducto = (
  borrador: BorradorProducto,
): ResultadoValidacion<BorradorProducto> => {
  const errores = compactarErrores<BorradorProducto>({
    nombre:
      requerido(borrador.nombre, 'El nombre') ??
      longitudMinima(borrador.nombre, 3, 'El nombre') ??
      longitudMaxima(borrador.nombre, 60, 'El nombre'),
    descripcion: longitudMaxima(borrador.descripcion, 220, 'La descripción'),
    precio: numeroPositivo(borrador.precio, 'El precio'),
    origen: longitudMaxima(borrador.origen, 60, 'El origen'),
  })

  return { valido: Object.keys(errores).length === 0, errores }
}
