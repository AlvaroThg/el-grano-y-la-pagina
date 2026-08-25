import { useCallback, useState } from 'react'
import type { FormEvent } from 'react'
import type { ErroresDeValidacion, ResultadoValidacion } from '@/domain/shared/types'

interface OpcionesFormulario<T> {
  inicial: T
  validar: (valores: T) => ResultadoValidacion<T>
  alGuardar: (valores: T) => void
}

/**
 * Estado de un formulario de alta o modificación.
 *
 * La validación llega inyectada desde la capa de dominio, así que este hook no
 * sabe nada de productos, libros ni eventos: sirve igual para las tres áreas.
 * Para reutilizarlo con otro registro basta remontar el componente con `key`.
 */
export function useFormulario<T extends object>({
  inicial,
  validar,
  alGuardar,
}: OpcionesFormulario<T>) {
  const [valores, setValores] = useState<T>(inicial)
  const [errores, setErrores] = useState<ErroresDeValidacion<T>>({})

  /** Al corregir un campo retiramos su error: castigar mientras se escribe molesta. */
  const cambiar = useCallback(<K extends keyof T>(campo: K, valor: T[K]) => {
    setValores((previos) => ({ ...previos, [campo]: valor }))
    setErrores((previos) => {
      if (!(campo in previos)) return previos
      const { [campo]: _descartado, ...resto } = previos
      return resto as ErroresDeValidacion<T>
    })
  }, [])

  const enviar = useCallback(
    (evento: FormEvent) => {
      evento.preventDefault()
      const resultado = validar(valores)

      if (!resultado.valido) {
        setErrores(resultado.errores)
        return
      }

      setErrores({})
      alGuardar(valores)
    },
    [alGuardar, validar, valores],
  )

  return { valores, errores, cambiar, enviar }
}
