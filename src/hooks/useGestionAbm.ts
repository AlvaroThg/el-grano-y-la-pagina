import { useCallback, useState } from 'react'
import type { Entidad } from '@/domain/shared/types'

/**
 * Estado de interfaz compartido por cualquier pantalla de ABM: qué registro se
 * está editando, si el formulario está abierto y cuál espera confirmación de
 * baja. No toca los datos; de eso se encarga el repositorio.
 */
export function useGestionAbm<T extends Entidad>() {
  const [enEdicion, setEnEdicion] = useState<T | null>(null)
  const [formularioAbierto, setFormularioAbierto] = useState(false)
  const [pendienteDeBaja, setPendienteDeBaja] = useState<T | null>(null)

  const abrirAlta = useCallback(() => {
    setEnEdicion(null)
    setFormularioAbierto(true)
  }, [])

  const abrirEdicion = useCallback((registro: T) => {
    setEnEdicion(registro)
    setFormularioAbierto(true)
  }, [])

  const cerrarFormulario = useCallback(() => {
    setFormularioAbierto(false)
    setEnEdicion(null)
  }, [])

  const pedirBaja = useCallback((registro: T) => setPendienteDeBaja(registro), [])

  const cancelarBaja = useCallback(() => setPendienteDeBaja(null), [])

  /** Ejecuta la baja solicitada y limpia el estado de confirmación. */
  const confirmarBaja = useCallback(
    (eliminar: (id: string) => void) => {
      if (!pendienteDeBaja) return
      eliminar(pendienteDeBaja.id)
      setPendienteDeBaja(null)
    },
    [pendienteDeBaja],
  )

  return {
    enEdicion,
    formularioAbierto,
    pendienteDeBaja,
    abrirAlta,
    abrirEdicion,
    cerrarFormulario,
    pedirBaja,
    cancelarBaja,
    confirmarBaja,
  }
}
