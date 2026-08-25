import type { Borrador, Entidad } from '@/domain/shared/types'

/**
 * Quita los campos de sistema de una entidad para poder precargarla en un
 * formulario. Al modificar solo se envían los datos del negocio: el `id` y las
 * marcas de tiempo los administra el repositorio.
 */
export const aBorrador = <T extends Entidad>(entidad: T): Borrador<T> => {
  const { id: _id, creadoEn: _creadoEn, actualizadoEn: _actualizadoEn, ...datos } = entidad
  return datos as Borrador<T>
}
