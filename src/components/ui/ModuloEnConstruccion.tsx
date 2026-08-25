import { EncabezadoSeccion } from '@/components/ui/EncabezadoSeccion'
import { EstadoVacio } from '@/components/ui/EstadoVacio'

interface ModuloEnConstruccionProps {
  eyebrow: string
  titulo: string
  descripcion: string
  rama: string
}

/**
 * Marcador de posición para un área del ABM cuya interfaz todavía se está
 * construyendo en su rama `feature/`. Mantiene la navegación completa desde
 * el primer commit sin fingir funcionalidad que aún no existe.
 */
export function ModuloEnConstruccion({
  eyebrow,
  titulo,
  descripcion,
  rama,
}: ModuloEnConstruccionProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <EncabezadoSeccion eyebrow={eyebrow} titulo={titulo} descripcion={descripcion} />
      <div className="mt-10">
        <EstadoVacio
          titulo="Módulo en construcción"
          mensaje={`La estructura, el modelo de dominio y el repositorio en memoria ya están en su sitio. La interfaz de altas, bajas y modificaciones llega en la rama ${rama}.`}
        />
      </div>
    </div>
  )
}
