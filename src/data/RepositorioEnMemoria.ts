import type { Borrador, Entidad, Repositorio } from '@/domain/shared/types'

/** Identificador legible y único dentro de la vida del proceso. */
const nuevoId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

const ahora = (): string => new Date().toISOString()

/**
 * Implementación en memoria del puerto `Repositorio`.
 *
 * Los datos viven en un arreglo privado dentro del módulo: se pierden al
 * recargar la página, que es exactamente el comportamiento pedido para un ABM
 * en memoria. Cada mutación notifica a los suscriptores, lo que permite que la
 * interfaz se mantenga sincronizada sin acoplarse al almacenamiento.
 */
export class RepositorioEnMemoria<T extends Entidad> implements Repositorio<T> {
  private items: T[]
  private escuchas = new Set<(items: T[]) => void>()

  constructor(semilla: Borrador<T>[] = []) {
    this.items = semilla.map((borrador) => this.materializar(borrador))
  }

  private materializar(borrador: Borrador<T>): T {
    const marca = ahora()
    return { ...borrador, id: nuevoId(), creadoEn: marca, actualizadoEn: marca } as T
  }

  /** Entrega copias para que nadie mute el almacén por referencia. */
  private notificar(): void {
    const instantanea = this.listar()
    this.escuchas.forEach((escucha) => escucha(instantanea))
  }

  listar(): T[] {
    return this.items.map((item) => ({ ...item }))
  }

  obtener(id: string): T | undefined {
    const encontrado = this.items.find((item) => item.id === id)
    return encontrado ? { ...encontrado } : undefined
  }

  crear(borrador: Borrador<T>): T {
    const creado = this.materializar(borrador)
    this.items = [creado, ...this.items]
    this.notificar()
    return { ...creado }
  }

  actualizar(id: string, cambios: Partial<Borrador<T>>): T | undefined {
    const indice = this.items.findIndex((item) => item.id === id)
    if (indice === -1) return undefined

    const actualizado = { ...this.items[indice], ...cambios, actualizadoEn: ahora() } as T
    this.items = this.items.map((item, i) => (i === indice ? actualizado : item))
    this.notificar()
    return { ...actualizado }
  }

  eliminar(id: string): boolean {
    const restantes = this.items.filter((item) => item.id !== id)
    if (restantes.length === this.items.length) return false

    this.items = restantes
    this.notificar()
    return true
  }

  suscribir(escucha: (items: T[]) => void): () => void {
    this.escuchas.add(escucha)
    return () => {
      this.escuchas.delete(escucha)
    }
  }
}
