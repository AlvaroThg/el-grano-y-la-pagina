import { useCallback, useSyncExternalStore } from 'react'
import type { Borrador, Entidad, Repositorio } from '@/domain/shared/types'

/**
 * Conecta un repositorio con React.
 *
 * `useSyncExternalStore` es la vía oficial para leer de un almacén externo:
 * el repositorio manda la notificación y React decide cuándo re-renderizar,
 * sin duplicar el estado en un `useState` que podría desincronizarse.
 */
export function useRepositorio<T extends Entidad>(repositorio: Repositorio<T>) {
  // Caché de la instantánea: useSyncExternalStore exige identidad estable
  // entre renders mientras los datos no cambien.
  const suscribir = useCallback(
    (alCambiar: () => void) => repositorio.suscribir(() => alCambiar()),
    [repositorio],
  )

  const leer = useCallback(() => cacheDeInstantaneas.leer(repositorio), [repositorio])

  const items = useSyncExternalStore(suscribir, leer, leer)

  const crear = useCallback(
    (borrador: Borrador<T>) => repositorio.crear(borrador),
    [repositorio],
  )

  const actualizar = useCallback(
    (id: string, cambios: Partial<Borrador<T>>) => repositorio.actualizar(id, cambios),
    [repositorio],
  )

  const eliminar = useCallback((id: string) => repositorio.eliminar(id), [repositorio])

  return { items, crear, actualizar, eliminar }
}

/**
 * El repositorio devuelve un arreglo nuevo en cada `listar()`. Guardamos la
 * última instantánea por repositorio y solo la reemplazamos cuando el
 * contenido cambió de verdad, evitando el bucle infinito de renders.
 */
const cacheDeInstantaneas = {
  mapa: new WeakMap<object, { serie: string; valor: unknown[] }>(),

  leer<T extends Entidad>(repositorio: Repositorio<T>): T[] {
    const actual = repositorio.listar()
    const serie = actual.map((item) => `${item.id}:${item.actualizadoEn}`).join('|')
    const previo = this.mapa.get(repositorio as object)

    if (previo && previo.serie === serie) return previo.valor as T[]

    this.mapa.set(repositorio as object, { serie, valor: actual })
    return actual
  },
}
