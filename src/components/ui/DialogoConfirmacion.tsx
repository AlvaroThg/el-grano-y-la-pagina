import { Boton } from '@/components/ui/Boton'
import { Modal } from '@/components/ui/Modal'

interface DialogoConfirmacionProps {
  abierto: boolean
  titulo: string
  mensaje: string
  detalle?: string
  textoConfirmar?: string
  onConfirmar: () => void
  onCancelar: () => void
}

/** Confirmación previa a una baja. Ninguna eliminación ocurre sin pasar por aquí. */
export function DialogoConfirmacion({
  abierto,
  titulo,
  mensaje,
  detalle,
  textoConfirmar = 'Eliminar',
  onConfirmar,
  onCancelar,
}: DialogoConfirmacionProps) {
  return (
    <Modal abierto={abierto} titulo={titulo} onCerrar={onCancelar}>
      <p className="leading-relaxed text-cafe">{mensaje}</p>

      {detalle ? (
        <p className="mt-4 border-l-2 border-burdeos/50 bg-burdeos/5 px-4 py-3 font-display text-lg italic text-espresso">
          {detalle}
        </p>
      ) : null}

      <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-cafe-claro/80">
        Esta acción no se puede deshacer.
      </p>

      <div className="mt-7 flex justify-end gap-3 border-t border-cafe-claro/25 pt-5">
        <Boton variante="contorno" onClick={onCancelar}>
          Cancelar
        </Boton>
        <Boton variante="peligro" onClick={onConfirmar}>
          {textoConfirmar}
        </Boton>
      </div>
    </Modal>
  )
}
